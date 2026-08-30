import type { Metadata } from "next";
import { obtenerEntradasContenido } from "@/lib/contenido";
import IndiceContenido from "@/components/contenido/IndiceContenido";

export const metadata: Metadata = {
  title: "Comparativas de celulares | TecnoYa",
  description: "Comparamos celulares lado a lado para ayudarte a elegir.",
};

export default function PaginaComparativasCelulares() {
  const comparativas = obtenerEntradasContenido("celulares", "comparativa");

  return (
    <IndiceContenido
      titulo="Comparativas de celulares"
      descripcion="Comparamos celulares lado a lado para ayudarte a elegir."
      entradas={comparativas}
      construirHref={(slug) => `/celulares/comparativas/${slug}`}
    />
  );
}
