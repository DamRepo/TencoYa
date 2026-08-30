import type { Metadata } from "next";
import Encabezado from "@/components/layout/Encabezado";
import PiePagina from "@/components/layout/PiePagina";
import ArmadoPorPerfil from "@/components/perfiles/ArmadoPorPerfil";
import { ETIQUETAS_COMPONENTE } from "@/lib/perfilesDeUso";
import { obtenerProductoRecomendadoPorCategoria } from "@/lib/productos";

export const metadata: Metadata = {
  title: "Armá tu PC según tu uso | TecnoYa",
  description:
    "Elegí para qué vas a usar la PC y te mostramos el build recomendado por presupuesto: gamer, editor de video, arquitecto, programador, streamer o uso liviano.",
};

export default async function PaginaArmadoPorPerfil() {
  const productosPorComponente = await obtenerProductoRecomendadoPorCategoria(
    Object.keys(ETIQUETAS_COMPONENTE)
  );

  return (
    <>
      <Encabezado />

      <main className="flex-1">
        {/* ── Título ── */}
        <section className="bg-[#F7F9FC] py-12 px-4">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold text-[#1E3A5F] mb-2">
              ¿Para qué vas a usar tu PC?
            </h1>
            <p className="text-[#6B7280] max-w-2xl">
              Olvidate de comparar specs sueltas: elegí tu perfil de uso y te mostramos el armado
              recomendado para cada presupuesto, con la explicación técnica de por qué.
            </p>
          </div>
        </section>

        {/* ── Selector + build ── */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <ArmadoPorPerfil productosPorComponente={productosPorComponente} />
          </div>
        </section>
      </main>

      <PiePagina />
    </>
  );
}
