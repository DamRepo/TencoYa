interface GraficoPrecioProps {
  datos: number[];
  nombre: string;
}

export default function GraficoPrecio({ datos, nombre }: GraficoPrecioProps) {
  const ANCHO = 280;
  const ALTO = 80;
  const RELLENO = 10;

  const minVal = Math.min(...datos);
  const maxVal = Math.max(...datos);
  const rango = maxVal - minVal || 1;
  const anchoUtil = ANCHO - 2 * RELLENO;
  const altoUtil = ALTO - 2 * RELLENO;

  const puntos = datos.map((valor, i) => ({
    x: RELLENO + (i / (datos.length - 1)) * anchoUtil,
    y: RELLENO + ((maxVal - valor) / rango) * altoUtil,
  }));

  const coordenadasLinea = puntos.map((p) => `${p.x},${p.y}`).join(" ");
  const primerPunto = puntos[0];
  const ultimoPunto = puntos[puntos.length - 1];
  const coordenadasArea = `${primerPunto.x},${ALTO} ${coordenadasLinea} ${ultimoPunto.x},${ALTO}`;

  const bajoDePrecio = datos[datos.length - 1] <= datos[0];
  const colorLinea = bajoDePrecio ? "#22C55E" : "#EF4444";
  const colorRelleno = bajoDePrecio ? "rgba(34,197,94,0.14)" : "rgba(239,68,68,0.14)";

  const variacionPct = (
    ((datos[datos.length - 1] - datos[0]) / datos[0]) *
    100
  ).toFixed(1);

  return (
    <div className="bg-card rounded-xl border border-borde p-4">
      <div className="flex justify-between items-start mb-3">
        <p className="text-sm font-semibold text-texto leading-tight max-w-[60%]">{nombre}</p>
        <span
          className="text-xs font-bold px-2 py-0.5 rounded-full flex-shrink-0"
          style={{
            color: colorLinea,
            backgroundColor: colorRelleno,
          }}
        >
          {bajoDePrecio ? "↓" : "↑"} {Math.abs(Number(variacionPct))}%
        </span>
      </div>

      <svg viewBox={`0 0 ${ANCHO} ${ALTO}`} className="w-full" aria-hidden="true">
        <polygon points={coordenadasArea} fill={colorRelleno} />
        <polyline
          points={coordenadasLinea}
          fill="none"
          stroke={colorLinea}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx={ultimoPunto.x} cy={ultimoPunto.y} r={4} fill={colorLinea} />
      </svg>

      <div className="flex justify-between mt-1">
        <span className="text-xs text-texto-secundario">más antiguo</span>
        <span className="text-xs text-texto-secundario">hoy</span>
      </div>
    </div>
  );
}
