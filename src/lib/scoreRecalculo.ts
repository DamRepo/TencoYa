import prisma from "@/lib/db";
import { calcularScore, type ResultadoScore } from "@/lib/score";

// Solo lo importan las API routes (server-only) — separado de score.ts
// justamente para que ese módulo pueda importarse desde componentes
// cliente sin arrastrar prisma/pg al bundle del browser.
//
// Recalcula y persiste el score de un producto puntual. Se dispara:
//  - al crearlo (POST /api/productos) — normalmente da null, todavía sin historial.
//  - al registrarse un nuevo precio (POST /api/productos/[id]/historial-precios).
//  - a demanda vía POST /api/productos/[id]/recalcular-score.
// Ver README.score.md para el detalle de cuándo se dispara cada uno.
export async function recalcularScoreProducto(productoId: string): Promise<ResultadoScore> {
  const producto = await prisma.producto.findUniqueOrThrow({
    where: { id: productoId },
    include: { historialPrecios: true },
  });

  const resultado = calcularScore(producto.precio, producto.historialPrecios);

  await prisma.producto.update({
    where: { id: productoId },
    data: {
      score: resultado.score,
      scoreCalculadoEn: resultado.calculadoEn,
      scoreDesglose: resultado.desglose,
    },
  });

  return resultado;
}
