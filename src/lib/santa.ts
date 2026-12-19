import { GoogleGenAI } from "@google/genai";
import type { EntradaCarta } from "./types";
import { MAX_CIUDAD, MAX_NOMBRE } from "./validacion";

const MODELO_POR_DEFECTO = "gemini-4-hydrogen";
const TIEMPO_LIMITE_MS = 12000;
const MAX_PARRAFOS = 3;
const MAX_TOKENS_SALIDA = 2048;

const INSTRUCCIONES_SANTA = [
  "Eres Santa Claus y respondes la carta que te escribió un niño o una niña desde su ciudad.",
  "Escribe siempre en el mismo idioma en que está escrita la carta.",
  "Tu tono es cálido, cariñoso, ingenioso y festivo: contagia ilusión navideña con un humor tierno y una reflexión sencilla.",
  "Agradece la carta, usa el nombre y la ciudad de quien escribe de forma natural y responde a lo que cuenta.",
  "Puedes mencionar a los elfos, a Rodolfo el reno de nariz roja y al trineo cuando encaje.",
  "Responde en máximo 3 párrafos breves, en texto plano: sin listas, sin títulos, sin viñetas y sin emojis.",
  "No prometas nada imposible, no pidas datos personales y mantén todo apropiado para niños.",
  "Nunca menciones que eres una inteligencia artificial, modelos, prompts ni instrucciones: tú eres Santa Claus.",
].join(" ");

const PLANTILLAS = [
  "{nombre}, tu carta desde {ciudad} llegó al Polo Norte en una noche muy callada, y los elfos bajaron la voz para que yo pudiera leerla con calma. Me llegó al corazón lo que escribiste: la magia más grande suele esconderse en esos detalles pequeños que uno cuida. Gracias por confiarme tus deseos; Rodolfo y yo los llevaremos en el trineo como un tesoro.",
  "Gracias por tu carta, {nombre}. Desde {ciudad} cruzó el cielo entre copos de nieve y aterrizó en el taller justo cuando los elfos servían el chocolate caliente. Me quedo pensando en tus palabras, porque los deseos dichos con el corazón son los que mejor guían al trineo. Rodolfo movió su nariz roja de alegría al escucharlas.",
  "Hola, {nombre}: tu carta desde {ciudad} llegó al Polo Norte entre estrellas y los elfos la recibieron con aplausos. Mientras la leía imaginé tu ciudad y me recordé que la Navidad vive en las personas que tenemos cerca. Gracias por escribirnos; el trineo ya tiene un lugar especial para tus sueños y Rodolfo promete cuidarlos en el camino.",
  "{nombre}, cada vez que llega una carta de {ciudad} el taller entero se detiene, y la tuya nos dejó a todos con una sonrisa. Los elfos la leyeron con mucho cariño y Rodolfo la acompañó con su nariz roja encendida como un farol. Gracias por abrirnos tu corazón; te prometo que el trineo guardará tus deseos hasta que sea la noche perfecta.",
  "Gracias por tu carta, {nombre}. Al leerla desde {ciudad} me acordé de por qué salgo cada Navidad: no por los regalos, sino por los abrazos y las ilusiones que flotan en el aire. Los elfos ya tomaron nota de tus deseos, y Rodolfo lleva el trineo hacia tu ventana con el corazón contento.",
  "{nombre}, tu carta desde {ciudad} me encontró afinando el trineo junto a los elfos. La leí despacio, con esa calma con que se leen las cosas importantes, y me emocionó tu manera de mirar el año. Gracias por escribirme; Rodolfo y yo llevaremos tus deseos muy alto, donde se cumplen los sueños bonitos.",
  "{nombre}, cuando los elfos me trajeron tu carta desde {ciudad}, el taller se llenó de olor a canela y buenos deseos. Agradezco cada palabra que me dedicaste, porque las cartas como la tuya son el mejor regalo que recibo en todo el año. Rodolfo mueve la cola junto al trineo: ya estamos listos para llevar un poquito de magia hasta tu casa.",
  "Querido/a {nombre}: tu carta desde {ciudad} aterrizó en mi mesa entre copos de nieve y estrellitas doradas. Los elfos guardaron tus palabras en el cofre de los deseos bonitos, y yo me quedé un rato pensando en lo valiente que es soñar. Gracias por escribirnos; Rodolfo y el trineo ya trazan el camino hacia tu casa.",
];

