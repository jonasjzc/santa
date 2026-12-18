import type { CSSProperties } from "react";

const COPOS = Array.from({ length: 28 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  tam: 4 + ((i * 13) % 6),
  dur: 9 + ((i * 7) % 10),
  delay: -((i * 17) % 19),
  deriva: ((i % 5) - 2) * 16,
  opacidad: 0.5 + ((i * 3) % 4) * 0.12,
}));

export default function Nieve() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden select-none"
    >
      {COPOS.map((copo, i) => (
        <span
          key={i}
          className="nieve-copo"
          style={
            {
              "--x": `${copo.left}%`,
              "--tam": `${copo.tam}px`,
              "--dur": `${copo.dur}s`,
              "--delay": `${copo.delay}s`,
              "--deriva": `${copo.deriva}px`,
              "--opacidad": copo.opacidad,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
