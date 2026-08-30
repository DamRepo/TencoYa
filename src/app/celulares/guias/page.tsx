import type { Metadata } from "next";
import { obtenerEntradasContenido } from "@/lib/contenido";
import IndiceContenido from "@/components/contenido/IndiceContenido";

export const metadata: Metadata = {
  title: "Guías de celulares | TecnoYa",
  description: "Guías para elegir celular según tu presupuesto y para qué lo vas a usar.",
};

export default function PaginaGuiasCelulares() {
  const guias = obtenerEntradasContenido("celulares", "guia");

  return (
    <IndiceContenido
      titulo="Guías de celulares"
      descripcion="Guías para elegir celular según tu presupuesto y para qué lo vas a usar."
      entradas={guias}
      construirHref={(slug) => `/celulares/guias/${slug}`}
    />
  );
}