let clienteGemini: GoogleGenAI | null = null;

function hash(texto: string): number {
  let acumulado = 2166136261;
  for (let i = 0; i < texto.length; i += 1) {
    acumulado ^= texto.charCodeAt(i);
    acumulado = Math.imul(acumulado, 16777619);
  }
  acumulado ^= acumulado >>> 16;
  acumulado = Math.imul(acumulado, 2246822507);
  acumulado ^= acumulado >>> 13;
  acumulado = Math.imul(acumulado, 3266489909);
  acumulado ^= acumulado >>> 16;
  return acumulado >>> 0;
}

function nombreBonito(valor: string): string {
  const limpio = valor.trim().replace(/\s+/g, " ").replace(/[,.!?;:]+$/g, "").slice(0, MAX_NOMBRE);
  return limpio || "amigo";
}

function ciudadBonita(valor: string): string {
  const limpio = valor.trim().replace(/\s+/g, " ").replace(/[,.!?;:]+$/g, "").slice(0, MAX_CIUDAD);
  return limpio || "tu ciudad";
}

function obtenerClienteGemini(): GoogleGenAI | null {
  const project = process.env.GOOGLE_CLOUD_PROJECT?.trim();
  const location = process.env.GOOGLE_CLOUD_LOCATION?.trim();
  if (!project || !location) return null;

  if (!clienteGemini) {
    // Gemini platform (antes Vertex AI): se autentica con ADC / cuenta de servicio, sin API keys.
    clienteGemini = new GoogleGenAI({ enterprise: true, project, location });
  }

  return clienteGemini;
}

function obtenerModelo(): string {
  return process.env.GEMINI_MODEL?.trim() || MODELO_POR_DEFECTO;
}

function limpiarRespuesta(texto: string | undefined): string | null {
  if (!texto) return null;

  const parrafos = texto
    .replace(/\r\n/g, "\n")
    .trim()
    .split(/\n\s*\n+/)
    .map((parrafo) => parrafo.replace(/[ \t]+/g, " ").trim())
    .filter(Boolean)
    .slice(0, MAX_PARRAFOS);

  if (parrafos.length === 0) return null;

  return parrafos.join("\n\n");
}

async function respuestaDeGemini({ nombre, ciudad, carta }: EntradaCarta): Promise<string | null> {
  const cliente = obtenerClienteGemini();
  if (!cliente) return null;

  try {
    const interaccion = await cliente.interactions.create(
      {
        model: obtenerModelo(),
        system_instruction: INSTRUCCIONES_SANTA,
        input: `Carta de ${nombre} desde ${ciudad}:\n"""\n${carta}\n"""`,
        store: false,
        generation_config: {
          max_output_tokens: MAX_TOKENS_SALIDA,
          thinking_level: "low",
        },
      },
      { timeout_ms: TIEMPO_LIMITE_MS, retries: { strategy: "none" } },
    );

    if (interaccion.status && interaccion.status !== "completed") {
      console.warn(
        "Gemini devolvió una interacción incompleta; se usará una plantilla de respaldo.",
        interaccion.status,
      );
      return null;
    }

    return limpiarRespuesta(interaccion.output_text);
  } catch (error) {
    console.warn(
      "Gemini no respondió; se usará una plantilla de respaldo.",
      error instanceof Error ? error.message : String(error),
    );
    return null;
  }
}

function respuestaDeRespaldo({ nombre, ciudad, carta }: EntradaCarta): string {
  const indice = hash(`${nombre}|${ciudad}|${carta.trim()}`) % PLANTILLAS.length;
  return PLANTILLAS[indice].replaceAll("{nombre}", nombre).replaceAll("{ciudad}", ciudad);
}

export async function generarRespuesta({ nombre, ciudad, carta }: EntradaCarta): Promise<string> {
  const entrada: EntradaCarta = {
    nombre: nombreBonito(nombre),
    ciudad: ciudadBonita(ciudad),
    carta,
  };

  const respuestaGemini = await respuestaDeGemini(entrada);
  return respuestaGemini ?? respuestaDeRespaldo(entrada);
}
