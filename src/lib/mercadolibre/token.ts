import prisma from "@/lib/db";
import { obtenerConfigMercadoLibre } from "@/lib/mercadolibre/config";
import { refrescarToken } from "@/lib/mercadolibre/oauth";

const MARGEN_EXPIRACION_MS = 5 * 60 * 1000;

// Devuelve siempre un access_token vigente: si el guardado en la DB está por
// vencer (o ya venció), lo refresca con el refresh_token antes de devolverlo.
export async function obtenerAccessTokenValido(): Promise<string> {
  const credenciales = await prisma.credencialesMercadoLibre.findFirst({
    orderBy: { actualizadoEn: "desc" },
  });

  if (!credenciales) {
    throw new Error(
      "Mercado Libre no está conectado. Visitá /api/mercadolibre/conectar para autorizar la cuenta."
    );
  }

  const sigueVigente = credenciales.expiraEn.getTime() - MARGEN_EXPIRACION_MS > Date.now();
  if (sigueVigente) {
    return credenciales.accessToken;
  }

  const config = obtenerConfigMercadoLibre();

  const datosToken = await refrescarToken({
    refreshToken: credenciales.refreshToken,
    clientId: config.clientId,
    clientSecret: config.clientSecret,
  });

  const actualizadas = await prisma.credencialesMercadoLibre.update({
    where: { id: credenciales.id },
    data: {
      accessToken: datosToken.access_token,
      refreshToken: datosToken.refresh_token,
      expiraEn: new Date(Date.now() + datosToken.expires_in * 1000),
    },
  });

  return actualizadas.accessToken;
}
