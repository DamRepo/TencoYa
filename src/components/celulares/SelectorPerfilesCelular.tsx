"use client";

import { Camera, Gamepad2, Gauge, Smartphone, Users } from "lucide-react";
import type { PerfilCelular } from "@/lib/perfilesCelular";

// Íconos SVG (lucide-react), no emoji — restricción no negociable de esta
// tarea para cualquier componente nuevo del alcance.
const ICONOS_PERFIL: Record<string, typeof Smartphone> = {
  "uso-basico": Smartphone,
  "gama-media": Gauge,
  camara: Camera,
  "gaming-movil": Gamepad2,
  "adultos-mayores": Users,
};

interface SelectorPerfilesCelularProps {
  perfiles: PerfilCelular[];
  perfilSeleccionadoId: string | null;
  onSeleccionar: (id: string) => void;
}

export default function SelectorPerfilesCelular({
  perfiles,
  perfilSeleccionadoId,
  onSeleccionar,
}: SelectorPerfilesCelularProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {perfiles.map((perfil) => {
        const Icono = ICONOS_PERFIL[perfil.id] ?? Smartphone;
        const estaActivo = perfil.id === perfilSeleccionadoId;

        return (
          <button
            key={perfil.id}
            type="button"
            onClick={() => onSeleccionar(perfil.id)}
            className={
              estaActivo
                ? "text-left flex flex-col gap-3 p-5 rounded-2xl border bg-card-elevada border-acento"
                : "text-left flex flex-col gap-3 p-5 rounded-2xl border bg-card border-borde hover-glow-acento transition-colors"
            }
          >
            <Icono
              className={estaActivo ? "size-7 text-acento" : "size-7 text-texto-secundario"}
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <h3 className="text-base font-semibold text-texto">{perfil.nombre}</h3>
            <p className="text-sm text-texto-secundario">{perfil.descripcionCorta}</p>
          </button>
        );
      })}
    </div>
  );
}
