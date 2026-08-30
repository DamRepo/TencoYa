import type { Metadata } from "next";
import Encabezado from "@/components/layout/Encabezado";
import PiePagina from "@/components/layout/PiePagina";
import FormularioDiagnostico from "@/components/diagnostico/FormularioDiagnostico";
import { ETIQUETAS_UPGRADE } from "@/lib/diagnosticoUpgrade";
import { obtenerProductoRecomendadoPorCategoria } from "@/lib/productos";

export const metadata: Metadata = {
  title: "¿Pensás actualizar tu PC? | TecnoYa",
  description:
    "Contanos qué componentes tenés y te decimos exactamente qué actualizar primero: detectamos el cuello de botella y te mostramos la mejor oferta.",
};

export default async function PaginaActualizarPc() {
  const productosPorComponente = await obtenerProductoRecomendadoPorCategoria(
    Object.keys(ETIQUETAS_UPGRADE)
  );

  return (
    <>
      <Encabezado />

      <main className="flex-1">
        {/* ── Título ── */}
        <section className="bg-[#F7F9FC] py-12 px-4">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold text-[#1E3A5F] mb-2">
              ¿Pensás actualizar tu PC?
            </h1>
            <p className="text-[#6B7280] max-w-2xl">
              No hace falta cambiar todo: contanos qué tenés y te decimos cuál es el cuello de
              botella y qué 1 o 2 componentes conviene actualizar primero.
            </p>
          </div>
        </section>

        {/* ── Form + resultado ── */}
        <section className="py-16 px-4">
          <div className="max-w-3xl mx-auto">
            <FormularioDiagnostico productosPorComponente={productosPorComponente} />
          </div>
        </section>
      </main>

      <PiePagina />
    </>
  );
}
