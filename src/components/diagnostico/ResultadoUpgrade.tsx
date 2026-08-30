import type { ResultadoDiagnostico } from "@/lib/diagnosticoUpgrade";
import { ETIQUETAS_UPGRADE } from "@/lib/diagnosticoUpgrade";
import { ICONOS_COMPONENTE, URL_AFILIADO_PENDIENTE } from "@/lib/perfilesDeUso";

export default function ResultadoUpgrade({ resultado }: { resultado: ResultadoDiagnostico }) {
  if (resultado.mensajeGeneral != null) {
    return (
      <div className="bg-white rounded-xl border border-[#E5E7EB] p-5">
        <div
          className="inline-flex items-center gap-2 text-sm font-bold px-4 py-2 rounded-full mb-3"
          style={{ color: "#0E9F6E", backgroundColor: "rgba(14,159,110,0.1)" }}
        >
          ✓ Tu equipo está bien parado
        </div>
        <p className="text-sm text-[#6B7280] leading-relaxed">{resultado.mensajeGeneral}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-[#6B7280]">
        {resultado.sugerencias.length === 1
          ? "Encontramos un cuello de botella claro. Con este cambio puntual alcanza:"
          : "Encontramos dónde está el cuello de botella. En orden de impacto:"}
      </p>

      {resultado.sugerencias.map((sugerencia, indice) => {
        const ofertaDisponible = sugerencia.urlAfiliado !== URL_AFILIADO_PENDIENTE;
        const IconoUpgrade = ICONOS_COMPONENTE[sugerencia.componente];
        return (
          <div
            key={sugerencia.componente}
            className="bg-white rounded-xl border border-[#E5E7EB] p-5 flex flex-col gap-3"
          >
            <div className="flex items-center gap-3">
              <IconoUpgrade className="size-8 text-[#1E3A5F]" strokeWidth={1.75} aria-hidden="true" />
              <div>
                <span className="text-xs font-semibold uppercase tracking-wide text-[#1A56DB]">
                  Prioridad {indice + 1} · {ETIQUETAS_UPGRADE[sugerencia.componente]}
                </span>
                <h3 className="text-lg font-bold text-[#1E3A5F] leading-snug">
                  {sugerencia.titulo}
                </h3>
              </div>
            </div>

            <p className="text-sm text-[#6B7280] leading-relaxed">{sugerencia.explicacion}</p>

            <div className="flex items-center justify-between gap-3 flex-wrap border-t border-[#E5E7EB] pt-3">
              <span className="text-sm font-semibold text-[#1E3A5F]">
                {sugerencia.productoSugerido}
              </span>
              {ofertaDisponible ? (
                <a
                  href={sugerencia.urlAfiliado}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="bg-[#1A56DB] text-white text-sm font-semibold px-5 py-2 rounded-lg hover:bg-[#1E3A5F] transition-colors"
                >
                  Ver la mejor oferta
                </a>
              ) : (
                <span className="bg-[#F7F9FC] text-[#6B7280] text-sm font-semibold px-5 py-2 rounded-lg border border-[#E5E7EB]">
                  Oferta próximamente
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
