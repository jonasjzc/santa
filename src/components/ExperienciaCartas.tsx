"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Buzon, { type Pestana } from "./Buzon";
import FormularioCarta from "./FormularioCarta";
import VueloCarta from "./VueloCarta";
import type {
  CartaPublica,
  CartaReciente,
  EntradaCarta,
  ErroresCarta,
  ResultadoEnvio,
} from "@/lib/types";
import { useReducedMotion } from "@/lib/useReducedMotion";

type Fase = "inicial" | "volando" | "entregada";
type Vista = "formulario" | "resultado";
type Entrega = { carta: CartaPublica; respuesta: string };

const LIMITE_RECIENTES = 20;
const DURACION_VUELO_MS = 2400;
const DURACION_BREVE_MS = 300;

type Props = {
  cartasIniciales: CartaReciente[];
};

export default function ExperienciaCartas({ cartasIniciales }: Props) {
  const [cartas, setCartas] = useState<CartaReciente[]>(cartasIniciales);
  const [pestana, setPestana] = useState<Pestana>("postal");
  const [fase, setFase] = useState<Fase>("inicial");
  const [vista, setVista] = useState<Vista>("formulario");
  const [entrega, setEntrega] = useState<Entrega | null>(null);

  const reducido = useReducedMotion();
  const temporizador = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (temporizador.current !== null) {
        window.clearTimeout(temporizador.current);
      }
    };
  }, []);

  const refrescarCartas = useCallback(async () => {
    try {
      const respuesta = await fetch("/api/cartas", { cache: "no-store" });
      if (!respuesta.ok) return;
      const datos = (await respuesta.json()) as { cartas?: CartaReciente[] };
      if (Array.isArray(datos.cartas)) {
        setCartas(datos.cartas);
      }
    } catch {
      // Si falla el refresco, mantenemos la lista local con la carta recién enviada.
    }
  }, []);

  const enviarCarta = useCallback(
    async (entrada: EntradaCarta): Promise<ResultadoEnvio> => {
      let respuesta: Response;
      try {
        respuesta = await fetch("/api/carta", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(entrada),
        });
      } catch {
        return {
          ok: false,
          errores: {
            general: "No pudimos llegar al Polo Norte. Revisa tu conexión e inténtalo otra vez.",
          },
        };
      }

      let datos: unknown = null;
      try {
        datos = await respuesta.json();
      } catch {
        datos = null;
      }

      if (!respuesta.ok) {
        const errores = (datos as { errores?: ErroresCarta } | null)?.errores;
        return {
          ok: false,
          errores: errores ?? {
            general: "Los elfos se distrajeron un momento. Vuelve a intentarlo.",
          },
        };
      }

      const envio = datos as Entrega;
      if (!envio?.carta || !envio.respuesta) {
        return {
          ok: false,
          errores: { general: "La respuesta del Polo Norte llegó incompleta. Inténtalo de nuevo." },
        };
      }

      setPestana("postal");
      setFase("volando");
      const reciente: CartaReciente = {
        id: envio.carta.id,
        nombre: envio.carta.nombre,
        ciudad: envio.carta.ciudad,
        respuesta: envio.respuesta,
        createdAt: envio.carta.creadaEn,
      };
      setCartas((previas) =>
        [reciente, ...previas.filter((carta) => carta.id !== reciente.id)].slice(
          0,
          LIMITE_RECIENTES,
        ),
      );

      if (temporizador.current !== null) {
        window.clearTimeout(temporizador.current);
      }

      temporizador.current = window.setTimeout(
        () => {
          setEntrega(envio);
          setFase("entregada");
          setVista("resultado");
          void refrescarCartas();
        },
        reducido ? DURACION_BREVE_MS : DURACION_VUELO_MS,
      );

      return { ok: true, carta: envio.carta, respuesta: envio.respuesta };
    },
    [reducido, refrescarCartas],
  );

  const volverAlFormulario = useCallback(() => {
    if (temporizador.current !== null) {
      window.clearTimeout(temporizador.current);
      temporizador.current = null;
    }
    setPestana("postal");
    setFase("inicial");
    setEntrega(null);
    setVista("formulario");
    window.scrollTo({ top: 0, behavior: reducido ? "auto" : "smooth" });
  }, [reducido]);

  return (
    <>
      <div className="mx-auto w-full max-w-2xl">
        {vista === "formulario" ? (
          <FormularioCarta ocupado={fase === "volando"} onEnviar={enviarCarta} />
        ) : (
          <div className="flex flex-col gap-5">
            <Buzon
              cartas={cartas}
              entrega={entrega}
              fase={fase}
              pestana={pestana}
              onCambiarPestana={setPestana}
            />
            <div className="flex justify-center">
              <button
                type="button"
                onClick={volverAlFormulario}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-dorado/50 bg-pino px-5 py-2.5 text-sm font-extrabold text-crema shadow-[0_10px_20px_-12px_rgba(8,37,29,0.9)] transition hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-dorado active:translate-y-0"
              >
                ← Escribir otra carta
              </button>
            </div>
          </div>
        )}
      </div>

      {fase === "volando" && !reducido ? <VueloCarta /> : null}
    </>
  );
}
