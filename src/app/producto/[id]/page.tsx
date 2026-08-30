import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Encabezado from "@/components/layout/Encabezado";
import PiePagina from "@/components/layout/PiePagina";
import DetalleProducto from "@/components/producto/DetalleProducto";
import { obtenerProductoPorId } from "@/lib/productos";
import { CATEGORIAS_CON_PAGINA_PRODUCTO } from "@/lib/categorias";

type CategoriaConPaginaProducto = (typeof CATEGORIAS_CON_PAGINA_PRODUCTO)[number];

function tieneRutaScopeada(categoria: string): categoria is CategoriaConPaginaProducto {
  return (CATEGORIAS_CON_PAGINA_PRODUCTO as readonly string[]).includes(categoria);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const producto = await obtenerProductoPorId(id);
  if (!producto) return {};

  return {
    title: `${producto.titulo} | TecnoYa`,
    // Si existe una ficha más específica scopeada por categoría
    // (/notebooks/productos/[id], /celulares/productos/[id]), esa es la
    // canónica — evita contenido duplicado a ojos de los buscadores
    // (sección 22 de CLAUDE.md). Para el resto de las categorías, que
    // todavía no tienen esa ruta, no se fuerza ningún canonical.
    alternates: tieneRutaScopeada(producto.categoria)
      ? { canonical: `/${producto.categoria}/productos/${producto.id}` }
      : undefined,
  };
}

export default async function PaginaProducto({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const producto = await obtenerProductoPorId(id);

  if (!producto) {
    notFound();
  }

  return (
    <>
      <Encabezado />
      <DetalleProducto producto={producto} />
      <PiePagina />
    </>
  );
}
