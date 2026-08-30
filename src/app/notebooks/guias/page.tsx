import type { Metadata } from "next";
import { obtenerEntradasContenido } from "@/lib/contenido";
import IndiceContenido from "@/components/contenido/IndiceContenido";

export const metadata: Metadata = {
  title: "Guías de notebooks | TecnoYa",
  description: "Guías para elegir notebook según para qué la vas a usar.",
};

export default function PaginaGuiasNotebooks() {
  const guias = obtenerEntradasContenido("notebooks", "guia");

  return (
    <IndiceContenido
      titulo="Guías de notebooks"
      descripcion="Guías para elegir notebook según para qué la vas a usar."
      entradas={guias}
      construirHref={(slug) => `/notebooks/guias/${slug}`}
    />
  );
}
