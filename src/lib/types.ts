export type CamposCarta = "nombre" | "ciudad" | "carta";

export type Carta = {
  id: string;
  nombre: string;
  ciudad: string;
  carta: string;
  respuesta: string;
  creadaEn: string;
};

export type CartaPublica = Pick<Carta, "id" | "nombre" | "ciudad" | "carta" | "creadaEn">;

export type CartaReciente = {
  id: string;
  nombre: string;
  ciudad: string;
  respuesta: string;
  createdAt: string | null;
};

export type ErroresCarta = Partial<Record<CamposCarta, string>> & { general?: string };

export type EntradaCarta = {
  nombre: string;
  ciudad: string;
  carta: string;
};

export type ResultadoValidacion =
  | { ok: true; datos: EntradaCarta }
  | { ok: false; errores: ErroresCarta };

export type ResultadoEnvio =
  | { ok: true; carta: CartaPublica; respuesta: string }
  | { ok: false; errores: ErroresCarta };
