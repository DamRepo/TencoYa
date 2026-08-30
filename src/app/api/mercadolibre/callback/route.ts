import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";
import { obtenerConfigMercadoLibre } from "@/lib/mercadolibre/config";
import { ErrorOAuthMercadoLibre, intercambiarCodigoPorToken } from "@/lib/mercadolibre/oauth";

const COOKIE_ESTADO = "ml_oauth_state";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;

  const errorML = searchParams.get("error");
  if (errorML) {
    return NextResponse.json(
      { error: `Mercado Libre devolvió un error: ${errorML}` },
      { status: 400 }
    );
  }

  const code = searchParams.get("code");
  if (!code) {
    return NextResponse.json(
      { error: "Falta el parámetro 'code' en la respuesta de Mercado Libre." },
      { status: 400 }
    );
  }

  const estadoRecibido = searchParams.get("state");
  const estadoEsperado = request.cookies.get(COOKIE_ESTADO)?.value;
  if (!estadoEsperado || estadoRecibido !== estadoEsperado) {
    return NextResponse.json(
      { error: "El parámetro 'state' no coincide con el esperado (posible CSRF)." },
      { status: 400 }
    );
  }

  let config;
  try {
    config = obtenerConfigMercadoLibre();
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Error de configuración de Mercado Libre." },
      { status: 500 }
    );
  }

  let datosToken;
  try {
    datosToken = await intercambiarCodigoPorToken({
      code,
      clientId: config.clientId,
      clientSecret: config.clientSecret,
      redirectUri: config.redirectUri,
    });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof ErrorOAuthMercadoLibre
            ? error.message
            : "Error inesperado al intercambiar el code por el token.",
      },
      { status: 502 }
    );
  }

  const expiraEn = new Date(Date.now() + datosToken.expires_in * 1000);

  await prisma.credencialesMercadoLibre.upsert({
    where: { mlUserId: String(datosToken.user_id) },
    update: {
      accessToken: datosToken.access_token,
      refreshToken: datosToken.refresh_token,
      expiraEn,
    },
    create: {
      mlUserId: String(datosToken.user_id),
      accessToken: datosToken.access_token,
      refreshToken: datosToken.refresh_token,
      expiraEn,
    },
  });

  const respuesta = NextResponse.redirect(new URL("/?mercadolibre=conectado", request.url));
  respuesta.cookies.delete(COOKIE_ESTADO);
  return respuesta;
}
