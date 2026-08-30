import prisma from "@/lib/db";
import { recalcularScoreProducto } from "@/lib/scoreRecalculo";

// Recálculo en lote a demanda (ej. disparado por un cron externo simple con
// curl, o a mano). No hace falta un sistema de jobs para v1: si el volumen
// de productos crece mucho esto puede paginarse, pero hoy no hace falta.
export async function POST() {
  const productos = await prisma.producto.findMany({ select: { id: true } });

  const resultados = await Promise.all(
    productos.map(async (producto) => {
      const resultado = await recalcularScoreProducto(producto.id);
      return { id: producto.id, score: resultado.score };
    })
  );

  return Response.json({
    ok: true,
    cantidadProcesados: resultados.length,
    resultados,
  });
}
