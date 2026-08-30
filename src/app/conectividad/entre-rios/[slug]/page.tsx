import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { obtenerEntradaContenido } from "@/lib/contenido";
import PlantillaGuia from "@/components/contenido/PlantillaGuia";

// Contenido hiperlocal — sección 17/18 de CLAUDE.md, ruta separada de
// /guias/ a propósito (no mezclar contenido general con hiperlocal).
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entrada = obtenerEntradaContenido("conectividad", "hiperlocal", slug);
  if (!entrada) return {};

  return { title: `${entrada.titulo} | TecnoYa`, description: entrada.resumen };
}

export default async function PaginaHiperlocalEntreRios({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entrada = obtenerEntradaContenido("conectividad", "hiperlocal", slug);
  if (!entrada) notFound();

  return <PlantillaGuia entrada={entrada} etiquetaTipo="Entre Ríos" />;
}
