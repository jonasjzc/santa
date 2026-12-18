"use client";

import Image from "next/image";
import type { CSSProperties } from "react";

const DESTELLOS: { left: string; top: string; tam: number; delay: string }[] = [
  { left: "14%", top: "38%", tam: 12, delay: "0.2s" },
  { left: "26%", top: "22%", tam: 9, delay: "0.5s" },
  { left: "40%", top: "30%", tam: 14, delay: "0.8s" },
  { left: "54%", top: "20%", tam: 10, delay: "1.1s" },
  { left: "68%", top: "34%", tam: 13, delay: "1.4s" },
  { left: "22%", top: "64%", tam: 8, delay: "0.7s" },
  { left: "50%", top: "58%", tam: 11, delay: "1.2s" },
  { left: "76%", top: "52%", tam: 9, delay: "1.6s" },
  { left: "84%", top: "26%", tam: 7, delay: "0.9s" },
];

const ESTRELLITAS: { left: string; top: string; tam: number; delay: string }[] = [
  { left: "8%", top: "14%", tam: 3, delay: "0.4s" },
  { left: "18%", top: "78%", tam: 2.5, delay: "1.1s" },
  { left: "32%", top: "10%", tam: 2, delay: "0.8s" },
  { left: "46%", top: "84%", tam: 3, delay: "1.5s" },
  { left: "62%", top: "12%", tam: 2.5, delay: "0.2s" },
  { left: "74%", top: "82%", tam: 3, delay: "1.2s" },
  { left: "88%", top: "18%", tam: 2.5, delay: "0.6s" },
  { left: "93%", top: "66%", tam: 2, delay: "1.7s" },
  { left: "58%", top: "70%", tam: 2.5, delay: "0.9s" },
];

export default function VueloCarta() {
  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(120%_70%_at_50%_-10%,#1b3563_0%,#0f2345_38%,#0a1730_70%,#071023_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute -top-24 left-1/2 h-[24rem] w-[24rem] -translate-x-1/2 rounded-full bg-dorado/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -left-16 h-80 w-[50%] rounded-full bg-pino/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -right-16 -bottom-24 h-80 w-[50%] rounded-full bg-arandano/20 blur-3xl"
      />

      {ESTRELLITAS.map((estrella, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="titilar absolute rounded-full bg-dorado-300 opacity-70"
          style={
            {
              left: estrella.left,
              top: estrella.top,
              width: `${estrella.tam}px`,
              height: `${estrella.tam}px`,
              "--dur": `${2.8 + i * 0.3}s`,
              "--delay": estrella.delay,
              filter: "drop-shadow(0 0 4px rgba(242, 207, 122, 0.6))",
            } as CSSProperties
          }
        />
      ))}

      <div className="relative flex h-full flex-col items-center justify-center gap-5 px-5 py-8 text-center sm:gap-7">
        <div role="status" className="flex flex-col items-center gap-1.5">
          <p className="text-[0.68rem] font-extrabold tracking-[0.22em] text-dorado-300 uppercase">
            Polo Norte · Correo en vuelo
          </p>
          <p className="font-display text-2xl leading-snug font-semibold text-crema sm:text-3xl">
            Los elfos están entregando tu carta
            <span aria-hidden="true">
              <span className="punto inline-block">.</span>
              <span className="punto inline-block" style={{ animationDelay: "0.18s" }}>
                .
              </span>
              <span className="punto inline-block" style={{ animationDelay: "0.36s" }}>
                .
              </span>
            </span>
          </p>
        </div>

        <div className="columpio relative w-[min(92vw,42rem,74vh)]" aria-hidden="true">
          <div className="absolute inset-x-8 inset-y-6 -z-10 rounded-full bg-dorado/15 blur-3xl" />
          <Image
            src="/ilustracion-santa-vuelo.svg"
            alt=""
            width={1539}
            height={840}
            unoptimized
            priority
            draggable={false}
            className="h-auto w-full drop-shadow-[0_26px_44px_rgba(0,0,0,0.6)] select-none"
          />
        </div>

        <div className="flex flex-col items-center gap-2.5">
          <div aria-hidden="true" className="flex items-center gap-2.5">
            <span className="puntito-vuelo" />
            <span className="puntito-vuelo" style={{ animationDelay: "0.2s" }} />
            <span className="puntito-vuelo" style={{ animationDelay: "0.4s" }} />
          </div>
          <p className="text-xs font-extrabold tracking-[0.18em] text-dorado-300 uppercase sm:text-sm">
            Volando hacia el buzón del Polo Norte
          </p>
        </div>
      </div>

      {DESTELLOS.map((destello, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="destello-vuelo"
          style={
            {
              left: destello.left,
              top: destello.top,
              "--tam": `${destello.tam}px`,
              "--delay": destello.delay,
            } as CSSProperties
          }
        />
      ))}

      <div aria-hidden="true" className="avion-vuelo">
        <svg viewBox="0 0 64 64" className="h-auto w-full" role="presentation">
          <path
            d="M5 32 L59 7 L41 57 L29 39 Z"
            fill="#fbf3df"
            stroke="#7a5310"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M29 39 L59 7" fill="none" stroke="#c9a24a" strokeWidth="1.6" />
          <path d="M5 32 L29 39 L41 57" fill="none" stroke="#e4c98a" strokeWidth="1.4" />
          <circle cx="35.5" cy="33.5" r="4" fill="#8e1f2f" stroke="#6f1623" strokeWidth="1" />
        </svg>
      </div>
    </div>
  );
}
