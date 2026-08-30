import Link from "next/link";
import Encabezado from "@/components/layout/Encabezado";
import PiePagina from "@/components/layout/PiePagina";
import type { EntradaContenido } from "@/lib/contenido";

// Listado indexable de guías/comparativas/hiperlocal por categoría —
// sección 22 de CLAUDE.md (ItemList, enlaces internos). Sin esto las
// páginas de PlantillaGuia solo son alcanzables por URL directa.
interface IndiceContenidoProps {
  titulo: string;
  descripcion: string;
  entradas: EntradaContenido[];
  construirHref: (slug: string) => string;
}

export default function IndiceContenido({
  titulo,
  descripcion,
  entradas,
  construirHref,
}: IndiceContenidoProps) {
  return (
    <>
      <Encabezado />

      <main className="flex-1 w-full max-w-3xl mx-auto px-4 py-12 flex flex-col gap-6">
        <div>
          <h1 className="text-2xl font-bold text-texto mb-2">{titulo}</h1>
          <p className="text-texto-secundario">{descripcion}</p>
        </div>

        {entradas.length > 0 ? (
          <div className="flex flex-col gap-3">
            {entradas.map((entrada) => (
              <Link
                key={entrada.slug}
                href={construirHref(entrada.slug)}
                className="bg-card border border-borde rounded-xl p-4 hover-glow-acento transition-colors"
              >
                <h2 className="font-semibold text-texto">{entrada.titulo}</h2>
                <p className="text-sm text-texto-secundario mt-1">{entrada.resumen}</p>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-texto-secundario">Todavía no hay contenido publicado acá.</p>
        )}
      </main>

      <PiePagina />
    </>
  );
}
