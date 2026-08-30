import type { Metadata } from "next";
import { obtenerEntradasContenido } from "@/lib/contenido";
import IndiceContenido from "@/components/contenido/IndiceContenido";

export const metadata: Metadata = {
  title: "Guías de conectividad | TecnoYa",
  description: "Guías de wifi, routers y conectividad para tu casa.",
};

export default function PaginaGuiasConectividad() {
  const guias = obtenerEntradasContenido("conectividad", "guia");

  return (
    <IndiceContenido
      titulo="Guías de conectividad"
      descripcion="Guías de wifi, routers y conectividad para tu casa."
      entradas={guias}
      construirHref={(slug) => `/conectividad/guias/${slug}`}
    />
  );
}
