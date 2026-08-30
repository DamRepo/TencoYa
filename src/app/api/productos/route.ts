import prisma from "@/lib/db";
import { obtenerProductos, esSubcategoriaValida } from "@/lib/productos";
import { recalcularScoreProducto } from "@/lib/scoreRecalculo";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const categoria = searchParams.get("categoria")?.trim();

  const productos = await obtenerProductos(categoria ? categoria : undefined);

  return Response.json(productos);
}

type CuerpoProducto = {
  titulo: string;
  precio: number;
  moneda: string;
  urlAfiliado: string;
  urlVideo?: string;
  categoria: string;
  subcategoria?: string;
  imagenPortada: string;
};

function validarCuerpo(cuerpo: unknown): cuerpo is CuerpoProducto {
  if (typeof cuerpo !== "object" || cuerpo === null) return false;
  const datos = cuerpo as Record<string, unknown>;
  return (
    typeof datos.titulo === "string" &&
    datos.titulo.trim() !== "" &&
    typeof datos.precio === "number" &&
    Number.isFinite(datos.precio) &&
    datos.precio >= 0 &&
    typeof datos.moneda === "string" &&
    typeof datos.urlAfiliado === "string" &&
    (datos.urlVideo === undefined || typeof datos.urlVideo === "string") &&
    typeof datos.categoria === "string" &&
    esSubcategoriaValida(datos.categoria, datos.subcategoria) &&
    typeof datos.imagenPortada === "string"
  );
}

export async function POST(request: Request) {
  const cuerpo = await request.json().catch(() => null);

  if (!validarCuerpo(cuerpo)) {
    return Response.json(
      {
        error:
          "Cuerpo inválido: se esperan titulo, precio, moneda, urlAfiliado, categoria e imagenPortada. " +
          "subcategoria es opcional y solo válida junto a categoria=\"pc-y-componentes\".",
      },
      { status: 400 }
    );
  }

  const producto = await prisma.producto.create({
    data: {
      titulo: cuerpo.titulo.trim(),
      precio: cuerpo.precio,
      moneda: cuerpo.moneda,
      urlAfiliado: cuerpo.urlAfiliado,
      urlVideo: cuerpo.urlVideo,
      categoria: cuerpo.categoria,
      subcategoria: cuerpo.subcategoria,
      imagenPortada: cuerpo.imagenPortada,
    },
  });

  // Normalmente da null: un producto recién creado todavía no tiene
  // HistorialPrecio. Se llama igual para dejar scoreCalculadoEn/scoreDesglose
  // en un estado explícito ("sin historial") en vez de simplemente ausentes.
  await recalcularScoreProducto(producto.id);
  const productoConScore = await prisma.producto.findUniqueOrThrow({ where: { id: producto.id } });

  return Response.json(productoConScore, { status: 201 });
}
