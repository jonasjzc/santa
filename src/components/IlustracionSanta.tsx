"use client";

import { useId, type CSSProperties } from "react";

const titilar = (delay: string, dur = "3.2s"): CSSProperties =>
  ({ "--delay": delay, "--dur": dur }) as CSSProperties;

const ESTRELLAS = [
  { x: 42, y: 44, r: 1.7 },
  { x: 92, y: 78, r: 1.3 },
  { x: 146, y: 34, r: 1.9 },
  { x: 232, y: 58, r: 1.4 },
  { x: 302, y: 30, r: 1.2 },
  { x: 366, y: 66, r: 1.8 },
  { x: 430, y: 38, r: 1.3 },
  { x: 470, y: 118, r: 1.1 },
  { x: 566, y: 112, r: 1.6 },
  { x: 60, y: 124, r: 1.4 },
  { x: 282, y: 98, r: 1.2 },
  { x: 352, y: 112, r: 1.5 },
  { x: 202, y: 116, r: 1.1 },
  { x: 580, y: 34, r: 1.2 },
];

const COPOS_CIELO = [
  [78, 150, 1.5],
  [132, 92, 1.1],
  [188, 170, 1.4],
  [248, 124, 1.2],
  [296, 186, 1.6],
  [336, 70, 1.1],
  [410, 168, 1.4],
  [452, 96, 1.3],
  [540, 162, 1.6],
  [574, 84, 1.2],
  [150, 210, 1.7],
  [380, 206, 1.5],
  [510, 206, 1.3],
  [24, 188, 1.2],
];

