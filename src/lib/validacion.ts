import type { ErroresCarta, ResultadoValidacion } from "./types";

export const LIMITE_CARTA = 500;
export const MAX_NOMBRE = 60;
export const MAX_CIUDAD = 80;

function textoLimpio(valor: unknown): string {
  if (typeof valor !== "string") return "";
  return valor.trim();
}

function espaciosSimples(valor: string): string {
  return valor.replace(/\s+/g, " ");
}

export function validarCarta(entrada: unknown): ResultadoValidacion {
  const datos =
    typeof entrada === "object" && entrada !== null ? (entrada as Record<string, unknown>) : {};

  const nombre = espaciosSimples(textoLimpio(datos.nombre));
  const ciudad = espaciosSimples(textoLimpio(datos.ciudad));
  const carta = textoLimpio(datos.carta);

  const errores: ErroresCarta = {};

  if (!nombre) {
    errores.nombre = "Escribe tu nombre para que Santa sepa a quién responder.";
  } else if (nombre.length > MAX_NOMBRE) {
    errores.nombre = `Tu nombre puede tener hasta ${MAX_NOMBRE} caracteres.`;
  }

  if (!ciudad) {
    errores.ciudad = "Cuéntanos tu ciudad para que los elfos encuentren tu casa.";
  } else if (ciudad.length > MAX_CIUDAD) {
    errores.ciudad = `Tu ciudad puede tener hasta ${MAX_CIUDAD} caracteres.`;
  }

  if (!carta) {
    errores.carta = "Tu carta está vacía: escribe al menos unas palabras para Santa.";
  } else if (carta.length > LIMITE_CARTA) {
    errores.carta = `Tu carta tiene ${carta.length} caracteres; el límite es ${LIMITE_CARTA}.`;
  }

  if (Object.keys(errores).length > 0) {
    return { ok: false, errores };
  }

  return { ok: true, datos: { nombre, ciudad, carta } };
}
