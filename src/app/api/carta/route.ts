import { NextResponse } from "next/server";
import { getCartasRecientes, guardarCarta } from "@/lib/cartas";
import { generarRespuesta } from "@/lib/santa";
import type { Carta, CartaPublica, ErroresCarta } from "@/lib/types";
import { validarCarta } from "@/lib/validacion";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_CUERPO_BYTES = 8 * 1024;
const SIN_CACHE = { "Cache-Control": "no-store" };

function errorJson(errores: ErroresCarta, status: number) {
  return NextResponse.json({ errores }, { status, headers: SIN_CACHE });
}

export async function GET() {
  try {
    const recientes = await getCartasRecientes(8);
    const cartas = recientes.map(({ id, nombre, ciudad, carta, createdAt }) => ({
      id,
      nombre,
      ciudad,
      carta,
      creadaEn: createdAt ?? new Date().toISOString(),
    }));

    return NextResponse.json({ cartas }, { headers: SIN_CACHE });
  } catch (error) {
    console.error("Error leyendo cartas recientes:", error);
    return NextResponse.json({ cartas: [] }, { headers: SIN_CACHE });
  }
}

export async function POST(request: Request) {
  const declarado = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declarado) && declarado > MAX_CUERPO_BYTES) {
    return errorJson({ general: "La carta es demasiado grande para el trineo." }, 413);
  }

  let texto: string;
  try {
    texto = await request.text();
  } catch {
    return errorJson({ general: "No pudimos leer tu carta. Inténtalo de nuevo." }, 400);
  }

  if (Buffer.byteLength(texto, "utf8") > MAX_CUERPO_BYTES) {
    return errorJson({ general: "La carta es demasiado grande para el trineo." }, 413);
  }

  let cuerpo: unknown;
  try {
    cuerpo = JSON.parse(texto);
  } catch {
    return errorJson({ general: "No pudimos leer tu carta. Inténtalo de nuevo." }, 400);
  }

  const resultado = validarCarta(cuerpo);
  if (!resultado.ok) {
    return errorJson(resultado.errores, 400);
  }

  const { nombre, ciudad, carta } = resultado.datos;
  const respuesta = await generarRespuesta({ nombre, ciudad, carta });

  let id = crypto.randomUUID();
  try {
    id = await guardarCarta({ nombre, ciudad, carta, respuesta });
  } catch (dbError) {
    console.error("No se pudo guardar la carta en Firestore:", dbError);
  }

  const nueva: Carta = {
    id,
    nombre,
    ciudad,
    carta,
    respuesta,
    creadaEn: new Date().toISOString(),
  };

  const publica: CartaPublica = {
    id: nueva.id,
    nombre: nueva.nombre,
    ciudad: nueva.ciudad,
    carta: nueva.carta,
    creadaEn: nueva.creadaEn,
  };

  return NextResponse.json(
    { carta: publica, respuesta: nueva.respuesta },
    { status: 201, headers: SIN_CACHE },
  );
}
