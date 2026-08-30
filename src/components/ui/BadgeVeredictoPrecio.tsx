"use client";

import { Minus, TrendingDown, TrendingUp } from "lucide-react";
import { ETIQUETAS_ESTADO_PRECIO, type EstadoPrecio } from "@/lib/score";
import { useEnViewport } from "@/lib/hooks/useEnViewport";

// Badge de veredicto de precio (Fase B del rediseño UI). Reemplaza el mapa
// de emojis ICONOS_ESTADO_PRECIO (🟢/🟡/🔴): mismo cálculo de 3 tramos de
// calcularEstadoPrecio (sección 12 de CLAUDE.md), presentado con color
// semántico + ícono SVG + texto, sin emoji. Fase C: fade + slide corto al
// entrar en viewport, una sola vez.
interface BadgeVeredictoPrecioProps {
  estado: EstadoPrecio | null;
}

const ICONOS: Record<EstadoPrecio, typeof TrendingDown> = {
  bueno: TrendingDown,
  normal: Minus,
  caro: TrendingUp,
};

const COLORES: Record<EstadoPrecio, string> = {
  bueno: "bg-exito/10 text-exito",
  normal: "bg-atencion/10 text-atencion",
  caro: "bg-error/10 text-error",
};

export default function BadgeVeredictoPrecio({ estado }: BadgeVeredictoPrecioProps) {
  const { ref, visible } = useEnViewport<HTMLSpanElement>();
  const clasesAnimacion = `transition-all duration-300 ${
    visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"
  }`;

  if (!estado) {
    return (
      <span
        ref={ref}
        className={`w-fit text-xs font-semibold px-2.5 py-1 rounded-full bg-fondo-secundario text-texto-secundario ${clasesAnimacion}`}
      >
        Historial insuficiente
      </span>
    );
  }

  const Icono = ICONOS[estado];
  // El estado "bueno" es el veredicto más destacado (mejor precio) — suma un
  // glow puntual de dos tonos (acento+violeta, ver globals.css) alrededor,
  // sin tocar el relleno verde: el color de precio sigue siendo solo
  // semántico, la regla de marca de Fase B no cambia.
  const claseDestacado = estado === "bueno" ? "glow-acento" : "";

  return (
    <span
      ref={ref}
      className={`w-fit inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${COLORES[estado]} ${claseDestacado} ${clasesAnimacion}`}
    >
      <Icono className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
      {ETIQUETAS_ESTADO_PRECIO[estado]}
    </span>
  );
}
