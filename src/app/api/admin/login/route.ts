import { cookies } from "next/headers";
import {
  DURACION_SESION_SEGUNDOS,
  NOMBRE_COOKIE_ADMIN,
  crearTokenSesion,
  ipDelCliente,
  loginBloqueado,
  registrarIntentoFallido,
  reiniciarIntentos,
  secretosCoinciden,
} from "@/lib/adminAuth";

type CuerpoLogin = { secreto: string };

function validarCuerpo(cuerpo: unknown): cuerpo is CuerpoLogin {
  if (typeof cuerpo !== "object" || cuerpo === null) return false;
  const datos = cuerpo as Record<string, unknown>;
  return typeof datos.secreto === "string" && datos.secreto.length > 0 && datos.secreto.length <= 256;
}

export async function POST(request: Request) {
  const secretoConfigurado = process.env.ADMIN_SECRET;

  if (!secretoConfigurado) {
    return Response.json(
      { error: "ADMIN_SECRET no está configurado en el servidor." },
      { status: 500 }
    );
  }

  const ip = ipDelCliente(request.headers);

  if (loginBloqueado(ip)) {
    return Response.json(
      { error: "Demasiados intentos. Esperá 15 minutos y probá de nuevo." },
      { status: 429, headers: { "Retry-After": "900" } }
    );
  }

  const cuerpo = await request.json().catch(() => null);

  if (!validarCuerpo(cuerpo) || !(await secretosCoinciden(cuerpo.secreto, secretoConfigurado))) {
    registrarIntentoFallido(ip);
    return Response.json({ error: "Contraseña incorrecta." }, { status: 401 });
  }

  reiniciarIntentos(ip);

  const cookieStore = await cookies();
  cookieStore.set(NOMBRE_COOKIE_ADMIN, await crearTokenSesion(secretoConfigurado), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: DURACION_SESION_SEGUNDOS,
  });

  return Response.json({ ok: true });
}
