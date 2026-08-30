export type ConfigMercadoLibre = {
  clientId: string;
  clientSecret: string;
  redirectUri: string;
};

export function obtenerConfigMercadoLibre(): ConfigMercadoLibre {
  const clientId = process.env.ML_CLIENT_ID;
  const clientSecret = process.env.ML_CLIENT_SECRET;
  const redirectUri = process.env.ML_REDIRECT_URI;

  if (!clientId || !clientSecret || !redirectUri) {
    throw new Error(
      "Faltan variables de entorno de Mercado Libre: ML_CLIENT_ID, ML_CLIENT_SECRET y ML_REDIRECT_URI."
    );
  }

  return { clientId, clientSecret, redirectUri };
}
