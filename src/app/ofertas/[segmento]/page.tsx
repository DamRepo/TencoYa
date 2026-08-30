import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Encabezado from "@/components/layout/Encabezado";
import PiePagina from "@/components/layout/PiePagina";
import TarjetaProducto from "@/components/ui/TarjetaProducto";
import { obtenerProductos } from "@/lib/productos";

// "ofertas" no es un valor de categoria (decisión de Fase A de esta tarea):
// ningún producto "es" una oferta de forma permanente, lo es o no según su
// historial de precio — por eso esto reusa obtenerProductos + estaEnOferta
// en vez de sumar un valor nuevo al vocabulario de categoria.
//
// "auriculares" tampoco es una categoria propia — audio cubre auriculares,
// vincha y parlantes juntos (ver src/lib/categorias.ts) — así que ese
// segmento filtra categoria=audio y además el título del producto. Es una
// aproximación por palabra clave, no un dato estructurado: puede quedar
// impreciso hasta que haya suficientes productos de audio cargados con
// "auricular" en el título.
type SegmentoOferta = {
  categoria: string;
  etiqueta: string;
  filtroTitulo?: RegExp;
};

const SEGMENTOS_OFERTA: Record<string, SegmentoOferta> = {
  notebooks: { categoria: "notebooks", etiqueta: "Notebooks" },
  celulares: { categoria: "celulares", etiqueta: "Celulares" },
  auriculares: {
    categoria: "audio",
    etiqueta: "Auriculares",
    filtroTitulo: /auricular|audífono|audifono|headphone/i,
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ segmento: string }>;
}): Promise<Metadata> {
  const { segmento } = await params;
  const config = SEGMENTOS_OFERTA[segmento];
  if (!config) return {};

  return {
    title: `Ofertas en ${config.etiqueta} | TecnoYa`,
    description: `Productos de ${config.etiqueta.toLowerCase()} cuyo precio bajó respecto a su historial reciente.`,
  };
}

export default async function PaginaOfertasSegmento({
  params,
}: {
  params: Promise<{ segmento: string }>;
}) {
  const { segmento } = await params;
  const config = SEGMENTOS_OFERTA[segmento];
  if (!config) notFound();

  const productos = await obtenerProductos(config.categoria);
  const enOferta = productos.filter(
    (producto) =>
      producto.estaEnOferta && (!config.filtroTitulo || config.filtroTitulo.test(producto.titulo))
  );

  return (
    <>
      <Encabezado />

      <main className="flex-1 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl font-bold text-texto mb-2">Ofertas en {config.etiqueta}</h1>
          <p className="text-texto-secundario mb-8">
            Productos de {config.etiqueta.toLowerCase()} cuyo precio bajó respecto a su historial
            reciente.
          </p>

          {enOferta.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {enOferta.map((producto) => (
                <TarjetaProducto key={producto.id} {...producto} />
              ))}
            </div>
          ) : (
            <p className="text-texto-secundario">
              No hay ofertas en {config.etiqueta.toLowerCase()} en este momento.
            </p>
          )}
        </div>
      </main>

      <PiePagina />
    </>
  );
}
