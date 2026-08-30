import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { obtenerEntradaContenido } from "@/lib/contenido";
import PlantillaGuia from "@/components/contenido/PlantillaGuia";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entrada = obtenerEntradaContenido("notebooks", "comparativa", slug);
  if (!entrada) return {};

  return { title: `${entrada.titulo} | TecnoYa`, description: entrada.resumen };
}

export default async function PaginaComparativaNotebook({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entrada = obtenerEntradaContenido("notebooks", "comparativa", slug);
  if (!entrada) notFound();

  return <PlantillaGuia entrada={entrada} etiquetaTipo="Comparativa" />;
}
