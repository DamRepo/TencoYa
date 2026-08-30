import type { PerfilDeUso } from "@/lib/perfilesDeUso";

interface SelectorPerfilesProps {
  perfiles: PerfilDeUso[];
  perfilSeleccionadoId: string | null;
  onSeleccionar: (perfilId: string) => void;
}

export default function SelectorPerfiles({
  perfiles,
  perfilSeleccionadoId,
  onSeleccionar,
}: SelectorPerfilesProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
      {perfiles.map((perfil) => {
        const estaSeleccionado = perfil.id === perfilSeleccionadoId;
        return (
          <button
            key={perfil.id}
            type="button"
            onClick={() => onSeleccionar(perfil.id)}
            aria-pressed={estaSeleccionado}
            className={`flex flex-col items-center gap-3 p-6 rounded-xl border text-center transition-colors group ${
              estaSeleccionado
                ? "border-[#1A56DB] bg-[#F0F5FF]"
                : "border-[#E5E7EB] bg-white hover:border-[#1A56DB] hover:bg-[#F0F5FF]"
            }`}
          >
            <perfil.icono
              className={`size-9 ${estaSeleccionado ? "text-[#1A56DB]" : "text-[#1E3A5F]"}`}
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span
              className={`font-semibold text-sm transition-colors ${
                estaSeleccionado ? "text-[#1A56DB]" : "text-[#1E3A5F] group-hover:text-[#1A56DB]"
              }`}
            >
              {perfil.nombre}
            </span>
            <span className="text-xs text-[#6B7280]">{perfil.descripcionCorta}</span>
          </button>
        );
      })}
    </div>
  );
}
