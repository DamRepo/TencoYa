import Encabezado from "@/components/layout/Encabezado";
import PiePagina from "@/components/layout/PiePagina";
import type { EntradaContenido } from "@/lib/contenido";

// Template compartido por guías, comparativas y contenido hiperlocal
// (Fase C de la expansión de taxonomía). El contenido real de cada entrada
// es Fase E — acá el cuerpo es siempre el mismo aviso explícito de
// "pendiente", nunca texto genérico presentado como definitivo (mismo
// criterio que ya usa /novedades).
interface PlantillaGuiaProps {
  entrada: EntradaContenido;
  etiquetaTipo: string;
}

export default function PlantillaGuia({ entrada, etiquetaTipo }: PlantillaGuiaProps) {
  return (
    <>
      <Encabezado />

      <main className="flex-1 w-full max-w-3xl mx-auto px-4 py-12 flex flex-col gap-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wide text-acento">
            {etiquetaTipo}
          </span>
          <h1 className="text-2xl md:text-3xl font-bold text-texto mt-1 mb-3 leading-snug">
            {entrada.titulo}
          </h1>
          <p className="text-texto-secundario leading-relaxed">{entrada.resumen}</p>
        </div>

        <div className="bg-card border border-borde rounded-2xl p-5">
          <p className="text-sm text-texto-secundario leading-relaxed">
            {/* TODO: reemplazar con contenido real — analizamos productos reales cargados en
                esta categoría antes de publicar el análisis completo acá. */}
            Todavía no tenemos productos suficientes cargados para dar una recomendación real y
            verificada acá. Cuando los tengamos, esta página va a mostrar el análisis completo en
            vez de este aviso.
          </p>
        </div>
      </main>

      <PiePagina />
    </>
  );
}
