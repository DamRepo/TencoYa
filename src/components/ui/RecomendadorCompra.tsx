import { obtenerProximoEvento } from "@/lib/eventosOfertas";

interface PuntoHistorial {
  precio: number;
  fecha: Date;
}

interface RecomendadorCompraProps {
  historialPrecios: PuntoHistorial[];
  precioActual: number;
}

type TipoRecomendacion = "comprar" | "esperarEvento" | "esperarPrecio" | "estable";

const ESTILOS_RECOMENDACION: Record<
  TipoRecomendacion,
  { color: string; fondo: string; texto: string }
> = {
  comprar: { color: "#0E9F6E", fondo: "rgba(14,159,110,0.1)", texto: "Comprá ahora" },
  esperarEvento: { color: "#D97706", fondo: "rgba(217,119,6,0.1)", texto: "Esperá al evento" },
  esperarPrecio: { color: "#E02424", fondo: "rgba(224,36,36,0.1)", texto: "El precio está alto, esperá" },
  estable: { color: "#1A56DB", fondo: "rgba(26,86,219,0.1)", texto: "Precio estable, podés comprar" },
};

function formatearPrecio(precio: number): string {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(precio);
}

export default function RecomendadorCompra({
  historialPrecios,
  precioActual,
}: RecomendadorCompraProps) {
  const precioPromedio30dias =
    historialPrecios.reduce((suma, punto) => suma + punto.precio, 0) / historialPrecios.length;

  const variacion = ((precioActual - precioPromedio30dias) / precioPromedio30dias) * 100;

  const proximoEvento = obtenerProximoEvento();
  const diasHastaProximaOferta = proximoEvento?.diasRestantes ?? Infinity;

  let tipo: TipoRecomendacion;
  let frase: string;

  if (variacion < -10) {
    tipo = "comprar";
    frase = `Bajó ${Math.abs(variacion).toFixed(0)}% respecto al promedio de 30 días`;
  } else if (diasHastaProximaOferta < 30) {
    tipo = "esperarEvento";
    frase = `Se viene ${proximoEvento!.nombre} en ${diasHastaProximaOferta} días`;
  } else if (variacion > 10) {
    tipo = "esperarPrecio";
    frase = `Subió ${variacion.toFixed(0)}% respecto al promedio de 30 días`;
  } else {
    tipo = "estable";
    frase = `Variación de ${variacion.toFixed(1)}% respecto al promedio de 30 días`;
  }

  const estilo = ESTILOS_RECOMENDACION[tipo];

  const ANCHO = 320;
  const ALTO = 90;
  const RELLENO = 10;

  const precios = historialPrecios.map((punto) => punto.precio);
  const minVal = Math.min(...precios);
  const maxVal = Math.max(...precios);
  const rango = maxVal - minVal || 1;
  const anchoUtil = ANCHO - 2 * RELLENO;
  const altoUtil = ALTO - 2 * RELLENO;

  const puntos = historialPrecios.map((punto, i) => ({
    x: RELLENO + (i / (historialPrecios.length - 1)) * anchoUtil,
    y: RELLENO + ((maxVal - punto.precio) / rango) * altoUtil,
  }));

  const coordenadasLinea = puntos.map((p) => `${p.x},${p.y}`).join(" ");
  const yPromedio = RELLENO + ((maxVal - precioPromedio30dias) / rango) * altoUtil;
  const ultimoPunto = puntos[puntos.length - 1];

  return (
    <div className="bg-white rounded-xl border border-[#E5E7EB] p-5">
      <div
        className="inline-flex items-center gap-2 text-sm font-bold px-4 py-2 rounded-full mb-3"
        style={{ color: estilo.color, backgroundColor: estilo.fondo }}
      >
        {estilo.texto}
      </div>

      <p className="text-sm text-[#6B7280] mb-4">{frase}</p>

      <svg viewBox={`0 0 ${ANCHO} ${ALTO}`} className="w-full" aria-hidden="true">
        <line
          x1={RELLENO}
          y1={yPromedio}
          x2={ANCHO - RELLENO}
          y2={yPromedio}
          stroke="#6B7280"
          strokeWidth={1}
          strokeDasharray="4 4"
        />
        <polyline
          points={coordenadasLinea}
          fill="none"
          stroke={estilo.color}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx={ultimoPunto.x} cy={ultimoPunto.y} r={4} fill={estilo.color} />
      </svg>

      <div className="flex justify-between mt-1">
        <span className="text-xs text-[#6B7280]">hace 30 días</span>
        <span className="text-xs text-[#6B7280]">
          promedio {formatearPrecio(precioPromedio30dias)}
        </span>
        <span className="text-xs text-[#6B7280]">hoy</span>
      </div>
    </div>
  );
}