export default function IlustracionSanta({ className = "" }: { className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const id = (nombre: string) => `${uid}-${nombre}`;
  const url = (nombre: string) => `url(#${id(nombre)})`;
  const estrellaCuatro = "M0 -9 L2.2 -2.2 L9 0 L2.2 2.2 L0 9 L-2.2 2.2 L-9 0 L-2.2 -2.2 Z";

  return (
    <svg
      viewBox="0 0 600 300"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-labelledby={`${id("titulo")} ${id("desc")}`}
      className={className}
    >
      <title id={id("titulo")}>Santa Claus en su trineo junto a Rodolfo, el reno de nariz roja</title>
      <desc id={id("desc")}>
        En una noche azul y estrellada, Santa Claus viaja en su trineo rojo y dorado tirado por
        Rodolfo, el reno de nariz roja que brilla como un farol, sobre un pueblo nevado lleno de
        ventanas cálidas.
      </desc>

      <defs>
        <linearGradient id={id("cielo")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#07122b" />
          <stop offset="0.55" stopColor="#16305c" />
          <stop offset="1" stopColor="#2a5478" />
        </linearGradient>
        <radialGradient id={id("lunera")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#f6e3a1" stopOpacity="0.45" />
          <stop offset="1" stopColor="#f6e3a1" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id("haloNariz")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ff6b66" stopOpacity="0.9" />
          <stop offset="0.55" stopColor="#ff4d4d" stopOpacity="0.35" />
          <stop offset="1" stopColor="#ff4d4d" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id("ventana")} cx="0.5" cy="0.5" r="0.6">
          <stop offset="0" stopColor="#fff3c4" />
          <stop offset="1" stopColor="#f0c263" />
        </radialGradient>
        <linearGradient id={id("trineo")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d33a48" />
          <stop offset="1" stopColor="#8e1f2f" />
        </linearGradient>
        <linearGradient id={id("saco")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f0c45c" />
          <stop offset="1" stopColor="#b9852c" />
        </linearGradient>
        <linearGradient id={id("nieve")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eef6ff" />
          <stop offset="1" stopColor="#c9def3" />
        </linearGradient>
      </defs>

      {/* Cielo */}
      <rect width="600" height="300" fill={url("cielo")} />

      {/* Luna */}
      <circle cx="510" cy="58" r="52" fill={url("lunera")} />
      <circle cx="510" cy="58" r="25" fill="#f7e7b0" />
      <circle cx="501" cy="51" r="4.2" fill="#e6d192" opacity="0.75" />
      <circle cx="517" cy="64" r="3.2" fill="#e6d192" opacity="0.7" />
      <circle cx="505" cy="68" r="2.2" fill="#e6d192" opacity="0.65" />

      {/* Estrellas */}
      {ESTRELLAS.map((e, i) => (
        <circle key={i} cx={e.x} cy={e.y} r={e.r} fill="#f8edc4" opacity="0.85" />
      ))}
      <g transform="translate(112 58)">
        <path
          d={estrellaCuatro}
          fill="#f6e3a1"
          className="titilar"
          style={titilar("0.3s", "3.6s")}
        />
      </g>
      <g transform="translate(264 74) scale(0.65)">
        <path
          d={estrellaCuatro}
          fill="#f2cf7a"
          className="titilar"
          style={titilar("1.1s", "4.2s")}
        />
      </g>
      <g transform="translate(404 90) scale(0.8)">
        <path
          d={estrellaCuatro}
          fill="#f6e3a1"
          className="titilar"
          style={titilar("0.7s", "3.9s")}
        />
      </g>
      <g transform="translate(556 146) scale(0.6)">
        <path
          d={estrellaCuatro}
          fill="#f2cf7a"
          className="titilar"
          style={titilar("1.6s", "4.4s")}
        />
      </g>

      {/* Copos de nieve en el cielo */}
      {COPOS_CIELO.map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill="#ffffff" opacity="0.55" />
      ))}

      {/* Colina lejana */}
      <path
        d="M0 232 C 70 216 150 224 230 236 C 320 250 400 226 480 230 C 540 233 580 240 600 244 L 600 300 L 0 300 Z"
        fill="#0c2846"
      />

      {/* Pueblo */}
      <g>
        {/* Casa izquierda */}
        <rect x="30" y="240" width="70" height="54" fill="#16395a" />
        <path d="M20 242 L65 210 L110 242 Z" fill="#1d4a70" />
        <path d="M20 242 L65 210 L110 242 L103 242 L65 217 L27 242 Z" fill={url("nieve")} />
        <rect x="78" y="215" width="9" height="20" fill="#0f2b47" />
        <rect x="76" y="213" width="13" height="4" rx="2" fill={url("nieve")} />
        <rect x="42" y="254" width="13" height="15" rx="2" fill={url("ventana")} />
        <rect x="72" y="254" width="13" height="15" rx="2" fill={url("ventana")} />
        <path d="M48.5 254 V269 M42 261.5 H55 M78.5 254 V269 M72 261.5 H85" stroke="#16395a" strokeWidth="1.4" />

        {/* Casa central */}
        <rect x="150" y="232" width="64" height="60" fill="#13324f" />
        <path d="M141 234 L182 202 L223 234 Z" fill="#1b4568" />
        <path d="M141 234 L182 202 L223 234 L216 234 L182 209 L148 234 Z" fill={url("nieve")} />
        <rect x="196" y="206" width="8" height="18" fill="#0f2b47" />
        <rect x="194" y="204" width="12" height="4" rx="2" fill={url("nieve")} />
        <rect x="162" y="250" width="12" height="14" rx="2" fill={url("ventana")} />
        <rect x="188" y="250" width="12" height="14" rx="2" fill={url("ventana")} />

        {/* Casa derecha */}
        <rect x="452" y="238" width="84" height="54" fill="#13324f" />
        <path d="M442 240 L494 204 L546 240 Z" fill="#1b4568" />
        <path d="M442 240 L494 204 L546 240 L538 240 L494 211 L450 240 Z" fill={url("nieve")} />
        <rect x="468" y="256" width="12" height="14" rx="2" fill={url("ventana")} />
        <rect x="490" y="256" width="12" height="14" rx="2" fill={url("ventana")} />
        <rect x="512" y="256" width="12" height="14" rx="2" fill={url("ventana")} />

        {/* Casita del fondo */}
        <rect x="556" y="248" width="40" height="44" fill="#12304c" />
        <path d="M549 250 L576 226 L603 250 Z" fill="#1a4264" />
        <path d="M549 250 L576 226 L603 250 L597 250 L576 232 L555 250 Z" fill={url("nieve")} />
        <rect x="570" y="262" width="10" height="12" rx="2" fill={url("ventana")} />

        {/* Pinos */}
        <path d="M128 240 L146 268 L137 268 L152 290 L104 290 L119 268 L110 268 Z" fill="#0e3b2e" />
        <rect x="125" y="290" width="6" height="12" fill="#3d2a1a" />
        <path d="M238 258 L250 278 L244 278 L254 294 L222 294 L232 278 L226 278 Z" fill="#0c3327" />
        <rect x="236" y="294" width="4" height="8" fill="#3d2a1a" />
        <path d="M426 254 L444 280 L435 280 L450 300 L402 300 L417 280 L408 280 Z" fill="#0e3b2e" />
      </g>

      {/* Líneas de viento */}
      <g fill="none" stroke="#ffffff" strokeOpacity="0.22" strokeWidth="1.6" strokeLinecap="round">
        <path d="M54 148 C 68 140 82 140 96 148" />
        <path d="M40 166 C 56 158 72 158 88 166" />
        <path d="M70 184 C 82 178 92 178 104 184" />
      </g>

      {/* Estela y destellos mágicos del trineo */}
      <g fill="none" stroke="#f2cf7a" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round">
        <path d="M112 198 C 92 192 84 204 64 196" />
        <path d="M124 212 C 104 208 94 218 74 212" />
      </g>
      <g transform="translate(98 128) scale(0.55)">
        <path
          d={estrellaCuatro}
          fill="#ffe7b0"
          className="titilar"
          style={titilar("0.5s", "3.1s")}
        />
      </g>
      <g transform="translate(56 170) scale(0.45)">
        <path
          d={estrellaCuatro}
          fill="#f2cf7a"
          className="titilar"
          style={titilar("1.3s", "3.7s")}
        />
      </g>
      <g transform="translate(240 110) scale(0.42)">
        <path
          d={estrellaCuatro}
          fill="#ffe7b0"
          className="titilar"
          style={titilar("0.9s", "4.1s")}
        />
      </g>

      {/* Riendas */}
      <path
        d="M200 136 C 244 148 310 147 362 138"
        fill="none"
        stroke="#f2cf7a"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.9"
      />

      {/* Trineo con Santa */}
      <g transform="translate(168 168)">
        <g className="flotar-suave">
        <path
          d="M-66 42 C -40 56 18 54 42 40 C 46 38 46 34 42 32"
          fill="none"
          stroke="#f2cf7a"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M-30 30 L-26 42 M14 30 L12 42 M34 24 L38 34"
          stroke="#e2b051"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Saco de regalos */}
        <path
          d="M-58 -8 C -70 -34 -52 -48 -38 -40 C -26 -33 -28 -14 -34 -6 Z"
          fill={url("saco")}
          stroke="#8f661c"
          strokeWidth="1.5"
        />
        <path
          d="M-50 -38 C -46 -42 -42 -43 -38 -40"
          fill="none"
          stroke="#8f661c"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="-46" cy="-22" r="2.2" fill="#fff3c4" opacity="0.8" />
        <circle cx="-39" cy="-13" r="1.6" fill="#fff3c4" opacity="0.8" />

        {/* Cuerpo del trineo */}
        <path
          d="M-64 -2 C -62 20 -46 32 -14 32 L28 32 C 40 32 46 24 50 8 L56 -6 L22 2 C 4 6 -30 6 -64 -2 Z"
          fill={url("trineo")}
          stroke="#f2cf7a"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M56 -6 C 62 -12 60 -22 50 -22 C 44 -22 42 -16 46 -12"
          fill="none"
          stroke="#f2cf7a"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M-64 -2 C -76 -8 -74 -24 -62 -22"
          fill="none"
          stroke="#f2cf7a"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Regalo */}
        <rect x="-50" y="10" width="18" height="17" rx="3" fill="#1c7a5c" stroke="#0f5740" strokeWidth="1.2" />
        <path d="M-41 10 V27 M-50 18.5 H-32" stroke="#f2cf7a" strokeWidth="2" />

        {/* Santa */}
        <path d="M-28 -8 C -32 -28 -18 -40 -4 -38 C 7 -36 10 -22 7 -8 Z" fill="#b32436" />
        <path
          d="M0 -26 C 12 -30 20 -32 28 -33"
          fill="none"
          stroke="#b32436"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <circle cx="30" cy="-33" r="4.4" fill="#f3c7a2" />
        <circle cx="-10" cy="-50" r="12" fill="#f3c7a2" />
        <path
          d="M-22 -50 C -24 -36 -16 -28 -8 -29 C 0 -30 4 -40 1 -50 C -5 -46 -16 -46 -22 -50 Z"
          fill="#f7f3ea"
        />
        <circle cx="-6" cy="-52" r="1.6" fill="#2a2018" />
        <circle cx="-14" cy="-48" r="2.3" fill="#e79a8a" opacity="0.7" />
        <path d="M-24 -58 C -21 -64 -15 -72 -9 -77 C -3 -71 1 -63 3 -58 Z" fill="#b32436" />
        <rect x="-25" y="-60" width="29" height="6" rx="3" fill="#f7f3ea" />
        <circle cx="-9" cy="-78" r="4" fill="#f7f3ea" />
        <rect x="-14" y="-12" width="21" height="5" rx="2" fill="#2b2016" />
        <rect x="-5" y="-13" width="5" height="7" rx="1" fill="#f2cf7a" />
        </g>
      </g>

      {/* Rodolfo, el reno de nariz roja */}
      <g transform="translate(332 150)">
        <g className="flotar-suave" style={{ animationDelay: "0.7s" }}>
        <circle cx="70" cy="-31" r="17" fill={url("haloNariz")} />
        <path d="M-28 4 L-40 26" stroke="#6e4526" strokeWidth="5" strokeLinecap="round" />
        <path d="M-18 6 L-26 28" stroke="#8a5a36" strokeWidth="5" strokeLinecap="round" />
        <path d="M18 4 L26 26" stroke="#8a5a36" strokeWidth="5" strokeLinecap="round" />
        <path d="M26 0 L38 20" stroke="#6e4526" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="-36" cy="-8" rx="6" ry="4" fill="#f7f3ea" transform="rotate(-20 -36 -8)" />
        <ellipse cx="0" cy="-4" rx="34" ry="17" fill="#8a5a36" />
        <ellipse cx="2" cy="4" rx="26" ry="8" fill="#b07c52" opacity="0.75" />
        <path
          d="M20 -10 C 26 -26 32 -38 40 -44 L 52 -36 C 44 -26 38 -12 32 2 Z"
          fill="#8a5a36"
        />
        <path
          d="M24 -22 C 30 -16 32 -8 32 0"
          fill="none"
          stroke="#f2cf7a"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="30" cy="-12" r="2.6" fill="#d9a53a" />
        <ellipse cx="44" cy="-46" rx="5" ry="8" fill="#8a5a36" transform="rotate(-28 44 -46)" />
        <ellipse cx="44" cy="-46" rx="2.4" ry="4.6" fill="#d9a98a" transform="rotate(-28 44 -46)" />
        <path
          d="M44 -48 C 40 -58 36 -64 30 -70 M38 -60 C 32 -62 28 -64 24 -64 M42 -54 C 46 -60 50 -64 56 -68 M48 -62 C 52 -66 54 -68 58 -68"
          fill="none"
          stroke="#ead9b8"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M48 -48 C 52 -56 58 -62 62 -68 M54 -60 C 58 -62 62 -63 66 -66 M50 -54 C 54 -58 58 -60 63 -62"
          fill="none"
          stroke="#d8c39b"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <g transform="rotate(-8 52 -34)">
          <ellipse cx="52" cy="-34" rx="14" ry="10" fill="#8a5a36" />
          <ellipse cx="64" cy="-31" rx="9" ry="6.5" fill="#b07c52" />
          <circle cx="70" cy="-31" r="5.2" fill="#ff3f3f" className="nariz-roja" />
          <circle cx="51" cy="-37" r="1.8" fill="#1c140d" />
          <circle cx="51.7" cy="-37.7" r="0.6" fill="#ffffff" />
        </g>
        <g transform="translate(86 -46)">
          <path
            d="M0 -6 L1.4 -1.4 L6 0 L1.4 1.4 L0 6 L-1.4 1.4 L-6 0 L-1.4 -1.4 Z"
            fill="#ffe7b0"
            className="titilar"
            style={titilar("0.2s", "2.4s")}
          />
        </g>
        </g>
      </g>

      {/* Nieve en primer plano */}
      <path
        d="M0 274 C 90 262 170 268 260 276 C 360 285 470 266 600 276 L 600 300 L 0 300 Z"
        fill="#e8f1fb"
        opacity="0.92"
      />

      {/* Muñeco de nieve con sombrero de copa */}
      <ellipse cx="312" cy="296" rx="20" ry="4" fill="#b9d3ea" opacity="0.75" />
      <g transform="translate(312 262)">
        <g className="muneco-postal">
          <circle cx="0" cy="26" r="14" fill="#f8fbff" stroke="#c9dff4" strokeWidth="1.2" />
          <circle cx="0" cy="10" r="11" fill="#f8fbff" stroke="#c9dff4" strokeWidth="1.2" />
          <circle cx="0" cy="-4" r="8.5" fill="#f8fbff" stroke="#c9dff4" strokeWidth="1.2" />
          <path
            d="M-10 9 L-22 0 M-21 -1 L-26 -4 M-21 -1 L-17 2 M10 9 L22 1 M21 0 L26 -3 M21 0 L17 3"
            fill="none"
            stroke="#6e4526"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M-9 1.5 C -4 5.5 4 5.5 9 1.5 L 9 6.5 C 4 10.5 -4 10.5 -9 6.5 Z"
            fill="#b32436"
          />
          <path d="M5 6 L9 6 L10 16 L6 16 Z" fill="#b32436" />
          <rect x="-9.5" y="-21" width="19" height="4" rx="1.6" fill="#26354d" />
          <rect x="-5.5" y="-33" width="11" height="12" rx="1.8" fill="#26354d" />
          <rect x="-5.5" y="-25" width="11" height="3.2" fill="#b32436" />
          <circle cx="-3" cy="-6" r="1.1" fill="#1f2a3a" />
          <circle cx="3" cy="-6" r="1.1" fill="#1f2a3a" />
          <path d="M0 -3.6 L9 -1.8 L0 -0.6 Z" fill="#f08a24" />
          <circle cx="-3" cy="0" r="0.8" fill="#1f2a3a" />
          <circle cx="0" cy="1.2" r="0.8" fill="#1f2a3a" />
          <circle cx="3" cy="0" r="0.8" fill="#1f2a3a" />
          <circle cx="0" cy="15" r="1.3" fill="#26354d" />
          <circle cx="0" cy="22" r="1.3" fill="#26354d" />
        </g>
      </g>

      {/* Muñequito de nieve con gorro rojo */}
      <ellipse cx="274" cy="295" rx="15" ry="3.2" fill="#b9d3ea" opacity="0.75" />
      <g transform="translate(274 270) scale(0.72)">
        <g className="muneco-postal muneco-postal--dos">
          <circle cx="0" cy="24" r="12.5" fill="#f8fbff" stroke="#c9dff4" strokeWidth="1.2" />
          <circle cx="0" cy="9.5" r="10" fill="#f8fbff" stroke="#c9dff4" strokeWidth="1.2" />
          <circle cx="0" cy="-3.5" r="7.8" fill="#f8fbff" stroke="#c9dff4" strokeWidth="1.2" />
          <path
            d="M-9 8 L-20 1 M-19 0 L-24 -3 M-19 0 L-15 3 M9 8 L20 2 M19 1 L24 -2 M19 1 L15 4"
            fill="none"
            stroke="#6e4526"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M-8 1.5 C -3.5 5 3.5 5 8 1.5 L 8 5.8 C 3.5 9.3 -3.5 9.3 -8 5.8 Z"
            fill="#1f7a5c"
          />
          <path d="M4.5 5 L8 5 L9 14 L5.5 14 Z" fill="#1f7a5c" />
          <path d="M-8 -7 C -8 -17 8 -17 8 -7 Z" fill="#b32436" />
          <rect x="-8.5" y="-9" width="17" height="4" rx="2" fill="#f7f3ea" />
          <circle cx="0" cy="-17.5" r="3" fill="#f7f3ea" />
          <circle cx="-2.8" cy="-5.5" r="1" fill="#1f2a3a" />
          <circle cx="2.8" cy="-5.5" r="1" fill="#1f2a3a" />
          <path d="M0 -3.2 L8 -1.6 L0 -0.4 Z" fill="#f08a24" />
          <circle cx="0" cy="14" r="1.2" fill="#26354d" />
          <circle cx="0" cy="20.5" r="1.2" fill="#26354d" />
        </g>
      </g>
    </svg>
  );
}
