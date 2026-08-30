"use client";

import { useEffect, useState } from "react";
import { useEnViewport } from "@/lib/hooks/useEnViewport";

// Count-up de 0 → valorObjetivo al entrar en viewport, una sola vez (no
// loop) — comunica la magnitud real de la variación de precio, no es
// decorativo. El signo/color/flecha los resuelve quien llama.
interface PorcentajeAnimadoProps {
  valorObjetivo: number;
  decimales?: number;
  duracionMs?: number;
  className?: string;
}

export default function PorcentajeAnimado({
  valorObjetivo,
  decimales = 0,
  duracionMs = 600,
  className,
}: PorcentajeAnimadoProps) {
  const { ref, visible } = useEnViewport<HTMLSpanElement>();
  const [valorMostrado, setValorMostrado] = useState(0);

  useEffect(() => {
    if (!visible) return;

    let frame: number;
    const inicio = performance.now();

    const animar = (ahora: number) => {
      const progreso = Math.min(1, (ahora - inicio) / duracionMs);
      const progresoSuavizado = 1 - Math.pow(1 - progreso, 3);
      setValorMostrado(valorObjetivo * progresoSuavizado);
      if (progreso < 1) frame = requestAnimationFrame(animar);
    };

    frame = requestAnimationFrame(animar);
    return () => cancelAnimationFrame(frame);
  }, [visible, valorObjetivo, duracionMs]);

  return (
    <span ref={ref} className={`font-mono ${className ?? ""}`}>
      {valorMostrado.toFixed(decimales)}%
    </span>
  );
}
