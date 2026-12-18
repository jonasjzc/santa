import type { CSSProperties } from "react";
import CuentaRegresiva from "@/components/CuentaRegresiva";
import ExperienciaCartas from "@/components/ExperienciaCartas";
import MunecoNieve from "@/components/MunecoNieve";
import Nieve from "@/components/Nieve";
import { getCartasRecientes } from "@/lib/cartas";
import type { CartaReciente } from "@/lib/types";

export const dynamic = "force-dynamic";

const ESTRELLAS = Array.from({ length: 34 }, (_, i) => ({
  left: (i * 53 + 7) % 100,
  top: (i * 29 + 4) % 62,
  tam: 1.5 + ((i * 7) % 4) * 0.7,
  dur: 3 + ((i * 5) % 4),
  delay: -((i * 11) % 30) / 10,
}));

const PINOS = Array.from({ length: 26 }, (_, i) => ({
  x: i * 60 - 24 + ((i % 3) - 1) * 10,
  altura: 90 + ((i * 7) % 4) * 24,
  tono: i % 2 === 0 ? "#08251d" : "#0b3025",
}));

export default async function Home() {
  let cartasIniciales: CartaReciente[] = [];
  try {
    const recientes = await getCartasRecientes();
    cartasIniciales = recientes.map(({ id, nombre, ciudad, respuesta, createdAt }) => ({
      id,
      nombre,
      ciudad,
      respuesta,
      createdAt,
    }));
  } catch (error) {
    console.error("No se pudieron cargar las cartas recientes:", error);
  }

  return (
    <main className="relative isolate min-h-dvh overflow-hidden bg-noche">
      <link rel="preload" href="/ilustracion-santa-vuelo.svg" as="image" type="image/svg+xml" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(120%_70%_at_50%_-10%,#1b3563_0%,#0f2345_38%,#0a1730_70%,#071023_100%)]" />
        <div className="absolute -top-28 left-1/2 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-dorado/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-96 w-[60%] rounded-full bg-pino/35 blur-3xl" />
        <div className="absolute -right-24 -bottom-24 h-96 w-[60%] rounded-full bg-arandano/15 blur-3xl" />

        {ESTRELLAS.map((estrella, i) => (
          <span
            key={i}
            className="titilar absolute rounded-full bg-dorado-300 opacity-70"
            style={
              {
                left: `${estrella.left}%`,
                top: `${estrella.top}%`,
                width: `${estrella.tam}px`,
                height: `${estrella.tam}px`,
                "--dur": `${estrella.dur}s`,
                "--delay": `${estrella.delay}s`,
                filter: "drop-shadow(0 0 4px rgba(242, 207, 122, 0.55))",
              } as CSSProperties
            }
          />
        ))}

        <svg
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 h-36 w-full sm:h-52"
          aria-hidden="true"
        >
          {PINOS.map((pino, i) => {
            const h = pino.altura;
            const x = pino.x;
            const y = 220 - h;
            return (
              <path
                key={i}
                transform={`translate(${x} ${y})`}
                d={`M ${-0.5 * h} ${h} L ${-0.22 * h} ${0.62 * h} L ${-0.36 * h} ${0.62 * h} L ${-0.08 * h} ${0.3 * h} L ${-0.2 * h} ${0.3 * h} L 0 0 L ${0.2 * h} ${0.3 * h} L ${0.08 * h} ${0.3 * h} L ${0.36 * h} ${0.62 * h} L ${0.22 * h} ${0.62 * h} L ${0.5 * h} ${h} Z`}
                fill={pino.tono}
              />
            );
          })}
          <rect y="212" width="1440" height="8" fill="#08251d" />
        </svg>

        <MunecoNieve className="muneco-nieve--der absolute right-[4%] bottom-3 hidden h-40 w-auto drop-shadow-[0_16px_22px_rgba(0,0,0,0.5)] sm:block lg:right-[6%] lg:h-56" />
        <MunecoNieve className="muneco-nieve--izq absolute bottom-2 left-[3%] hidden h-28 w-auto opacity-90 drop-shadow-[0_12px_18px_rgba(0,0,0,0.5)] lg:block lg:h-36" />
      </div>

      <Nieve />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pt-8 pb-16 sm:px-6 sm:pt-12 lg:gap-10 lg:pb-20">
        <header className="flex flex-col items-center gap-6 text-center lg:flex-row lg:items-end lg:justify-between lg:text-left">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-dorado/40 bg-noche-2/60 px-4 py-1.5 text-[0.68rem] font-extrabold tracking-[0.22em] text-dorado-300 uppercase backdrop-blur-sm">
              <span aria-hidden="true">★</span> Correo oficial del Polo Norte
            </p>
            <h1 className="mt-4 font-display text-4xl leading-[1.05] font-semibold text-crema sm:text-5xl lg:text-6xl">
              La Correspondencia <span className="text-dorado-300">de Santa</span>
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-crema/85 sm:text-lg lg:mx-0">
              Escribe tu carta con calma: los elfos la llevarán volando hasta el Polo Norte… y Santa
              te responderá con una postal llena de magia.
            </p>
          </div>

          <CuentaRegresiva />
        </header>

        <ExperienciaCartas cartasIniciales={cartasIniciales} />

        <footer className="flex flex-col items-center gap-1.5 border-t border-dorado/20 pt-6 text-center text-xs leading-relaxed text-crema/60">
          <p>Hecha con magia, chocolate caliente y mucha nieve.</p>
          <p>
            Ilustración original del proyecto (arte propio, dedicado a CC0) · Tipografías Fraunces y
            Nunito (SIL OFL) · Detalles en CREDITS.md
          </p>
        </footer>
      </div>
    </main>
  );
}
