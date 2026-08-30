const URL_TOKEN = "https://api.mercadolibre.com/oauth/token";

export type RespuestaTokenMercadoLibre = {
  access_token: string;
  token_type: string;
  expires_in: number;
  scope: string;
  user_id: number;
  refresh_token: string;
};

export class ErrorOAuthMercadoLibre extends Error {}

function esRespuestaTokenValida(datos: unknown): datos is RespuestaTokenMercadoLibre {
  if (typeof datos !== "object" || datos === null) return false;
  const d = datos as Record<string, unknown>;
  return (
    typeof d.access_token === "string" &&
    typeof d.refresh_token === "string" &&
    typeof d.expires_in === "number" &&
    Number.isFinite(d.expires_in) &&
    typeof d.user_id === "number"
  );
}

async function solicitarToken(cuerpo: URLSearchParams): Promise<RespuestaTokenMercadoLibre> {
  let respuesta: Response;
  try {
    respuesta = await fetch(URL_TOKEN, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Accept: "application/json",
      },
      body: cuerpo,
    });
  } catch {
    throw new ErrorOAuthMercadoLibre("No se pudo contactar a Mercado Libre para pedir el token.");
  }

  const datos = await respuesta.json().catch(() => null);

  if (!respuesta.ok || !esRespuestaTokenValida(datos)) {
    throw new ErrorOAuthMercadoLibre(
      `Mercado Libre respondió con un error al pedir el token (status ${respuesta.status}).`
    );
  }

  return datos;
}

export function intercambiarCodigoPorToken(parametros: {
  code: string;
  clientId: string;
  clientSecret: string;
  redirectUri: string;
}): Promise<RespuestaTokenMercadoLibre> {
  return solicitarToken(
    new URLSearchParams({
      grant_type: "authorization_code",
      client_id: parametros.clientId,
      client_secret: parametros.clientSecret,
      code: parametros.code,
      redirect_uri: parametros.redirectUri,
    })
  );
}

export function refrescarToken(parametros: {
  refreshToken: string;
  clientId: string;
  clientSecret: string;
}): Promise<RespuestaTokenMercadoLibre> {
  return solicitarToken(
    new URLSearchParams({
      grant_type: "refresh_token",
      client_id: parametros.clientId,
      client_secret: parametros.clientSecret,
      refresh_token: parametros.refreshToken,
    })
  );
}
