import type { Metadata } from "next";
import { obtenerEntradasContenido } from "@/lib/contenido";
import IndiceContenido from "@/components/contenido/IndiceContenido";

export const metadata: Metadata = {
  title: "Conectividad en Entre Ríos | TecnoYa",
  description: "Contenido de conectividad puntual para Entre Ríos.",
};

export default function PaginaHiperlocalEntreRiosIndice() {
  const entradas = obtenerEntradasContenido("conectividad", "hiperlocal");

  return (
    <IndiceContenido
      titulo="Conectividad en Entre Ríos"
      descripcion="Contenido de conectividad puntual para Entre Ríos."
      entradas={entradas}
      construirHref={(slug) => `/conectividad/entre-rios/${slug}`}
    />
  );
}
