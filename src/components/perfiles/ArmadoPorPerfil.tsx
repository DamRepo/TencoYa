"use client";

import { useState } from "react";
import { PERFILES_DE_USO, obtenerPerfil } from "@/lib/perfilesDeUso";
import type { ProductoResumen } from "@/lib/productos";
import SelectorPerfiles from "./SelectorPerfiles";
import VistaBuild from "./VistaBuild";

interface ArmadoPorPerfilProps {
  productosPorComponente: Record<string, ProductoResumen>;
}

export default function ArmadoPorPerfil({ productosPorComponente }: ArmadoPorPerfilProps) {
  const [perfilId, setPerfilId] = useState<string | null>(null);
  const [tierId, setTierId] = useState<string | null>(null);
  const [varianteId, setVarianteId] = useState<string | null>(null);

  const perfil = perfilId != null ? obtenerPerfil(perfilId) : undefined;
  const tier = perfil?.tiers.find((t) => t.id === tierId) ?? perfil?.tiers[0];
  const variante = perfil?.variantes?.find((v) => v.id === varianteId) ?? perfil?.variantes?.[0];

  function seleccionarPerfil(id: string) {
    setPerfilId(id);
    setTierId(null);
    setVarianteId(null);
  }

  return (
    <div className="flex flex-col gap-10">
      <SelectorPerfiles
        perfiles={PERFILES_DE_USO}
        perfilSeleccionadoId={perfilId}
        onSeleccionar={seleccionarPerfil}
      />

      {perfil && tier && (
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <perfil.icono className="size-8 text-[#1E3A5F]" strokeWidth={1.75} aria-hidden="true" />
            <h2 className="text-2xl font-bold text-[#1E3A5F]">{perfil.nombre}</h2>
          </div>

          {/* ── Variante de copy (ej: docente vs estudiante) ── */}
          {perfil.variantes && perfil.variantes.length > 0 && (
            <div className="flex items-center gap-2 flex-wrap">
              {perfil.variantes.map((v) => {
                const estaActiva = v.id === variante?.id;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setVarianteId(v.id)}
                    className={`text-sm font-medium px-4 py-1.5 rounded-full border transition-colors ${
                      estaActiva
                        ? "bg-[#1A56DB] text-white border-[#1A56DB]"
                        : "bg-white text-[#6B7280] border-[#E5E7EB] hover:border-[#1A56DB] hover:text-[#1A56DB]"
                    }`}
                  >
                    {v.etiqueta}
                  </button>
                );
              })}
            </div>
          )}

          {/* ── Selector de tier ── */}
          <div className="flex items-center gap-2 flex-wrap">
            {perfil.tiers.map((t) => {
              const estaActivo = t.id === tier.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTierId(t.id)}
                  className={`text-sm font-semibold px-4 py-2 rounded-lg border transition-colors ${
                    estaActivo
                      ? "bg-[#1E3A5F] text-white border-[#1E3A5F]"
                      : "bg-white text-[#1E3A5F] border-[#E5E7EB] hover:border-[#1E3A5F]"
                  }`}
                >
                  {t.nombre}
                </button>
              );
            })}
          </div>

          <VistaBuild tier={tier} variante={variante} productosPorComponente={productosPorComponente} />
        </div>
      )}
    </div>
  );
}
