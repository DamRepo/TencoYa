"use client";

import { useState } from "react";
import type {
  EntradaDiagnostico,
  ResultadoDiagnostico,
  TipoAlmacenamiento,
} from "@/lib/diagnosticoUpgrade";
import { diagnosticar, ETIQUETAS_ALMACENAMIENTO } from "@/lib/diagnosticoUpgrade";
import { PERFILES_DE_USO } from "@/lib/perfilesDeUso";
import type { ProductoResumen } from "@/lib/productos";
import ResultadoUpgrade from "./ResultadoUpgrade";

const OPCIONES_RAM = [4, 8, 12, 16, 24, 32, 64] as const;
const OPCIONES_CAPACIDAD = [
  { valor: 128, etiqueta: "128GB o menos" },
  { valor: 256, etiqueta: "256GB" },
  { valor: 500, etiqueta: "480-512GB" },
  { valor: 1000, etiqueta: "1TB" },
  { valor: 2000, etiqueta: "2TB o más" },
] as const;

const CLASES_CAMPO =
  "w-full bg-white border border-[#E5E7EB] rounded-lg px-4 py-2.5 text-sm text-[#1E3A5F] outline-none focus:border-[#1A56DB] transition-colors placeholder:text-[#6B7280]";
const CLASES_ETIQUETA = "block text-sm font-medium text-[#6B7280] mb-2";

interface FormularioDiagnosticoProps {
  productosPorComponente: Record<string, ProductoResumen>;
}

export default function FormularioDiagnostico({
  productosPorComponente,
}: FormularioDiagnosticoProps) {
  const [cpu, setCpu] = useState("");
  const [gpu, setGpu] = useState("");
  const [ramGb, setRamGb] = useState(8);
  const [tipoAlmacenamiento, setTipoAlmacenamiento] = useState<TipoAlmacenamiento>("hdd");
  const [capacidadGb, setCapacidadGb] = useState(500);
  const [perfilId, setPerfilId] = useState("");
  const [resultado, setResultado] = useState<ResultadoDiagnostico | null>(null);

  function manejarEnvio(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();

    const entrada: EntradaDiagnostico = {
      cpu: cpu.trim(),
      gpu: gpu.trim(),
      ramGb,
      tipoAlmacenamiento,
      capacidadAlmacenamientoGb: capacidadGb,
      perfilId: perfilId === "" ? undefined : perfilId,
    };

    const resultado = diagnosticar(entrada);
    setResultado({
      ...resultado,
      sugerencias: resultado.sugerencias.map((sugerencia) => {
        const productoReal = productosPorComponente[sugerencia.componente];
        return productoReal
          ? {
              ...sugerencia,
              productoSugerido: productoReal.titulo,
              urlAfiliado: productoReal.urlAfiliado,
            }
          : sugerencia;
      }),
    });

    // Registro anónimo para uso interno (qué componentes pide más la gente).
    // No bloquea el resultado: si falla, el diagnóstico igual se muestra.
    void fetch("/api/diagnosticos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(entrada),
    }).catch(() => {});
  }

  return (
    <div className="flex flex-col gap-8">
      <form
        onSubmit={manejarEnvio}
        className="bg-[#F7F9FC] border border-[#E5E7EB] rounded-xl p-6 grid grid-cols-1 sm:grid-cols-2 gap-5"
      >
        <div>
          <label htmlFor="campo-cpu" className={CLASES_ETIQUETA}>
            Procesador (CPU)
          </label>
          <input
            id="campo-cpu"
            type="text"
            required
            value={cpu}
            onChange={(evento) => setCpu(evento.target.value)}
            placeholder="Ej: Intel Core i5-10400 / Ryzen 5 3600"
            className={CLASES_CAMPO}
          />
        </div>

        <div>
          <label htmlFor="campo-gpu" className={CLASES_ETIQUETA}>
            Placa de video (GPU)
          </label>
          <input
            id="campo-gpu"
            type="text"
            value={gpu}
            onChange={(evento) => setGpu(evento.target.value)}
            placeholder="Ej: GTX 1650 — dejalo vacío si no tenés"
            className={CLASES_CAMPO}
          />
        </div>

        <div>
          <label htmlFor="campo-ram" className={CLASES_ETIQUETA}>
            Memoria RAM
          </label>
          <select
            id="campo-ram"
            value={ramGb}
            onChange={(evento) => setRamGb(Number(evento.target.value))}
            className={CLASES_CAMPO}
          >
            {OPCIONES_RAM.map((gb) => (
              <option key={gb} value={gb}>
                {gb === 64 ? "64GB o más" : `${gb}GB`}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="campo-tipo-disco" className={CLASES_ETIQUETA}>
            Tipo de almacenamiento
          </label>
          <select
            id="campo-tipo-disco"
            value={tipoAlmacenamiento}
            onChange={(evento) => setTipoAlmacenamiento(evento.target.value as TipoAlmacenamiento)}
            className={CLASES_CAMPO}
          >
            {Object.entries(ETIQUETAS_ALMACENAMIENTO).map(([valor, etiqueta]) => (
              <option key={valor} value={valor}>
                {etiqueta}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="campo-capacidad" className={CLASES_ETIQUETA}>
            Capacidad del disco principal
          </label>
          <select
            id="campo-capacidad"
            value={capacidadGb}
            onChange={(evento) => setCapacidadGb(Number(evento.target.value))}
            className={CLASES_CAMPO}
          >
            {OPCIONES_CAPACIDAD.map((opcion) => (
              <option key={opcion.valor} value={opcion.valor}>
                {opcion.etiqueta}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="campo-perfil" className={CLASES_ETIQUETA}>
            ¿Para qué la usás? (opcional)
          </label>
          <select
            id="campo-perfil"
            value={perfilId}
            onChange={(evento) => setPerfilId(evento.target.value)}
            className={CLASES_CAMPO}
          >
            <option value="">Prefiero no decir</option>
            {PERFILES_DE_USO.map((perfil) => (
              <option key={perfil.id} value={perfil.id}>
                {perfil.nombre}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <button
            type="submit"
            className="w-full sm:w-auto bg-[#1A56DB] text-white text-sm font-semibold px-8 py-3 rounded-lg hover:bg-[#1E3A5F] transition-colors"
          >
            Diagnosticar mi PC
          </button>
        </div>
      </form>

      {resultado && <ResultadoUpgrade resultado={resultado} />}
    </div>
  );
}
