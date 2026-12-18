"use client";

import { useEffect, useState } from "react";

type Restante = {
  dias: number;
  horas: number;
  minutos: number;
  esNavidad: boolean;
};

function calcularRestante(ahora: Date): Restante {
  const anio = ahora.getFullYear();
  const navidad = new Date(anio, 11, 25, 0, 0, 0, 0);
  const esNavidad = ahora.getMonth() === 11 && ahora.getDate() === 25;

  let objetivo = navidad;
  if (ahora.getTime() >= navidad.getTime()) {
    objetivo = new Date(anio + 1, 11, 25, 0, 0, 0, 0);
  }

  const diff = Math.max(0, objetivo.getTime() - ahora.getTime());
  const totalMinutos = Math.floor(diff / 60000);

  return {
    dias: Math.floor(totalMinutos / 1440),
    horas: Math.floor((totalMinutos % 1440) / 60),
    minutos: totalMinutos % 60,
    esNavidad,
  };
}

export default function CuentaRegresiva() {
  const [restante, setRestante] = useState<Restante | null>(null);

  useEffect(() => {
    const actualizar = () => setRestante(calcularRestante(new Date()));
    actualizar();
    const intervalo = window.setInterval(actualizar, 1000);
    return () => window.clearInterval(intervalo);
  }, []);

  const unidades = restante
    ? [
        { valor: restante.dias, etiqueta: restante.dias === 1 ? "día" : "días" },
        { valor: restante.horas, etiqueta: restante.horas === 1 ? "hora" : "horas" },
        { valor: restante.minutos, etiqueta: restante.minutos === 1 ? "minuto" : "minutos" },
      ]
    : [
        { valor: null, etiqueta: "días" },
        { valor: null, etiqueta: "horas" },
        { valor: null, etiqueta: "minutos" },
      ];

  const titulo = restante?.esNavidad ? "¡Feliz Navidad!" : "Cuenta regresiva para Navidad";

  return (
    <div className="flex flex-col items-center gap-2 sm:items-end">
      <p className="text-xs font-bold tracking-[0.22em] text-dorado-300 uppercase">{titulo}</p>
      <div
        className="flex items-center gap-2 sm:gap-3"
        aria-live="off"
        aria-label={
          restante
            ? restante.esNavidad
              ? "¡Feliz Navidad! Santa ya va en camino"
              : `Faltan ${restante.dias} días, ${restante.horas} horas y ${restante.minutos} minutos para Navidad`
            : "Cargando cuenta regresiva para Navidad"
        }
      >
        {unidades.map((unidad, i) => (
          <div key={unidad.etiqueta} className="flex items-center gap-2 sm:gap-3">
            <div className="min-w-[4.4rem] rounded-2xl border border-dorado/45 bg-noche-2/70 px-3 py-2 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_12px_24px_-16px_rgba(0,0,0,0.9)] backdrop-blur-sm">
              <span className="block font-display text-2xl leading-none font-semibold text-dorado-300 tabular-nums sm:text-3xl">
                {unidad.valor === null ? "--" : String(unidad.valor).padStart(2, "0")}
              </span>
              <span className="mt-1 block text-[0.68rem] font-bold tracking-[0.14em] text-crema/80 uppercase">
                {unidad.etiqueta}
              </span>
            </div>
            {i < unidades.length - 1 ? (
              <span aria-hidden="true" className="font-display text-2xl text-dorado/70">
                :
              </span>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}
