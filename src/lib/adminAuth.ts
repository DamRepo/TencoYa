// Sesión admin: cookie firmada con HMAC y vencimiento. Usa Web Crypto para
// que funcione igual en el proxy y en las rutas de la API.
export const NOMBRE_COOKIE_ADMIN = "tecnoya_admin_session";
export const DURACION_SESION_SEGUNDOS = 60 * 60 * 24 * 7;

const encoder = new TextEncoder();

function aHex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer), (b) => b.toString(16).padStart(2, "0")).join("");
}

async function firmar(mensaje: string, secreto: string): Promise<string> {
  const clave = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secreto),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  return aHex(await crypto.subtle.sign("HMAC", clave, encoder.encode(mensaje)));
}

// Comparación en tiempo constante. Largos distintos devuelven false sin
// recorrer; las firmas hex siempre miden lo mismo.
function igualesEnTiempoConstante(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diferencia = 0;
  for (let i = 0; i < a.length; i++) {
    diferencia |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diferencia === 0;
}

// Compara dos textos de cualquier largo sin filtrar el largo del secreto:
// se firman ambos con una clave fija y se comparan las firmas.
export async function secretosCoinciden(ingresado: string, esperado: string): Promise<boolean> {
  const [a, b] = await Promise.all([
    firmar(ingresado, "tecnoya-comparacion"),
    firmar(esperado, "tecnoya-comparacion"),
  ]);
  return igualesEnTiempoConstante(a, b);
}

// Token = "<vencimiento en segundos>.<firma>". El secreto nunca viaja.
export async function crearTokenSesion(secreto: string): Promise<string> {
  const vence = Math.floor(Date.now() / 1000) + DURACION_SESION_SEGUNDOS;
  const firma = await firmar(`sesion.${vence}`, secreto);
  return `${vence}.${firma}`;
}

export async function tokenSesionValido(token: string | undefined, secreto: string | undefined): Promise<boolean> {
  if (!token || !secreto) return false;
  const [vence, firma, resto] = token.split(".");
  if (!vence || !firma || resto !== undefined) return false;
  if (!/^\d+$/.test(vence)) return false;
  if (Number(vence) <= Math.floor(Date.now() / 1000)) return false;
  const esperada = await firmar(`sesion.${vence}`, secreto);
  return igualesEnTiempoConstante(firma, esperada);
}

// Límite de intentos de login, en memoria del proceso. Sirve con una sola
// instancia (un VPS con un proceso de Next). Con varias instancias hay que
// pasarlo a la base o a Redis.
const VENTANA_MS = 15 * 60 * 1000;
const MAX_POR_IP = 5;
const MAX_GLOBAL = 50;

const intentosPorIp = new Map<string, number[]>();
let intentosGlobales: number[] = [];

function recortar(lista: number[], ahora: number): number[] {
  return lista.filter((t) => ahora - t < VENTANA_MS);
}

export function loginBloqueado(ip: string): boolean {
  const ahora = Date.now();
  intentosGlobales = recortar(intentosGlobales, ahora);
  const propios = recortar(intentosPorIp.get(ip) ?? [], ahora);
  if (propios.length > 0) intentosPorIp.set(ip, propios);
  else intentosPorIp.delete(ip);
  return propios.length >= MAX_POR_IP || intentosGlobales.length >= MAX_GLOBAL;
}

export function registrarIntentoFallido(ip: string): void {
  const ahora = Date.now();
  intentosPorIp.set(ip, [...recortar(intentosPorIp.get(ip) ?? [], ahora), ahora]);
  intentosGlobales.push(ahora);
}

export function reiniciarIntentos(ip: string): void {
  intentosPorIp.delete(ip);
}

// IP del cliente detrás de Cloudflare y Nginx. Estos headers solo son
// confiables si Nginx los pisa; el límite global cubre el caso contrario.
export function ipDelCliente(headers: Headers): string {
  return (
    headers.get("cf-connecting-ip") ??
    headers.get("x-real-ip") ??
    headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "desconocida"
  );
}
