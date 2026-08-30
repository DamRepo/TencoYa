import { NextResponse } from "next/server";
import { obtenerConfigMercadoLibre } from "@/lib/mercadolibre/config";

const URL_AUTORIZACION = "https://auth.mercadolibre.com.ar/authorization";
const COOKIE_ESTADO = "ml_oauth_state";

export async function GET() {
  let config;
  try {
    config = obtenerConfigMercadoLibre();
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Error de configuración de Mercado Libre." },
      { status: 500 }
    );
  }

  const estado = crypto.randomUUID();

  const url = new URL(URL_AUTORIZACION);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("client_id", config.clientId);
  url.searchParams.set("redirect_uri", config.redirectUri);
  url.searchParams.set("state", estado);

  const respuesta = NextResponse.redirect(url);
  respuesta.cookies.set(COOKIE_ESTADO, estado, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 600,
    path: "/",
  });

  return respuesta;
}
