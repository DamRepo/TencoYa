import prisma from "@/lib/db";
import { recalcularScoreProducto } from "@/lib/scoreRecalculo";

type CuerpoHistorial = { precio: number };

function validarCuerpo(cuerpo: unknown): cuerpo is CuerpoHistorial {
  if (typeof cuerpo !== "object" || cuerpo === null) return false;
  const datos = cuerpo as Record<string, unknown>;
  return typeof datos.precio === "number" && Number.isFinite(datos.precio) && datos.precio >= 0;
}

// Registra un nuevo precio observado para un producto: agrega el punto a
// HistorialPrecio, actualiza el precio vigente en Producto, y dispara el
// recálculo del score (componente de precio) con ese nuevo dato.
export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const cuerpo = await request.json().catch(() => null);

  if (!validarCuerpo(cuerpo)) {
    return Response.json({ error: "Cuerpo inválido: se espera { precio: number }." }, { status: 400 });
  }

  const productoExistente = await prisma.producto.findUnique({ where: { id } });
  if (!productoExistente) {
    return Response.json({ error: "Producto no encontrado." }, { status: 404 });
  }

  await prisma.$transaction([
    prisma.historialPrecio.create({
      data: { productoId: id, precio: cuerpo.precio },
    }),
    prisma.producto.update({
      where: { id },
      data: { precio: cuerpo.precio },
    }),
  ]);

  const resultadoScore = await recalcularScoreProducto(id);

  return Response.json({ ok: true, score: resultadoScore }, { status: 201 });
}
