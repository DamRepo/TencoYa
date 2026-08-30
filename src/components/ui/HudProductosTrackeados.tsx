// HUD discreto de la home (Fase B del rediseño UI). Solo formatea los datos
// que recibe — no sabe de dónde salen (real vía Prisma o mock), así que
// funciona igual antes y después de que se conecte el catálogo real.
interface HudProductosTrackeadosProps {
  cantidad: number;
  actualizadoEn: Date;
}

function formatearTiempoRelativo(fecha: Date): string {
  const minutos = Math.max(0, Math.round((Date.now() - fecha.getTime()) / 60_000));

  if (minutos < 1) return "actualizado recién";
  if (minutos < 60) return `actualizado hace ${minutos} min`;

  const horas = Math.round(minutos / 60);
  if (horas < 24) return `actualizado hace ${horas} h`;

  const dias = Math.round(horas / 24);
  return `actualizado hace ${dias} d`;
}

export default function HudProductosTrackeados({
  cantidad,
  actualizadoEn,
}: HudProductosTrackeadosProps) {
  return (
    <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-card/80 border border-borde backdrop-blur-sm">
      <span className="relative flex size-2">
        <span className="absolute inline-flex size-full rounded-full bg-gradient-to-br from-acento to-violeta opacity-60" />
        <span className="relative inline-flex size-2 rounded-full bg-gradient-to-br from-acento to-violeta" />
      </span>
      <span className="text-sm text-texto">
        <span className="font-mono font-semibold">{cantidad.toLocaleString("es-AR")}</span>{" "}
        productos trackeados
      </span>
      <span className="text-xs text-texto-secundario">
        {formatearTiempoRelativo(actualizadoEn)}
      </span>
    </div>
  );
}
