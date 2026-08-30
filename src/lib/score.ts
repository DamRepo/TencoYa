import type { HistorialPrecio } from "@/generated/prisma/client";

// Solo funciones puras acá — nada de `import prisma`. TarjetaProducto (un
// componente cliente) importa este módulo para calcular el estado de
// precio en el navegador; si algo de acá tocara la base, Next intenta
// empaquetar `pg` para el browser y el build explota (net/tls/util no
// existen ahí). La parte que sí persiste en la base vive aparte, en
// src/lib/scoreRecalculo.ts, que solo importan las API routes.

// Hacen falta al menos este número de registros en HistorialPrecio para
// confiar en un mínimo/máximo histórico. Con menos, cualquier variación
// podría ser ruido de un solo punto. Es un umbral provisional para v1 —
// se puede subir sin tocar el schema.
const MINIMO_PUNTOS_HISTORIAL = 2;

export type ComponentePrecio = {
  valor: number;
  precioActual: number;
  minimoHistorico: number;
  maximoHistorico: number;
  promedioHistorico: number;
  cantidadPuntos: number;
};

export type DesgloseScore = {
  version: "v1";
  formula: string;
  precio: ComponentePrecio | { insuficiente: true; motivo: string };
  // Reservado para v1.1: reputación del vendedor. Queda en null hasta poder
  // identificar el item_id real de Mercado Libre a partir de la URL de
  // afiliado (el link corto de afiliados no resuelve a un producto
  // puntual — ver sesión 2026-08-28). No calcular ni simular.
  reputacion: null;
};

export type ResultadoScore = {
  score: number | null;
  calculadoEn: Date;
  desglose: DesgloseScore;
};

const FORMULA_V1 =
  "score = componentePrecio (único componente activo en v1). " +
  "componentePrecio = 10 - clamp((precioActual - min) / (max - min), 0, 1) * 9, " +
  "usando min/max de HistorialPrecio. Reputación del vendedor queda pendiente " +
  "para v1.1 y no participa del promedio todavía.";

/**
 * Componente de precio: posiciona el precio actual dentro del rango de
 * precios que el propio producto tuvo históricamente (HistorialPrecio).
 *
 *   posicion = (precioActual - mínimo histórico) / (máximo histórico - mínimo histórico)
 *   0 → el precio actual es el más bajo jamás registrado (mejor momento).
 *   1 → el precio actual es el más alto jamás registrado (peor momento).
 *
 * Se recorta a [0,1] porque el precio actual puede superar el rango
 * histórico (nuevo mínimo o nuevo máximo todavía no reflejado en un punto
 * de HistorialPrecio).
 *
 *   componentePrecio = 10 - posicion * 9   →   rango [1, 10], más barato = más alto.
 *
 * Devuelve null si no hay suficiente HistorialPrecio, o si todos los
 * puntos registrados tienen el mismo precio (no hay rango real contra el
 * cual comparar) — nunca un número aproximado de relleno.
 */
export function calcularComponentePrecio(
  precioActual: number,
  historial: HistorialPrecio[]
): ComponentePrecio | { insuficiente: true; motivo: string } {
  if (historial.length < MINIMO_PUNTOS_HISTORIAL) {
    return {
      insuficiente: true,
      motivo: `Hacen falta al menos ${MINIMO_PUNTOS_HISTORIAL} registros en HistorialPrecio (hay ${historial.length}).`,
    };
  }

  const precios = historial.map((punto) => punto.precio);
  const minimoHistorico = Math.min(...precios);
  const maximoHistorico = Math.max(...precios);

  if (maximoHistorico === minimoHistorico) {
    return {
      insuficiente: true,
      motivo: "Todos los registros de HistorialPrecio tienen el mismo precio: no hay rango para comparar.",
    };
  }

  const posicion = (precioActual - minimoHistorico) / (maximoHistorico - minimoHistorico);
  const posicionRecortada = Math.min(1, Math.max(0, posicion));
  const valor = Math.round((10 - posicionRecortada * 9) * 10) / 10;

  const promedioHistorico =
    Math.round((precios.reduce((suma, p) => suma + p, 0) / precios.length) * 100) / 100;

  return {
    valor,
    precioActual,
    minimoHistorico,
    maximoHistorico,
    promedioHistorico,
    cantidadPuntos: precios.length,
  };
}

function esComponenteValido(
  componente: ComponentePrecio | { insuficiente: true; motivo: string }
): componente is ComponentePrecio {
  return "valor" in componente;
}

/**
 * Combina los componentes activos en un único score 1–10, o null si el
 * único componente disponible (precio, en v1) no se pudo calcular.
 */
export function calcularScore(
  precioActual: number,
  historial: HistorialPrecio[]
): ResultadoScore {
  const componentePrecio = calcularComponentePrecio(precioActual, historial);

  return {
    score: esComponenteValido(componentePrecio) ? componentePrecio.valor : null,
    calculadoEn: new Date(),
    desglose: {
      version: "v1",
      formula: FORMULA_V1,
      precio: componentePrecio,
      reputacion: null,
    },
  };
}

export type EstadoPrecio = "bueno" | "normal" | "caro";

export const ETIQUETAS_ESTADO_PRECIO: Record<EstadoPrecio, string> = {
  bueno: "Buen precio",
  normal: "Precio normal",
  caro: "Está caro",
};

/**
 * Estado de precio (🟢/🟡/🔴, sección 12 de CLAUDE.md): la misma posición
 * del precio actual contra su historial que ya usa el componente de precio
 * del Score, leída como 3 franjas en vez de un número continuo — no es un
 * dato nuevo ni una regla aparte, es otra lectura del mismo cálculo.
 *
 *   componentePrecio >= 7  → 🟢 buen precio   (tercio más barato del rango histórico)
 *   componentePrecio >= 4  → 🟡 precio normal (tercio medio)
 *   componentePrecio <  4  → 🔴 está caro      (tercio más caro)
 *
 * null si no hay suficiente HistorialPrecio (mismo criterio que el Score:
 * ver calcularComponentePrecio) — nunca un estado inventado.
 */
export function calcularEstadoPrecio(
  precioActual: number,
  historial: HistorialPrecio[]
): { estado: EstadoPrecio; componentePrecio: ComponentePrecio } | null {
  const componente = calcularComponentePrecio(precioActual, historial);
  if (!esComponenteValido(componente)) return null;

  const estado: EstadoPrecio = componente.valor >= 7 ? "bueno" : componente.valor >= 4 ? "normal" : "caro";
  return { estado, componentePrecio: componente };
}

/**
 * "¿Vale la pena?" (sección 11 de CLAUDE.md): una conclusión corta, fija
 * por estado — no un texto por producto. Deriva 1 a 1 del mismo estado de
 * precio de arriba, así que cambiarla implica revisar también esos
 * umbrales. Cuando no hay historial suficiente, se dice explícitamente en
 * vez de forzar una conclusión.
 */
export function obtenerConclusionValePena(estado: EstadoPrecio | null): string {
  switch (estado) {
    case "bueno":
      return "Hoy está en uno de los mejores precios de su historial reciente. Buen momento para comprar.";
    case "normal":
      return "El precio está en línea con su promedio histórico: ni especialmente barato ni caro.";
    case "caro":
      return "Está más caro que su promedio histórico. Si no es urgente, podría convenir esperar.";
    case null:
      return "Todavía no tenemos suficiente historial de precio de este producto para opinar si conviene comprarlo ahora.";
  }
}
