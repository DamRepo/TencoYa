import prisma from "@/lib/db";
import type { Producto, HistorialPrecio } from "@/generated/prisma/client";

// Campos que no vienen directo de la tabla Producto, sino que se calculan a
// partir de su HistorialPrecio real. Si el producto todavía no tiene
// historial cargado (hoy nada lo escribe todavía), quedan en su valor
// "sin dato" en vez de inventarse.
export type ProductoConDerivados = Producto & {
  historialPrecios: HistorialPrecio[];
  imagen: string;
  precioAnterior: number | null;
  variacionPrecio: number;
  estaEnOferta: boolean;
};

function derivarCamposPrecio(
  producto: Producto & { historialPrecios: HistorialPrecio[] }
): ProductoConDerivados {
  const historialOrdenado = [...producto.historialPrecios].sort(
    (a, b) => a.fecha.getTime() - b.fecha.getTime()
  );
  const precioAnterior = historialOrdenado.length > 0 ? historialOrdenado[0].precio : null;
  const variacionPrecio =
    precioAnterior != null && precioAnterior !== 0
      ? Math.round(((producto.precio - precioAnterior) / precioAnterior) * 100)
      : 0;

  return {
    ...producto,
    imagen: producto.imagenPortada,
    precioAnterior,
    variacionPrecio,
    estaEnOferta: precioAnterior != null && producto.precio < precioAnterior,
  };
}

export async function obtenerProductos(categoriaSlug?: string): Promise<ProductoConDerivados[]> {
  const productos = await prisma.producto.findMany({
    where: categoriaSlug ? { categoria: categoriaSlug } : undefined,
    include: { historialPrecios: true },
    orderBy: { creadoEn: "desc" },
  });
  return productos.map(derivarCamposPrecio);
}

export async function obtenerProductoPorId(id: string): Promise<ProductoConDerivados | null> {
  const producto = await prisma.producto.findUnique({
    where: { id },
    include: { historialPrecios: { orderBy: { fecha: "asc" } } },
  });
  return producto ? derivarCamposPrecio(producto) : null;
}

export async function contarProductosPorCategoria(): Promise<Record<string, number>> {
  const grupos = await prisma.producto.groupBy({
    by: ["categoria"],
    _count: { _all: true },
  });
  return Object.fromEntries(grupos.map((g) => [g.categoria, g._count._all]));
}

export type ProductoResumen = { titulo: string; urlAfiliado: string; precio: number };

// Traduce los slugs camelCase de tipo de componente (TipoComponente en
// src/lib/perfilesDeUso.ts, ComponenteUpgrade en src/lib/diagnosticoUpgrade.ts
// — mismo vocabulario, un subconjunto cada uno) al valor kebab-case que se
// guarda en Producto.subcategoria. Vive acá y no en esos archivos porque es
// un detalle de cómo se consulta la base, no del dominio de perfiles/
// diagnóstico — así ninguno de los dos necesita saber que existe.
const SUBCATEGORIA_POR_TIPO_COMPONENTE: Record<string, string> = {
  procesador: "procesador",
  placaDeVideo: "placa-de-video",
  ram: "ram",
  almacenamiento: "almacenamiento",
  motherboard: "motherboard",
  fuente: "fuente",
};

const TIPO_COMPONENTE_POR_SUBCATEGORIA = Object.fromEntries(
  Object.entries(SUBCATEGORIA_POR_TIPO_COMPONENTE).map(([tipo, subcategoria]) => [subcategoria, tipo])
);

// Única categoría donde subcategoria tiene un vocabulario cerrado hoy — ver
// el comentario de Producto.subcategoria en prisma/schema.prisma. Usado
// para validar el campo en los endpoints de carga (POST /api/productos,
// POST /api/admin/productos).
export const CATEGORIA_CON_SUBCATEGORIA = "pc-y-componentes";
export const SUBCATEGORIAS_PC_VALIDAS = Object.values(SUBCATEGORIA_POR_TIPO_COMPONENTE);

/**
 * subcategoria es válida si no viene (nadie está obligado a completarla) o
 * si viene junto con categoria="pc-y-componentes" y es uno de los slugs
 * conocidos. Cualquier otra combinación (subcategoria en otra categoría, o
 * un slug desconocido) es un error de carga, no un valor a aceptar en
 * silencio.
 */
export function esSubcategoriaValida(categoria: string, subcategoria: unknown): boolean {
  if (subcategoria == null) return true;
  return (
    typeof subcategoria === "string" &&
    categoria === CATEGORIA_CON_SUBCATEGORIA &&
    SUBCATEGORIAS_PC_VALIDAS.includes(subcategoria)
  );
}

// Para "Armá tu PC" / "Actualizá tu PC": un producto real por tipo de
// componente (el más reciente cargado dentro de pc-y-componentes), para
// reemplazar los placeholders pendientes. Si un tipo de componente no tiene
// ningún producto cargado, simplemente no aparece en el resultado — quien
// llama debe manejar ese caso como "sin recomendación disponible", no
// inventar uno.
export async function obtenerProductoRecomendadoPorCategoria(
  tiposComponente: string[]
): Promise<Record<string, ProductoResumen>> {
  const subcategorias = tiposComponente
    .map((tipo) => SUBCATEGORIA_POR_TIPO_COMPONENTE[tipo])
    .filter((valor): valor is string => valor != null);

  const productos = await prisma.producto.findMany({
    where: { categoria: "pc-y-componentes", subcategoria: { in: subcategorias } },
    orderBy: { creadoEn: "desc" },
    select: { subcategoria: true, titulo: true, urlAfiliado: true, precio: true },
  });

  const resultado: Record<string, ProductoResumen> = {};
  for (const producto of productos) {
    const tipo = producto.subcategoria != null ? TIPO_COMPONENTE_POR_SUBCATEGORIA[producto.subcategoria] : undefined;
    if (!tipo || resultado[tipo]) continue;
    resultado[tipo] = {
      titulo: producto.titulo,
      urlAfiliado: producto.urlAfiliado,
      precio: producto.precio,
    };
  }
  return resultado;
}
