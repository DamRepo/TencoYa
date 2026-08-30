import type { Metadata } from "next";
import { obtenerEntradasContenido } from "@/lib/contenido";
import IndiceContenido from "@/components/contenido/IndiceContenido";

export const metadata: Metadata = {
  title: "Comparativas de notebooks | TecnoYa",
  description: "Comparamos notebooks y componentes lado a lado para ayudarte a elegir.",
};

export default function PaginaComparativasNotebooks() {
  const comparativas = obtenerEntradasContenido("notebooks", "comparativa");

  return (
    <IndiceContenido
      titulo="Comparativas de notebooks"
      descripcion="Comparamos notebooks y componentes lado a lado para ayudarte a elegir."
      entradas={comparativas}
      construirHref={(slug) => `/notebooks/comparativas/${slug}`}
    />
  );
}
