import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { NOMBRE_COOKIE_ADMIN, tokenSesionValido } from "@/lib/adminAuth";

// Gate único del admin: un solo usuario (el dueño). La cookie es un token
// firmado con vencimiento, no el ADMIN_SECRET en claro.
const RUTAS_PUBLICAS = new Set(["/admin/login", "/api/admin/login"]);

// Lecturas públicas dentro de rutas que por lo demás son de escritura.
function esLecturaPublica(pathname: string, metodo: string): boolean {
  const esLectura = metodo === "GET" || metodo === "HEAD";
  return esLectura && (pathname === "/api/productos" || pathname.startsWith("/api/productos/"));
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (RUTAS_PUBLICAS.has(pathname) || esLecturaPublica(pathname, request.method)) {
    return NextResponse.next();
  }

  const autorizado = await tokenSesionValido(
    request.cookies.get(NOMBRE_COOKIE_ADMIN)?.value,
    process.env.ADMIN_SECRET
  );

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

// /api/productos: escrituras solo con sesión admin. /api/mercadolibre: todo
// con sesión admin (conectar y callback del OAuth).
export const config = {
  matcher: [
    "/admin/:path*",
    "/api/admin/:path*",
    "/api/productos/:path*",
    "/api/productos",
    "/api/mercadolibre/:path*",
  ],
};
