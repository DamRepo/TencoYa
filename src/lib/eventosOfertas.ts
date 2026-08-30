export type EventoOferta = {
  nombre: string;
  fecha: string;
  color: string;
};

export const EVENTOS_OFERTAS: EventoOferta[] = [
  { nombre: "Día del Padre", fecha: "2026-06-21", color: "#1A56DB" },
  { nombre: "Black Friday", fecha: "2026-11-27", color: "#111827" },
  { nombre: "Cyber Monday", fecha: "2026-11-30", color: "#7C3AED" },
  { nombre: "Navidad", fecha: "2026-12-25", color: "#DC2626" },
  { nombre: "Hot Sale 2027", fecha: "2027-05-10", color: "#059669" },
];

export function calcularDiasRestantes(fecha: string, desde: Date = new Date()): number {
  const fechaEvento = new Date(`${fecha}T00:00:00`);
  const inicioDeHoy = new Date(desde.getFullYear(), desde.getMonth(), desde.getDate());
  const diferenciaMs = fechaEvento.getTime() - inicioDeHoy.getTime();
  return Math.ceil(diferenciaMs / (1000 * 60 * 60 * 24));
}

export function obtenerEventosOrdenados(desde: Date = new Date()) {
  return EVENTOS_OFERTAS.map((evento) => ({
    ...evento,
    diasRestantes: calcularDiasRestantes(evento.fecha, desde),
  })).sort((a, b) => a.diasRestantes - b.diasRestantes);
}

export function obtenerProximoEvento(desde: Date = new Date()) {
  return obtenerEventosOrdenados(desde).find((evento) => evento.diasRestantes >= 0);
}
