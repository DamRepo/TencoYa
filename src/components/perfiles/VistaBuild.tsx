import type { Tier, VariantePerfil } from "@/lib/perfilesDeUso";
import {
  ETIQUETAS_COMPONENTE,
  ICONOS_COMPONENTE,
  URL_AFILIADO_PENDIENTE,
} from "@/lib/perfilesDeUso";
import type { ProductoResumen } from "@/lib/productos";
import { formatearPrecio } from "@/lib/utils";
import ComparadorAlternativas from "./ComparadorAlternativas";

interface VistaBuildProps {
  tier: Tier;
  variante?: VariantePerfil;
  productosPorComponente: Record<string, ProductoResumen>;
}

function formatearRango(rango: Tier["rangoPrecio"]): string {
  if (rango.minimo == null || rango.maximo == null) return "Precio estimado: a confirmar";
  return `Entre ${formatearPrecio(rango.minimo)} y ${formatearPrecio(rango.maximo)}`;
}

export default function VistaBuild({ tier, variante, productosPorComponente }: VistaBuildProps) {
  return (
    <div className="flex flex-col gap-8">
      {/* ── Veredicto ── */}
      <div>
        <div
          className="inline-flex items-center gap-2 text-sm font-bold px-4 py-2 rounded-full mb-3"
          style={{ color: "#0E9F6E", backgroundColor: "rgba(14,159,110,0.1)" }}
        >
          ✓ {tier.veredicto}
        </div>
        {variante && <p className="text-sm text-[#6B7280]">{variante.copy}</p>}
        <p className="text-sm font-semibold text-[#1E3A5F] mt-2">{formatearRango(tier.rangoPrecio)}</p>
      </div>

      {/* ── Build completo ── */}
      <div>
        <h3 className="text-lg font-bold text-[#1E3A5F] mb-4">El build, componente por componente</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tier.componentes.map((componente) => {
            const productoReal = productosPorComponente[componente.tipo];
            const nombreProducto = productoReal?.titulo ?? componente.producto;
            const urlAfiliado = productoReal?.urlAfiliado ?? componente.urlAfiliado;
            const ofertaDisponible = urlAfiliado !== URL_AFILIADO_PENDIENTE;
            const IconoComponente = ICONOS_COMPONENTE[componente.tipo];
            return (
              <div
                key={componente.tipo}
                className="bg-white rounded-xl border border-[#E5E7EB] p-4 flex flex-col gap-2"
              >
                <div className="flex items-center gap-2">
                  <IconoComponente className="size-6 text-[#1E3A5F]" strokeWidth={1.75} aria-hidden="true" />
                  <span className="text-xs font-semibold uppercase tracking-wide text-[#6B7280]">
                    {ETIQUETAS_COMPONENTE[componente.tipo]}
                  </span>
                </div>
                <p className="text-sm font-semibold text-[#1E3A5F] leading-snug">
                  {componente.descripcion}
                </p>
                <p className="text-xs text-[#6B7280]">{nombreProducto}</p>
                {ofertaDisponible ? (
                  <a
                    href={urlAfiliado}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="mt-auto w-full text-center bg-[#1A56DB] text-white text-sm font-semibold py-2 rounded-lg hover:bg-[#1E3A5F] transition-colors"
                  >
                    Ver oferta
                  </a>
                ) : (
                  <span className="mt-auto w-full text-center bg-[#F7F9FC] text-[#6B7280] text-sm font-semibold py-2 rounded-lg border border-[#E5E7EB]">
                    Oferta próximamente
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Justificación técnica ── */}
      <div className="bg-[#F0F5FF] border border-[#1A56DB]/20 rounded-xl p-5">
        <h3 className="text-sm font-bold text-[#1A56DB] uppercase tracking-wide mb-2">
          ¿Por qué esta combinación?
        </h3>
        <p className="text-sm text-[#1E3A5F] leading-relaxed">{tier.justificacion}</p>
      </div>

      {/* ── Alternativas en el mismo presupuesto ── */}
      {tier.alternativas.length > 0 && (
        <div>
          <h3 className="text-lg font-bold text-[#1E3A5F] mb-1">
            Alternativas con el mismo presupuesto
          </h3>
          <p className="text-sm text-[#6B7280] mb-4">
            Otras formas de repartir la misma plata según qué priorices.
          </p>
          <ComparadorAlternativas tier={tier} />
        </div>
      )}
    </div>
  );
}
