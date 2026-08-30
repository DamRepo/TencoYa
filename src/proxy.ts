import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Gate único para todo lo que cuelga de /admin — no hay sistema de
// usuarios ni roles, es un solo admin (el dueño del sitio). La cookie
// guarda directamente ADMIN_SECRET (httpOnly, no la lee JS del cliente);
// el middleware la compara contra la variable de entorno en cada request.
const NOMBRE_COOKIE = "tecnoya_admin_session";
const RUTAS_PUBLICAS = new Set(["/admin/login", "/api/admin/login"]);

function compararSeguro(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diferencia = 0;
  for (let i = 0; i < a.length; i++) {
    diferencia |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diferencia === 0;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (RUTAS_PUBLICAS.has(pathname)) {
    return NextResponse.next();
  }

  const secreto = process.env.ADMIN_SECRET;
  const cookie = request.cookies.get(NOMBRE_COOKIE)?.value;
  const autorizado = Boolean(secreto) && Boolean(cookie) && compararSeguro(cookie!, secreto!);

  if (autorizado) {
    return NextResponse.next();
  }

  if (pathname.startsWith("/api/")) {
    return Response.json({ error: "No autorizado." }, { status: 401 });
  }

  const url = request.nextUrl.clone();
  url.pathname = "/admin/login";
  url.searchParams.set("redirect", pathname);
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
