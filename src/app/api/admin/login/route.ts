import { cookies } from "next/headers";

const NOMBRE_COOKIE = "tecnoya_admin_session";

type CuerpoLogin = { secreto: string };

function validarCuerpo(cuerpo: unknown): cuerpo is CuerpoLogin {
  if (typeof cuerpo !== "object" || cuerpo === null) return false;
  const datos = cuerpo as Record<string, unknown>;
  return typeof datos.secreto === "string" && datos.secreto.length > 0;
}

export async function POST(request: Request) {
  const secretoConfigurado = process.env.ADMIN_SECRET;

  if (!secretoConfigurado) {
    return Response.json(
      { error: "ADMIN_SECRET no está configurado en el servidor." },
      { status: 500 }
    );
  }

  const cuerpo = await request.json().catch(() => null);

  if (!validarCuerpo(cuerpo) || cuerpo.secreto !== secretoConfigurado) {
    return Response.json({ error: "Contraseña incorrecta." }, { status: 401 });
  }

  const cookieStore = await cookies();
  cookieStore.set(NOMBRE_COOKIE, secretoConfigurado, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  return Response.json({ ok: true });
}
