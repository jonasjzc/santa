"use client";

import { useRef, useState, type FormEvent } from "react";
import { Estrella, Lapiz, Sobre } from "./Iconos";
import type { CamposCarta, EntradaCarta, ErroresCarta, ResultadoEnvio } from "@/lib/types";
import { LIMITE_CARTA, MAX_CIUDAD, MAX_NOMBRE, validarCarta } from "@/lib/validacion";

const SUGERENCIAS = [
  "Querido Santa, este año…",
  "Me porté muy bien porque…",
  "Lo que más deseo es…",
  "Gracias por la nieve y…",
  "Te cuento un secreto…",
];

type Props = {
  ocupado: boolean;
  onEnviar: (entrada: EntradaCarta) => Promise<ResultadoEnvio>;
};

export default function FormularioCarta({ ocupado, onEnviar }: Props) {
  const [nombre, setNombre] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [carta, setCarta] = useState("");
  const [errores, setErrores] = useState<ErroresCarta>({});
  const [enviando, setEnviando] = useState(false);
  const [sugerenciaActiva, setSugerenciaActiva] = useState<string | null>(null);

  const nombreRef = useRef<HTMLInputElement>(null);
  const ciudadRef = useRef<HTMLInputElement>(null);
  const cartaRef = useRef<HTMLTextAreaElement>(null);

  const quedan = LIMITE_CARTA - carta.length;
  const cercaDelLimite = carta.length > LIMITE_CARTA - 50;
  const deshabilitado = enviando || ocupado;

  function limpiarError(campo: CamposCarta) {
    setErrores((previos) => {
      if (!previos[campo] && !previos.general) return previos;
      const siguiente: ErroresCarta = { ...previos };
      delete siguiente[campo];
      delete siguiente.general;
      return siguiente;
    });
  }

  function resultadoSugerencia(texto: string): string {
    let resto = carta;
    if (sugerenciaActiva && carta.startsWith(sugerenciaActiva)) {
      resto = carta.slice(sugerenciaActiva.length).trimStart();
    }

    if (texto === sugerenciaActiva) return resto;
    if (!resto) return `${texto} `;
    return `${texto} ${resto}`;
  }

  function aplicarSugerencia(texto: string) {
    const resultado = resultadoSugerencia(texto);
    if (resultado.length > LIMITE_CARTA) return;

    const esActiva = texto === sugerenciaActiva;
    const area = cartaRef.current;

    setCarta(resultado);
    setSugerenciaActiva(esActiva ? null : texto);
    limpiarError("carta");

    window.requestAnimationFrame(() => {
      if (!area) return;
      area.focus();
      const posicion = esActiva ? resultado.length : Math.min(texto.length + 1, resultado.length);
      area.setSelectionRange(posicion, posicion);
    });
  }

  async function manejarEnvio(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (deshabilitado) return;

    const resultado = validarCarta({ nombre, ciudad, carta });
    if (!resultado.ok) {
      setErrores(resultado.errores);
      if (resultado.errores.nombre) nombreRef.current?.focus();
      else if (resultado.errores.ciudad) ciudadRef.current?.focus();
      else cartaRef.current?.focus();
      return;
    }

    setErrores({});
    setEnviando(true);
    const envio = await onEnviar(resultado.datos);
    setEnviando(false);

    if (!envio.ok) {
      setErrores(envio.errores);
      return;
    }

    setNombre("");
    setCiudad("");
    setCarta("");
    setSugerenciaActiva(null);
  }

  return (
    <section aria-labelledby="titulo-formulario" className="pergamino relative">
      <div aria-hidden="true" className="rolo-madera" />

      <div className="p-5 text-tinta sm:p-7">
        <div className="flex items-start gap-3">
          <span className="mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-pino text-dorado-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
            <Lapiz className="h-5 w-5" />
          </span>
          <div>
            <h2
              id="titulo-formulario"
              className="font-display text-2xl leading-tight font-semibold text-pino sm:text-3xl"
            >
              Tu carta al Polo Norte
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-tinta-suave sm:text-base">
              Escribe con calma lo que sientes y deseas: Santa lo leerá despacito, como se leen las
              cartas que de verdad importan.
            </p>
          </div>
        </div>

        <form noValidate onSubmit={manejarEnvio} className="mt-6 flex flex-col gap-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="nombre" className="text-sm font-extrabold text-pino">
                Tu nombre
              </label>
              <input
                ref={nombreRef}
                id="nombre"
                name="nombre"
                type="text"
                autoComplete="given-name"
                maxLength={MAX_NOMBRE}
                placeholder="Ej.: Emilia"
                value={nombre}
                onChange={(evento) => {
                  setNombre(evento.target.value);
                  limpiarError("nombre");
                }}
                aria-invalid={errores.nombre ? "true" : undefined}
                aria-describedby={errores.nombre ? "error-nombre" : undefined}
                className="campo"
              />
              {errores.nombre ? (
                <p id="error-nombre" className="text-sm font-bold text-arandano">
                  {errores.nombre}
                </p>
              ) : null}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="ciudad" className="text-sm font-extrabold text-pino">
                Tu ciudad
              </label>
              <input
                ref={ciudadRef}
                id="ciudad"
                name="ciudad"
                type="text"
                autoComplete="address-level2"
                maxLength={MAX_CIUDAD}
                placeholder="Ej.: Valparaíso"
                value={ciudad}
                onChange={(evento) => {
                  setCiudad(evento.target.value);
                  limpiarError("ciudad");
                }}
                aria-invalid={errores.ciudad ? "true" : undefined}
                aria-describedby={errores.ciudad ? "error-ciudad" : undefined}
                className="campo"
              />
              {errores.ciudad ? (
                <p id="error-ciudad" className="text-sm font-bold text-arandano">
                  {errores.ciudad}
                </p>
              ) : null}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center justify-between gap-1">
              <label htmlFor="carta" className="text-sm font-extrabold text-pino">
                Tu carta para Santa
              </label>
              <span
                id="contador-carta"
                aria-live="polite"
                className={`text-sm font-extrabold tabular-nums ${
                  cercaDelLimite ? "text-arandano" : "text-tinta-suave"
                }`}
              >
                {carta.length} / {LIMITE_CARTA}
              </span>
            </div>

            <div>
              <p id="ayuda-sugerencias" className="mb-2 flex items-center gap-1.5 text-xs font-bold tracking-wide text-oro-texto uppercase">
                <Estrella className="h-3.5 w-3.5 text-dorado" />
                Empieza con una chispita
              </p>
              <div className="flex flex-wrap gap-2" aria-describedby="ayuda-sugerencias">
                {SUGERENCIAS.map((sugerencia) => {
                  const esActiva = sugerencia === sugerenciaActiva;
                  const noCabe =
                    !esActiva && resultadoSugerencia(sugerencia).length > LIMITE_CARTA;
                  return (
                    <button
                      key={sugerencia}
                      type="button"
                      className="chip"
                      aria-pressed={esActiva}
                      disabled={noCabe || deshabilitado}
                      onClick={() => aplicarSugerencia(sugerencia)}
                    >
                      {sugerencia}
                    </button>
                  );
                })}
              </div>
            </div>

            <textarea
              ref={cartaRef}
              id="carta"
              name="carta"
              rows={7}
              placeholder="Querido Santa…"
              value={carta}
              onChange={(evento) => {
                const valor = evento.target.value.slice(0, LIMITE_CARTA);
                setCarta(valor);
                if (sugerenciaActiva && !valor.startsWith(sugerenciaActiva)) {
                  setSugerenciaActiva(null);
                }
                limpiarError("carta");
              }}
              aria-invalid={errores.carta ? "true" : undefined}
              aria-describedby={["contador-carta", errores.carta ? "error-carta" : "ayuda-carta"]
                .filter(Boolean)
                .join(" ")}
              className="campo min-h-[11.5rem] resize-y"
            />
            <p id="ayuda-carta" className="text-xs leading-relaxed text-tinta-suave">
              {quedan >= 0
                ? quedan === 0
                  ? "¡Llegaste al límite! Los elfos leerán cada letra."
                  : `Puedes escribir hasta ${LIMITE_CARTA} caracteres (te quedan ${quedan}).`
                : `Te pasaste por ${Math.abs(quedan)} caracteres; acorta un poquito tu carta.`}
            </p>
            {errores.carta ? (
              <p id="error-carta" role="alert" className="text-sm font-bold text-arandano">
                {errores.carta}
              </p>
            ) : null}
          </div>

          {errores.general ? (
            <p
              role="alert"
              className="rounded-2xl border border-arandano/40 bg-arandano/10 px-4 py-3 text-sm font-bold text-arandano"
            >
              {errores.general}
            </p>
          ) : null}

          <div className="flex flex-col gap-2">
            <button
              type="submit"
              className="btn-enviar"
              disabled={deshabilitado || carta.length > LIMITE_CARTA}
              aria-busy={enviando || undefined}
            >
              {enviando ? (
                <>
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="h-5 w-5 animate-spin"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  >
                    <path d="M12 3a9 9 0 1 0 9 9" />
                  </svg>
                  Los elfos están recibiendo tu carta…
                </>
              ) : (
                <>
                  <Sobre className="h-5 w-5" />
                  Enviar carta al Polo Norte
                </>
              )}
            </button>
            <p className="text-center text-xs text-tinta-suave">
              Tu carta viaja en trineo, entre copos de nieve y destellos.
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
