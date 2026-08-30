import { obtenerEventosOrdenados } from "@/lib/eventosOfertas";

const VENTANA_DIAS = 120;

function formatearFecha(fecha: string): string {
  return new Date(`${fecha}T00:00:00`).toLocaleDateString("es-AR", {
    day: "numeric",
    month: "long",
  });
}

function calcularProgreso(diasRestantes: number): number {
  const progreso = ((VENTANA_DIAS - diasRestantes) / VENTANA_DIAS) * 100;
  return Math.max(0, Math.min(100, progreso));
}

export default function CalendarioOfertas() {
  const eventos = obtenerEventosOrdenados().filter((evento) => evento.diasRestantes >= 0);
  const [eventoDestacado, ...restoEventos] = eventos;

  if (!eventoDestacado) return null;

  return (
    <div className="flex flex-col gap-4">
      <div
        className="rounded-xl p-6 text-white"
        style={{ backgroundColor: eventoDestacado.color }}
      >
        <div className="flex items-center justify-between gap-3 mb-3 flex-wrap">
          <h3 className="text-xl font-bold">{eventoDestacado.nombre}</h3>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/20">
            en {eventoDestacado.diasRestantes} días
          </span>
        </div>
        <p className="text-sm mb-3 text-white/80">{formatearFecha(eventoDestacado.fecha)}</p>
        <div className="w-full h-2 rounded-full bg-white/20 overflow-hidden">
          <div
            className="h-full rounded-full bg-white"
            style={{ width: `${calcularProgreso(eventoDestacado.diasRestantes)}%` }}
          />
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {restoEventos.map((evento) => (
          <div key={evento.nombre} className="bg-card rounded-xl border border-borde p-4">
            <div className="flex items-center justify-between gap-3 mb-2 flex-wrap">
              <div className="flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                  style={{ backgroundColor: evento.color }}
                />
                <h4 className="text-sm font-semibold text-texto">{evento.nombre}</h4>
              </div>
              <span
                className="text-xs font-semibold px-2.5 py-1 rounded-full bg-fondo-secundario"
                style={{ color: evento.color }}
              >
                en {evento.diasRestantes} días
              </span>
            </div>
            <p className="text-xs text-texto-secundario mb-2">{formatearFecha(evento.fecha)}</p>
            <div className="w-full h-1.5 rounded-full bg-fondo-secundario overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${calcularProgreso(evento.diasRestantes)}%`,
                  backgroundColor: evento.color,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <p className="text-xs text-texto-secundario text-center">
        Los precios históricamente bajan entre 15% y 40% durante estos eventos.
      </p>
    </div>
  );
}
