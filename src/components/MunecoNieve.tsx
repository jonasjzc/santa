export default function MunecoNieve({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 -24 120 184"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
      className={className}
    >
      <ellipse cx="60" cy="149" rx="44" ry="8" fill="#061428" opacity="0.55" />

      <g className="muneco-nieve">
        <path
          className="muneco-brazo muneco-brazo--izq"
          d="M34 74 L4 52 M17 62 L4 60 M22 66 L8 76"
          fill="none"
          stroke="#7a4a26"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          className="muneco-brazo muneco-brazo--der"
          d="M86 74 L116 52 M103 62 L116 60 M98 66 L112 76"
          fill="none"
          stroke="#7a4a26"
          strokeWidth="4.5"
          strokeLinecap="round"
        />

        <circle cx="60" cy="112" r="40" fill="#f4f9ff" stroke="#c3daf1" strokeWidth="2" />
        <circle cx="60" cy="66" r="30" fill="#f4f9ff" stroke="#c3daf1" strokeWidth="2" />
        <circle cx="60" cy="30" r="22" fill="#f4f9ff" stroke="#c3daf1" strokeWidth="2" />

        <path
          d="M34 50 C 44 58 76 58 86 50 L 86 62 C 76 70 44 70 34 62 Z"
          fill="#b32436"
        />
        <path d="M74 60 L90 60 L94 96 L80 96 Z" fill="#b32436" />
        <path
          d="M82 94 L80 102 M86 94 L85 102 M90 94 L90 102"
          stroke="#8e1f2f"
          strokeWidth="2"
          strokeLinecap="round"
        />

        <circle cx="60" cy="84" r="4" fill="#26354d" />
        <circle cx="60" cy="99" r="4" fill="#26354d" />
        <circle cx="60" cy="114" r="4" fill="#26354d" />

        <path d="M40 16 C 40 -2 80 -2 80 16 Z" fill="#b32436" />
        <rect x="38" y="12" width="44" height="9" rx="4.5" fill="#f7f3ea" />
        <circle cx="60" cy="-1" r="8" fill="#f7f3ea" />

        <circle cx="46" cy="37" r="4" fill="#f2a69a" opacity="0.65" />
        <circle cx="74" cy="37" r="4" fill="#f2a69a" opacity="0.65" />
        <circle cx="51" cy="26" r="3.2" fill="#1f2a3a" />
        <circle cx="69" cy="26" r="3.2" fill="#1f2a3a" />
        <circle cx="52" cy="25" r="1" fill="#ffffff" />
        <circle cx="70" cy="25" r="1" fill="#ffffff" />
        <path d="M60 31 L80 36 L60 39 Z" fill="#f08a24" />
        <path
          d="M48 43 C 54 48 66 48 72 43"
          fill="none"
          stroke="#1f2a3a"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
