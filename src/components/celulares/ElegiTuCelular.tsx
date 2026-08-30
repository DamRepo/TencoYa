"use client";

import { useState } from "react";
import { PERFILES_CELULAR, obtenerPerfilCelular } from "@/lib/perfilesCelular";
import SelectorPerfilesCelular from "./SelectorPerfilesCelular";
import RecomendacionCelular from "./RecomendacionCelular";

export default function ElegiTuCelular() {
  const [perfilId, setPerfilId] = useState<string | null>(null);
  const [franjaId, setFranjaId] = useState<string | null>(null);

  const perfil = perfilId != null ? obtenerPerfilCelular(perfilId) : undefined;

  function seleccionarPerfil(id: string) {
    setPerfilId(id);
    setFranjaId(null);
  }

  return (
    <div className="flex flex-col gap-10">
      <SelectorPerfilesCelular
        perfiles={PERFILES_CELULAR}
        perfilSeleccionadoId={perfilId}
        onSeleccionar={seleccionarPerfil}
      />

      {perfil && (
        <div className="flex flex-col gap-6">
          <h2 className="text-2xl font-bold text-texto">{perfil.nombre}</h2>
          <RecomendacionCelular
            franjas={perfil.franjas}
            franjaSeleccionadaId={franjaId}
            onSeleccionarFranja={setFranjaId}
          />
        </div>
      )}
    </div>
  );
}
