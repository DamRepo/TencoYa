"use client";

import { Check } from "lucide-react";
import type { FranjaPresupuesto } from "@/lib/perfilesCelular";
import { URL_AFILIADO_PENDIENTE } from "@/lib/perfilesDeUso";

interface RecomendacionCelularProps {
  franjas: FranjaPresupuesto[];
  franjaSeleccionadaId: string | null;
  onSeleccionarFranja: (id: string) => void;
}

export default function RecomendacionCelular({
  franjas,
  franjaSeleccionadaId,
  onSeleccionarFranja,
}: RecomendacionCelularProps) {
  const franja = franjas.find((f) => f.id === franjaSeleccionadaId) ?? franjas[0];
  const ofertaDisponible = franja.urlAfiliado !== URL_AFILIADO_PENDIENTE;

  return (
    <div className="flex flex-col gap-6">
      {/* ── Selector de franja de presupuesto ── */}
      <div className="flex items-center gap-2 flex-wrap">
        {franjas.map((f) => {
          const estaActiva = f.id === franja.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => onSeleccionarFranja(f.id)}
              className={
                estaActiva
                  ? "text-sm font-semibold px-4 py-2 rounded-lg border bg-acento border-acento text-fondo"
                  : "text-sm font-semibold px-4 py-2 rounded-lg border bg-card border-borde text-texto hover:border-acento/60 transition-colors"
              }
            >
              {f.nombre}
              <span className="font-mono font-normal opacity-80"> · {f.rango}</span>
            </button>
          );
        })}
      </div>

      {/* ── Veredicto ── */}
      <div className="inline-flex w-fit items-center gap-2 text-sm font-bold px-4 py-2 rounded-full bg-exito/10 text-exito">
        <Check className="size-4" strokeWidth={2.5} aria-hidden="true" />
        {franja.veredicto}
      </div>

      {/* ── Recomendación ── */}
      <div className="bg-card border border-borde rounded-2xl p-5 flex flex-col gap-3">
        <span className="text-xs font-semibold uppercase tracking-wide text-texto-secundario">
          Qué buscamos en esta franja
        </span>
        <p className="text-sm text-texto leading-relaxed">{franja.criterioRecomendado}</p>

        <div className="border-t border-borde pt-3 flex items-center justify-between gap-3 flex-wrap">
          <span className="text-sm font-semibold text-texto">{franja.producto}</span>
          {ofertaDisponible ? (
            <a
              href={franja.urlAfiliado}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="bg-acento text-fondo text-sm font-semibold px-5 py-2 rounded-lg hover:opacity-90 transition-opacity"
            >
              Ver la mejor oferta
            </a>
          ) : (
            <span className="bg-fondo-secundario text-texto-secundario text-sm font-semibold px-5 py-2 rounded-lg border border-borde">
              Oferta próximamente
            </span>
          )}
        </div>
      </div>

      {/* ── Justificación ── */}
      <div className="bg-card-elevada border border-borde rounded-2xl p-5">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-acento mb-2">
          ¿Por qué este criterio?
        </h3>
        <p className="text-sm text-texto leading-relaxed">{franja.justificacion}</p>
      </div>
    </div>
  );
}
