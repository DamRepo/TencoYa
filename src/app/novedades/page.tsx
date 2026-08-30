import type { Metadata } from "next";
import Encabezado from "@/components/layout/Encabezado";
import PiePagina from "@/components/layout/PiePagina";
import TarjetaNovedad from "@/components/novedades/TarjetaNovedad";
import { obtenerNovedadesOrdenadas } from "@/lib/novedades";

export const metadata: Metadata = {
  title: "Novedades tecnológicas | TecnoYa",
  description:
    "Noticias cortas y lanzamientos de tecnología en Argentina: qué salió, qué bajó de precio y cuándo conviene comprar.",
};

export default function PaginaNovedades() {
  const novedades = obtenerNovedadesOrdenadas();

  return (
    <>
      <Encabezado />

      <main className="flex-1">
        {/* ── Título ── */}
        <section className="bg-[#F7F9FC] py-12 px-4">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold text-[#1E3A5F] mb-2">Novedades</h1>
            <p className="text-[#6B7280] max-w-2xl">
              Lo que está pasando en tecnología, contado en 30 segundos: lanzamientos, bajadas de
              precio y fechas que conviene tener en el radar.
            </p>
          </div>
        </section>

        {/* ── Listado cronológico ── */}
        <section className="py-16 px-4">
          <div className="max-w-3xl mx-auto flex flex-col gap-4">
            {novedades.map((novedad) => (
              <TarjetaNovedad key={novedad.id} novedad={novedad} />
            ))}
          </div>
        </section>
      </main>

      <PiePagina />
    </>
  );
}
