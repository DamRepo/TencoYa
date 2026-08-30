import type { AlternativaBuild, Tier } from "@/lib/perfilesDeUso";
import { formatearPrecio } from "@/lib/utils";

interface ComparadorAlternativasProps {
  tier: Tier;
}

type ColumnaComparacion = {
  id: string;
  nombre: string;
  enfoque: string;
  precioEstimado: number | null;
  resumenComponentes: AlternativaBuild["resumenComponentes"];
  esRecomendado: boolean;
};

function resumirComponente(tier: Tier, tipo: "procesador" | "placaDeVideo" | "ram" | "almacenamiento"): string {
  const componente = tier.componentes.find((c) => c.tipo === tipo);
  if (componente) return componente.descripcion;
  return tipo === "placaDeVideo" ? "Gráficos integrados" : "—";
}

const FILAS: { etiqueta: string; clave: keyof AlternativaBuild["resumenComponentes"] }[] = [
  { etiqueta: "Procesador", clave: "procesador" },
  { etiqueta: "Placa de video", clave: "placaDeVideo" },
  { etiqueta: "RAM", clave: "ram" },
  { etiqueta: "Almacenamiento", clave: "almacenamiento" },
];

export default function ComparadorAlternativas({ tier }: ComparadorAlternativasProps) {
  const columnas: ColumnaComparacion[] = [
    {
      id: "recomendado",
      nombre: tier.nombre,
      enfoque: "El equilibrio que recomendamos para este presupuesto.",
      precioEstimado: null,
      resumenComponentes: {
        procesador: resumirComponente(tier, "procesador"),
        placaDeVideo: resumirComponente(tier, "placaDeVideo"),
        ram: resumirComponente(tier, "ram"),
        almacenamiento: resumirComponente(tier, "almacenamiento"),
      },
      esRecomendado: true,
    },
    ...tier.alternativas.map((alternativa) => ({
      id: alternativa.id,
      nombre: alternativa.nombre,
      enfoque: alternativa.enfoque,
      precioEstimado: alternativa.precioEstimado,
      resumenComponentes: alternativa.resumenComponentes,
      esRecomendado: false,
    })),
  ];

  return (
    <div className="overflow-x-auto -mx-4 px-4">
      <table className="w-full min-w-[540px] border-collapse">
        <thead>
          <tr>
            <th className="text-left text-sm text-[#6B7280] font-medium py-3 pr-4 w-32" />
            {columnas.map((columna) => (
              <th
                key={columna.id}
                className="text-center px-3 pb-3 pt-3 bg-[#F7F9FC] first:rounded-tl-lg last:rounded-tr-lg align-top"
              >
                <span className="text-sm font-bold text-[#1E3A5F] block">{columna.nombre}</span>
                {columna.esRecomendado && (
                  <span
                    className="inline-block text-xs font-semibold px-2 py-0.5 rounded-full mt-1"
                    style={{ color: "#0E9F6E", backgroundColor: "rgba(14,159,110,0.1)" }}
                  >
                    Recomendado
                  </span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr className="border-t border-[#E5E7EB] bg-white">
            <td className="text-sm text-[#6B7280] py-3 pr-4 font-medium align-top">Enfoque</td>
            {columnas.map((columna) => (
              <td key={columna.id} className="text-center py-3 px-3 align-top">
                <span className="text-xs text-[#6B7280]">{columna.enfoque}</span>
              </td>
            ))}
          </tr>
          {FILAS.map((fila, indice) => (
            <tr
              key={fila.clave}
              className={`border-t border-[#E5E7EB] ${indice % 2 === 0 ? "bg-[#F7F9FC]" : "bg-white"}`}
            >
              <td className="text-sm text-[#6B7280] py-3 pr-4 font-medium align-top">
                {fila.etiqueta}
              </td>
              {columnas.map((columna) => (
                <td key={columna.id} className="text-center py-3 px-3 align-top">
                  <span className="text-sm font-semibold text-[#1E3A5F]">
                    {columna.resumenComponentes[fila.clave]}
                  </span>
                </td>
              ))}
            </tr>
          ))}
          <tr className="border-t border-[#E5E7EB] bg-white">
            <td className="text-sm text-[#6B7280] py-3 pr-4 font-medium">Precio estimado</td>
            {columnas.map((columna) => (
              <td key={columna.id} className="text-center py-3 px-3">
                <span className="text-sm font-semibold tabular-nums text-[#1E3A5F]">
                  {columna.precioEstimado != null
                    ? formatearPrecio(columna.precioEstimado)
                    : "A confirmar"}
                </span>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
