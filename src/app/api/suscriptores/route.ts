import prisma from "@/lib/db";
import { Prisma } from "@/generated/prisma/client";

const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type CuerpoSuscriptor = { email: string };

function validarCuerpo(cuerpo: unknown): cuerpo is CuerpoSuscriptor {
  if (typeof cuerpo !== "object" || cuerpo === null) return false;
  const datos = cuerpo as Record<string, unknown>;
  return typeof datos.email === "string" && REGEX_EMAIL.test(datos.email.trim());
}

export async function POST(request: Request) {
  const cuerpo = await request.json().catch(() => null);

  if (!validarCuerpo(cuerpo)) {
    return Response.json({ error: "Ingresá un email válido." }, { status: 400 });
  }

  const email = cuerpo.email.trim().toLowerCase();

  try {
    const suscriptor = await prisma.suscriptor.create({ data: { email } });
    return Response.json(suscriptor, { status: 201 });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return Response.json({ error: "Ese email ya tiene una alerta activa." }, { status: 409 });
    }
    throw error;
  }
}
