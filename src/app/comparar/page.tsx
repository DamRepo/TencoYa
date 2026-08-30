import type { Metadata } from "next";
import Link from "next/link";
import { Scale } from "lucide-react";
import Encabezado from "@/components/layout/Encabezado";
import PiePagina from "@/components/layout/PiePagina";

export const metadata: Metadata = {
  title: "Comparador | TecnoYa",
  description: "Comparación de productos lado a lado — próximamente en TecnoYa.",
};

// El comparador (sección 13 de CLAUDE.md) es una feature de negocio fuera
// del scope de este prompt (solo visual/UX). Esta página existe únicamente
// para que la card "Comparar productos" de la home tenga un destino real
// en vez de un link roto.
export default function PaginaComparar() {
  return (
    <>
      <Encabezado />
      <main className="flex-1 flex items-center justify-center px-4 py-24">
        <div className="max-w-md text-center flex flex-col items-center gap-4">
          <Scale className="size-12 text-acento" strokeWidth={1.5} aria-hidden="true" />
          <h1 className="text-2xl font-bold text-texto">El comparador está en camino</h1>
          <p className="text-texto-secundario">
            Todavía no podés comparar productos lado a lado en TecnoYa, pero ya está en la hoja
            de ruta. Mientras tanto, podés ver el análisis de cada producto por separado.
          </p>
          <Link
            href="/"
            className="mt-2 text-sm font-semibold text-cian hover:text-azul transition-colors"
          >
            ← Volver al inicio
          </Link>
        </div>
      </main>
      <PiePagina />
    </>
  );
}
