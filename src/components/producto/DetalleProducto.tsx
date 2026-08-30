import Image from "next/image";
import { Star } from "lucide-react";
import GraficoPrecio from "@/components/ui/GraficoPrecio";
import BadgeVeredictoPrecio from "@/components/ui/BadgeVeredictoPrecio";
import PorcentajeAnimado from "@/components/ui/PorcentajeAnimado";
import { obtenerCategoriaInfo } from "@/lib/categorias";
import { calcularComponentePrecio, calcularEstadoPrecio, obtenerConclusionValePena } from "@/lib/score";
import type { ProductoConDerivados } from "@/lib/productos";

// Estructura — sección 9 de CLAUDE.md. Quedan afuera a propósito:
// Características (Producto no tiene specs/attributes guardados — se omite
// en vez de rellenarla), Pros/Contras, "¿Para quién es?" (necesitarían
// criterios editoriales por producto que no tenemos, igual que Pros/Contras
// — no están en la lista explícita de esta tarea) y "Comparalo con" /
// Alternativas (dependen del comparador, fuera de scope). Tampoco hay
// "marca": el schema de Producto no tiene ese campo — se muestra solo
// categoría, sin inventar una marca.
//
// Extraído de /producto/[id] (Fase C de la expansión de taxonomía) para que
// las fichas de producto scopeadas por categoría (/notebooks/productos/[id],
// /celulares/productos/[id]) rendericen exactamente lo mismo sin duplicar
// esta lógica.

function formatearPrecio(precio: number): string {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(precio);
}

interface DetalleProductoProps {
  producto: ProductoConDerivados;
}

export default function DetalleProducto({ producto }: DetalleProductoProps) {
  const historialOrdenado = [...producto.historialPrecios].sort(
    (a, b) => a.fecha.getTime() - b.fecha.getTime()
  );
  const hayHistorialSuficiente = historialOrdenado.length >= 2;

  // Precio habitual y variación salen del mismo cálculo que ya usa el Score
  // y el estado de precio (min/max/promedio de HistorialPrecio) — no es una
  // fórmula nueva ni paralela.
  const componentePrecio = calcularComponentePrecio(producto.precio, producto.historialPrecios);
  const precioHabitual = "valor" in componentePrecio ? componentePrecio.promedioHistorico : null;
  const variacionVsHabitual =
    precioHabitual != null ? ((producto.precio - precioHabitual) / precioHabitual) * 100 : null;

  const estadoPrecio = calcularEstadoPrecio(producto.precio, producto.historialPrecios);
  const conclusionValePena = obtenerConclusionValePena(estadoPrecio?.estado ?? null);
  const categoriaInfo = obtenerCategoriaInfo(producto.categoria);

  return (
    <main className="flex-1 w-full max-w-4xl mx-auto px-4 py-10 flex flex-col gap-6">
      {/* ── Info del producto ── */}
      <div className="bg-card border border-borde rounded-2xl p-5 flex flex-col sm:flex-row gap-5">
        <div className="relative w-full sm:w-56 h-56 bg-fondo-secundario rounded-xl overflow-hidden flex-shrink-0">
          <Image
            src={producto.imagenPortada}
            alt={producto.titulo}
            fill
            sizes="(max-width: 640px) 100vw, 224px"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col justify-center gap-3">
          <span className="inline-flex w-fit items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-texto-secundario">
            {categoriaInfo && (
              <categoriaInfo.icono className="size-3.5" strokeWidth={2} aria-hidden="true" />
            )}
            {categoriaInfo ? categoriaInfo.nombre : producto.categoria}
          </span>

          <h1 className="text-xl font-bold text-texto leading-snug">{producto.titulo}</h1>

          {producto.score != null ? (
            <span className="inline-flex w-fit items-center gap-1.5 bg-acento/10 text-acento text-sm font-semibold px-3 py-1 rounded-full">
              <Star className="size-4" strokeWidth={2.5} aria-hidden="true" />
              <span className="font-mono bg-gradient-to-r from-acento to-violeta bg-clip-text text-transparent">
                {producto.score}
              </span>
              <span className="font-normal opacity-80">TecnoYa Score</span>
            </span>
          ) : (
            <span className="text-sm text-texto-secundario">Puntaje no disponible todavía</span>
          )}

          <div className="flex flex-col gap-0.5">
            {precioHabitual != null && (
              <span className="text-xs text-texto-secundario">
                Precio habitual: <span className="font-mono">{formatearPrecio(precioHabitual)}</span>
              </span>
            )}
            <span className="text-2xl font-bold text-texto font-mono">
              {formatearPrecio(producto.precio)}
            </span>
            {variacionVsHabitual != null && (
              <span
                className={`text-sm font-semibold ${
                  variacionVsHabitual < 0 ? "text-exito" : "text-error"
                }`}
              >
                {variacionVsHabitual < 0 ? "↓" : "↑"}{" "}
                <PorcentajeAnimado valorObjetivo={Math.abs(variacionVsHabitual)} decimales={1} /> vs
                precio habitual
              </span>
            )}
          </div>

          <BadgeVeredictoPrecio estado={estadoPrecio?.estado ?? null} />

          <a
            href={producto.urlAfiliado}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="w-fit bg-azul text-white text-sm font-semibold px-6 py-2.5 rounded-lg hover:bg-cian hover:text-fondo transition-colors"
          >
            Ver precio en Mercado Libre
          </a>
        </div>
      </div>

      {/* ── ¿Vale la pena? ── */}
      <div className="bg-card border border-borde rounded-2xl p-5">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-texto-secundario mb-2">
          ¿Vale la pena?
        </h2>
        <p className="text-texto leading-relaxed">{conclusionValePena}</p>
      </div>

      {/* ── Precio histórico ── */}
      <div>
        <h2 className="text-xs font-semibold uppercase tracking-wide text-texto-secundario mb-3">
          Precio histórico
        </h2>
        {hayHistorialSuficiente ? (
          <GraficoPrecio
            nombre={producto.titulo}
            datos={historialOrdenado.map((punto) => punto.precio)}
          />
        ) : (
          <div className="bg-card border border-borde rounded-2xl p-5">
            <p className="text-sm text-texto-secundario">
              Todavía no tenemos suficiente historial de precio de este producto para graficarlo.
            </p>
          </div>
        )}
      </div>

      <a
        href={producto.urlAfiliado}
        target="_blank"
        rel="noopener noreferrer sponsored"
        className="w-full text-center bg-azul text-white text-sm font-semibold px-6 py-3 rounded-lg hover:bg-cian hover:text-fondo transition-colors"
      >
        Ver precio en Mercado Libre
      </a>
    </main>
  );
}
