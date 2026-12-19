"use client";

import { useEffect, useRef, type KeyboardEvent } from "react";
import IlustracionSanta from "./IlustracionSanta";
import { Estrella, Sobre } from "./Iconos";
import type { CartaPublica, CartaReciente } from "@/lib/types";

type Pestana = "postal" | "recientes";
type Fase = "inicial" | "volando" | "entregada";

type Entrega = { carta: CartaPublica; respuesta: string };

const TABS: { id: Pestana; etiqueta: string }[] = [
  { id: "postal", etiqueta: "Postal de Santa" },
  { id: "recientes", etiqueta: "Cartas recientes" },
];

function tiempoRelativo(iso: string | null): string {
  if (!iso) return "";
  const creada = new Date(iso).getTime();
  if (Number.isNaN(creada)) return "";
  const minutos = Math.floor((Date.now() - creada) / 60000);
  if (minutos < 1) return "hace un momento";
  if (minutos < 60) return `hace ${minutos} min`;
  const horas = Math.floor(minutos / 60);
  if (horas < 24) return `hace ${horas} h`;
  const dias = Math.floor(horas / 24);
  if (dias === 1) return "ayer";
  return `hace ${dias} días`;
}

type BuzonProps = {
  cartas: CartaReciente[];
  entrega: Entrega | null;
  fase: Fase;
  pestana: Pestana;
  onCambiarPestana: (pestana: Pestana) => void;
};

