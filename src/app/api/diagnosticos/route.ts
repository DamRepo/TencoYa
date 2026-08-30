import prisma from "@/lib/db";
import { PERFILES_DE_USO } from "@/lib/perfilesDeUso";

const TIPOS_ALMACENAMIENTO = ["hdd", "ssd-sata", "ssd-nvme"];
const IDS_PERFIL = PERFILES_DE_USO.map((perfil) => perfil.id);

type CuerpoDiagnostico = {
  cpu: string;
  gpu: string;
  ramGb: number;
  tipoAlmacenamiento: string;
  capacidadAlmacenamientoGb: number;
  perfilId?: string;
};

function validarCuerpo(cuerpo: unknown): cuerpo is CuerpoDiagnostico {
  if (typeof cuerpo !== "object" || cuerpo === null) return false;
  const datos = cuerpo as Record<string, unknown>;
  return (
    typeof datos.cpu === "string" &&
    typeof datos.gpu === "string" &&
    typeof datos.ramGb === "number" &&
    Number.isFinite(datos.ramGb) &&
    datos.ramGb > 0 &&
    typeof datos.tipoAlmacenamiento === "string" &&
    TIPOS_ALMACENAMIENTO.includes(datos.tipoAlmacenamiento) &&
    typeof datos.capacidadAlmacenamientoGb === "number" &&
    Number.isFinite(datos.capacidadAlmacenamientoGb) &&
    datos.capacidadAlmacenamientoGb > 0 &&
    (datos.perfilId === undefined ||
      (typeof datos.perfilId === "string" && IDS_PERFIL.includes(datos.perfilId)))
  );
}

// Registro anónimo para uso interno: qué componentes tiene la gente y qué
// pide más. No se guarda ningún dato personal (ni IP, ni cookies).
export async function POST(request: Request) {
  const cuerpo = await request.json().catch(() => null);

  if (!validarCuerpo(cuerpo)) {
    return Response.json({ error: "Cuerpo inválido." }, { status: 400 });
  }

  await prisma.envioDiagnostico.create({
    data: {
      cpu: cuerpo.cpu.slice(0, 120),
      gpu: cuerpo.gpu.slice(0, 120),
      ramGb: Math.round(cuerpo.ramGb),
      tipoAlmacenamiento: cuerpo.tipoAlmacenamiento,
      capacidadGb: Math.round(cuerpo.capacidadAlmacenamientoGb),
      perfilUso: cuerpo.perfilId,
    },
  });

  return Response.json({ ok: true }, { status: 201 });
}
