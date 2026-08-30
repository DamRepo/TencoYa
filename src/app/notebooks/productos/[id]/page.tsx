import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Encabezado from "@/components/layout/Encabezado";
import PiePagina from "@/components/layout/PiePagina";
import DetalleProducto from "@/components/producto/DetalleProducto";
import { obtenerProductoPorId } from "@/lib/productos";

// Misma ficha que /producto/[id] (ver DetalleProducto), scopeada por
// categoría para la URL canónica — Fase C de la expansión de taxonomía.
const CATEGORIA = "notebooks";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const producto = await obtenerProductoPorId(id);
  if (!producto || producto.categoria !== CATEGORIA) return {};

  return { title: `${producto.titulo} | TecnoYa` };
}

export default async function PaginaProductoNotebook({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const producto = await obtenerProductoPorId(id);

  if (!producto || producto.categoria !== CATEGORIA) {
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