export default function Buzon({ cartas, entrega, fase, pestana, onCambiarPestana }: BuzonProps) {
  const botones = useRef<Array<HTMLButtonElement | null>>([]);

  function moverFoco(indice: number) {
    const siguiente = TABS[(indice + TABS.length) % TABS.length];
    onCambiarPestana(siguiente.id);
    botones.current[TABS.indexOf(siguiente)]?.focus();
  }

  function manejarTecla(evento: KeyboardEvent<HTMLButtonElement>, indice: number) {
    if (evento.key === "ArrowRight") {
      evento.preventDefault();
      moverFoco(indice + 1);
    } else if (evento.key === "ArrowLeft") {
      evento.preventDefault();
      moverFoco(indice - 1);
    } else if (evento.key === "Home") {
      evento.preventDefault();
      moverFoco(0);
    } else if (evento.key === "End") {
      evento.preventDefault();
      moverFoco(TABS.length - 1);
    }
  }

  return (
    <section aria-labelledby="titulo-buzon" className="pergamino relative">
      <div aria-hidden="true" className="rolo-madera" />

      <div className="p-4 text-tinta sm:p-6">
        <div className="flex items-start gap-3 px-1">
          <span className="mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-arandano text-crema shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
            <Sobre className="h-5 w-5" />
          </span>
          <div>
            <h2
              id="titulo-buzon"
              className="font-display text-2xl leading-tight font-semibold text-pino sm:text-3xl"
            >
              El buzón del Polo Norte
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-tinta-suave sm:text-base">
              Aquí llega la respuesta de Santa y las cartas que ya cruzaron el cielo entre copos de
              nieve.
            </p>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Buzón de Santa"
          className="mt-5 grid grid-cols-2 gap-1 rounded-full border border-dorado/40 bg-pino/10 p-1"
        >
          {TABS.map((tab, indice) => {
            const activa = pestana === tab.id;
            return (
              <button
                key={tab.id}
                ref={(elemento) => {
                  botones.current[indice] = elemento;
                }}
                type="button"
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={activa}
                aria-controls={`panel-${tab.id}`}
                tabIndex={activa ? 0 : -1}
                onClick={() => onCambiarPestana(tab.id)}
                onKeyDown={(evento) => manejarTecla(evento, indice)}
                className={`min-h-11 rounded-full px-3 py-2 text-sm font-extrabold transition-colors duration-150 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-dorado sm:text-base ${
                  activa
                    ? "bg-pino text-crema shadow-[0_8px_16px_-8px_rgba(8,37,29,0.9)]"
                    : "text-pino hover:bg-crema-2/80"
                }`}
              >
                {tab.etiqueta}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id="panel-postal"
          aria-labelledby="tab-postal"
          hidden={pestana !== "postal"}
          tabIndex={0}
          className="mt-5 rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-dorado"
        >
          {pestana === "postal" ? (
            entrega ? (
              <PostalSanta key={entrega.carta.id} entrega={entrega} enfocar={fase === "entregada"} />
            ) : (
              <PostalVacia />
            )
          ) : null}
        </div>

        <div
          role="tabpanel"
          id="panel-recientes"
          aria-labelledby="tab-recientes"
          hidden={pestana !== "recientes"}
          tabIndex={0}
          className="mt-5 rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-dorado"
        >
          {pestana === "recientes" ? <CartasRecientes cartas={cartas} /> : null}
        </div>
      </div>
    </section>
  );
}

function PostalVacia() {
  return (
    <div className="overflow-hidden rounded-[1.4rem] border border-dashed border-dorado/60 bg-crema-2/40">
      <div className="relative">
        <IlustracionSanta className="block h-auto w-full opacity-95" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-b from-transparent to-[#f7eed8]"
        />
      </div>
      <div className="px-5 pt-2 pb-6 text-center">
        <p className="flex items-center justify-center gap-2 font-display text-xl font-semibold text-pino">
          <Estrella className="h-4 w-4 text-dorado" />
          Santa está esperando tu carta
        </p>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-tinta-suave">
          Cuando envíes tu carta, aquí aparecerá la postal mágica con la respuesta de Santa Claus.
        </p>
      </div>
    </div>
  );
}

function PostalSanta({ entrega, enfocar }: { entrega: Entrega; enfocar: boolean }) {
  const tituloRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!enfocar) return;
    const cuadro = window.requestAnimationFrame(() => {
      tituloRef.current?.focus({ preventScroll: true });
      tituloRef.current?.scrollIntoView({ block: "nearest" });
    });
    return () => window.cancelAnimationFrame(cuadro);
  }, [enfocar]);

  return (
    <article className="postal postal-revelar text-tinta">
      <div className="relative">
        <IlustracionSanta className="block h-auto w-full" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-b from-transparent to-crema"
        />
        <p className="absolute top-4 left-4 rounded-full border border-dorado/70 bg-noche/70 px-3 py-1 text-[0.65rem] font-extrabold tracking-[0.18em] text-dorado-300 uppercase backdrop-blur-sm">
          Postal del Polo Norte
        </p>
      </div>

      <div className="relative px-5 pt-3 pb-6 sm:px-7 sm:pb-7">
        <h3
          ref={tituloRef}
          tabIndex={-1}
          className="font-display text-xl leading-tight font-semibold text-pino outline-none sm:text-2xl"
        >
          Santa te escribió desde el Polo Norte
        </h3>
        <p className="mt-1 text-xs font-extrabold tracking-[0.14em] text-oro-texto uppercase">
          Para {entrega.carta.nombre} · {entrega.carta.ciudad}
        </p>

        <div className="mt-3 flex items-center gap-2 text-dorado" aria-hidden="true">
          <span className="h-px flex-1 bg-dorado/45" />
          <Estrella className="h-3.5 w-3.5" />
          <span className="h-px flex-1 bg-dorado/45" />
        </div>

        <div className="mt-3 space-y-2.5 text-[1.02rem] leading-relaxed text-tinta sm:text-lg">
          {entrega.respuesta
            .split(/\n\s*\n+/)
            .map((parrafo) => parrafo.trim())
            .filter(Boolean)
            .map((parrafo, indice) => (
              <p key={indice}>{parrafo}</p>
            ))}
        </div>

        <div className="mt-5 flex items-end justify-between gap-4">
          <div>
            <p className="font-display text-base italic text-tinta-suave">Con cariño,</p>
            <p className="-rotate-2 font-display text-2xl italic text-arandano">Santa Claus</p>
            <p className="mt-0.5 text-xs font-bold text-tinta-suave">
              Polo Norte · 24 de diciembre
            </p>
          </div>
          <div aria-hidden="true" className="relative grid h-16 w-16 shrink-0 place-items-center">
            <span className="girar-lento absolute inset-0 rounded-full border-2 border-dashed border-arandano/45" />
            <span className="grid h-12 w-12 place-items-center rounded-full bg-arandano font-display text-sm font-bold text-crema shadow-[inset_0_2px_4px_rgba(255,255,255,0.25),0_6px_12px_-6px_rgba(0,0,0,0.7)]">
              SC
            </span>
          </div>
        </div>

        <p className="mt-5 border-t border-dorado/30 pt-3 text-[0.7rem] leading-relaxed text-tinta-suave">
          Ilustración original de La Correspondencia de Santa (arte propio, dedicado a CC0).
        </p>
      </div>
    </article>
  );
}

function CartasRecientes({ cartas }: { cartas: CartaReciente[] }) {
  if (cartas.length === 0) {
    return (
      <div className="rounded-[1.4rem] border border-dashed border-dorado/60 bg-crema-2/40 px-6 py-10 text-center">
        <Estrella className="mx-auto h-7 w-7 text-dorado" />
        <p className="mt-3 font-display text-xl font-semibold text-pino">
          El buzón espera su primera carta
        </p>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-tinta-suave">
          Escribe la tuya y aparecerá aquí, junto a las de otros niños que también creen en la
          magia.
        </p>
      </div>
    );
  }

  return (
    <div>
      <p className="mb-3 text-xs font-extrabold tracking-[0.14em] text-oro-texto uppercase">
        Últimas {cartas.length} cartas que llegaron al Polo Norte
      </p>
      <ul className="grid max-h-[30rem] gap-3 overflow-y-auto pr-1">
        {cartas.map((carta) => (
          <li
            key={carta.id}
            className="rounded-2xl border border-dorado/35 bg-[#fffaf0]/85 p-4 shadow-[0_10px_22px_-16px_rgba(80,50,10,0.6)]"
          >
            <div className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-pino font-display text-lg font-semibold text-dorado-300"
              >
                {carta.nombre.charAt(0).toUpperCase() || "★"}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                  <p className="font-extrabold text-pino">{carta.nombre}</p>
                  <time
                    dateTime={carta.createdAt ?? undefined}
                    suppressHydrationWarning
                    className="text-xs font-bold text-tinta-suave"
                  >
                    {tiempoRelativo(carta.createdAt)}
                  </time>
                </div>
                <p className="text-xs font-extrabold text-oro-texto">{carta.ciudad}</p>
                <p className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-tinta">
                  {carta.respuesta}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export type { Pestana };
