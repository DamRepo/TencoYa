import { notFound } from "next/navigation";
import Link from "next/link";
import Encabezado from "@/components/layout/Encabezado";
import PiePagina from "@/components/layout/PiePagina";
import GraficoPrecio from "@/components/ui/GraficoPrecio";
import ListaProductosCategoria from "@/components/categoria/ListaProductosCategoria";
import { obtenerCategoriaInfo } from "@/lib/categorias";
import { obtenerProductos } from "@/lib/productos";

export default async function PaginaCategoria({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const categoria = obtenerCategoriaInfo(slug);

  if (!categoria) {
    notFound();
  }

  const productosCategoria = await obtenerProductos(slug);

  // Movimiento de precios: solo se puede graficar con historial real (al
  // menos 2 puntos). Nada escribe HistorialPrecio todavía, así que hoy esta
  // sección no va a mostrar nada hasta que se cargue historial de verdad.
  const graficosPrecios = productosCategoria
    .filter((producto) => producto.historialPrecios.length >= 2)
    .slice(0, 3)
    .map((producto) => ({
      nombre: producto.titulo,
      datos: [...producto.historialPrecios]
        .sort((a, b) => a.fecha.getTime() - b.fecha.getTime())
        .map((punto) => punto.precio),
    }));

  return (
    <>
      <Encabezado />

      <main className="flex-1">
        {/* ── Título de categoría ── */}
        <section className="bg-fondo-secundario py-12 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-3 mb-2">
              <categoria.icono className="size-9 text-acento" strokeWidth={1.75} aria-hidden="true" />
              <h1 className="text-3xl font-bold text-texto">{categoria.nombre}</h1>
            </div>
            <p className="text-texto-secundario max-w-2xl">{categoria.descripcion}</p>

            {/* Refuerzo discreto a "Elegí tu celular" — ahora tiene entrada
                propia en home + nav (Fase 2 del refinamiento visual), así
                que esto ya no necesita competir con esa jerarquía. Se deja
                como recordatorio liviano para quien llega directo acá por
                buscador. */}
            {slug === "celulares" && (
              <p className="mt-4 text-sm text-texto-secundario">
                ¿No sabés cuál elegir?{" "}
                <Link href="/elegi-tu-celular" className="text-acento font-semibold hover:underline">
                  Elegí tu celular según tu uso y presupuesto →
                </Link>
              </p>
            )}
          </div>
        </section>

        {/* ── Productos de la categoría ── */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <ListaProductosCategoria productos={productosCategoria} />
          </div>
        </section>

        {/* ── Movimiento de precios ── */}
        {graficosPrecios.length > 0 && (
          <section className="bg-fondo-secundario py-16 px-4">
            <div className="max-w-7xl mx-auto">
              <h2 className="text-2xl font-bold text-texto mb-8">Movimiento de precios</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {graficosPrecios.map((grafico, i) => (
                  <GraficoPrecio key={i} nombre={grafico.nombre} datos={grafico.datos} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <PiePagina />
    </>
  );
}
