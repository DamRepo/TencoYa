// Sección "Novedades": noticias y lanzamientos tecnológicos.
// El resumen de cada noticia está pensado para leerse en ~30 segundos,
// así se puede reciclar directo como guión de Reels/TikTok.
//
// TODO: reemplazar con noticias reales — estas entradas son de ejemplo y
// muestran el formato esperado (título corto, resumen leíble en 30s).

export type Novedad = {
  id: string;
  titulo: string;
  /** Resumen corto, leíble en ~30 segundos. Sirve como guión de video. */
  resumen: string;
  /** Fecha de publicación en formato ISO (YYYY-MM-DD). */
  fecha: string;
  imagen?: string;
};

export const NOVEDADES: Novedad[] = [
  {
    id: "ejemplo-lanzamiento-gpu",
    titulo: "Ejemplo: llega a Argentina la nueva generación de placas de video",
    resumen:
      "Si estabas por comprar placa de video, frená un segundo. Esta semana empezó a llegar la nueva generación al país, y eso significa dos cosas: los modelos nuevos arrancan caros, pero los de la generación anterior van a bajar fuerte en las próximas semanas. Nuestra recomendación: si no te urge, esperá el reacomodo de precios. Te avisamos cuando baje.",
    fecha: "2026-07-15",
  },
  {
    id: "ejemplo-precio-ram",
    titulo: "Ejemplo: la memoria RAM tocó su precio más bajo del año",
    resumen:
      "Dato corto y al pie: la RAM está en su punto más barato del año. Si tu PC tiene 8GB y se traba con las pestañas del navegador, este es EL momento de pasar a 16 o 32GB. Es el upgrade más barato con el impacto más grande en el uso diario. En la web te dejamos las mejores ofertas que encontramos.",
    fecha: "2026-07-08",
  },
  {
    id: "ejemplo-evento-ofertas",
    titulo: "Ejemplo: se viene una semana de ofertas en tecnología",
    resumen:
      "Anotá esta fecha. La semana que viene arranca un evento de descuentos en tecnología y ya sabemos cómo funciona: los primeros dos días aparecen las mejores ofertas reales, después se mezclan con descuentos inflados. Nosotros vamos a estar comparando contra el historial de precios para decirte cuáles valen la pena de verdad.",
    fecha: "2026-07-01",
  },
];

/** Novedades ordenadas de más reciente a más antigua. */
export function obtenerNovedadesOrdenadas(): Novedad[] {
  return [...NOVEDADES].sort((a, b) => b.fecha.localeCompare(a.fecha));
}
