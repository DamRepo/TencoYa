import type { Metadata } from "next";
import Encabezado from "@/components/layout/Encabezado";
import PiePagina from "@/components/layout/PiePagina";
import ElegiTuCelular from "@/components/celulares/ElegiTuCelular";

export const metadata: Metadata = {
  title: "Elegí tu celular | TecnoYa",
  description:
    "Elegí tu perfil de uso y tu presupuesto y te mostramos qué buscar: uso básico, gama media, cámara, gaming móvil o adultos mayores.",
};

export default function PaginaElegiTuCelular() {
  return (
    <>
      <Encabezado />

      <main className="flex-1">
        <section className="fondo-tecnologico py-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-texto mb-3">
              ¿Qué celular te conviene?
            </h1>
            <p className="text-texto-secundario max-w-2xl mx-auto">
              Elegí tu perfil de uso y tu presupuesto: te decimos qué características buscar y por
              qué, antes de que compares un solo modelo.
            </p>
          </div>
        </section>

        <section className="py-16 px-4">
          <div className="max-w-5xl mx-auto">
            <ElegiTuCelular />
          </div>
        </section>
      </main>

      <PiePagina />
    </>
  );
}
