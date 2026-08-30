import { recalcularScoreProducto } from "@/lib/scoreRecalculo";
import { Prisma } from "@/generated/prisma/client";

// Recálculo manual a demanda para un producto puntual — por ejemplo, si se
// sospecha que el score quedó desactualizado sin pasar por historial-precios.
export async function POST(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  try {
    const resultado = await recalcularScoreProducto(id);
    return Response.json(resultado);
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
      return Response.json({ error: "Producto no encontrado." }, { status: 404 });
    }
    throw error;
  }
}
