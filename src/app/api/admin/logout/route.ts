import { cookies } from "next/headers";

const NOMBRE_COOKIE = "tecnoya_admin_session";

export async function POST() {
  const cookieStore = await cookies();
  cookieStore.delete(NOMBRE_COOKIE);
  return Response.json({ ok: true });
}
