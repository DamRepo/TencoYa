"use client";

import { useState } from "react";
import TarjetaProducto from "@/components/ui/TarjetaProducto";
import type { ProductoConDerivados } from "@/lib/productos";

const TABS_FILTRO = [
  { clave: "todos", etiqueta: "Todos" },
  { clave: "ofertas", etiqueta: "Ofertas" },
  { clave: "score", etiqueta: "Mejor puntaje" },
  { clave: "precio", etiqueta: "Precio: menor a mayor" },
] as const;

type ClaveFiltro = (typeof TABS_FILTRO)[number]["clave"];

function filtrarYOrdenar(
  productos: ProductoConDerivados[],
  filtro: ClaveFiltro
): ProductoConDerivados[] {
  const copia = [...productos];
  switch (filtro) {
    case "ofertas":
      return copia.filter((producto) => producto.estaEnOferta);
    case "score":
      // Productos con score real primero (mayor a menor); los que todavía
      // no tienen score calculado (ver Producto.score) quedan al final,
      // ordenados entre sí por más nuevo — el mismo criterio que se usaba
      // acá antes de que existiera el score.
      return copia.sort((a, b) => {
        if (a.score != null && b.score != null) return b.score - a.score;
        if (a.score != null) return -1;
        if (b.score != null) return 1;
        return b.creadoEn.getTime() - a.creadoEn.getTime();
      });
    case "precio":
      return copia.sort((a, b) => a.precio - b.precio);
    default:
      return copia;
  }
}

export default function ListaProductosCategoria({
  productos,
}: {
  productos: ProductoConDerivados[];
}) {
  const [filtro, setFiltro] = useState<ClaveFiltro>("todos");
  const productosFiltrados = filtrarYOrdenar(productos, filtro);

  if (productos.length === 0) {
    return <p className="text-texto-secundario">Todavía no hay productos en esta categoría.</p>;
  }

  return (
    <>
      <div className="flex items-center gap-2 mb-8 flex-wrap">
        {TABS_FILTRO.map((tab) => {
          const estaActivo = filtro === tab.clave;
          return (
            <button
              key={tab.clave}
              onClick={() => setFiltro(tab.clave)}
              className={
                estaActivo
                  ? "text-sm font-semibold px-4 py-2 rounded-full border transition-colors bg-azul border-azul text-white"
                  : "text-sm font-semibold px-4 py-2 rounded-full border transition-colors bg-card border-borde text-texto hover:border-azul/60"
              }
            >
              {tab.etiqueta}
            </button>
          );
        })}
      </div>

      {productosFiltrados.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {productosFiltrados.map((producto) => (
            <TarjetaProducto key={producto.id} {...producto} />
          ))}
        </div>
      ) : (
        <p className="text-texto-secundario">No hay productos que coincidan con este filtro.</p>
      )}
    </>
  );
}
