import { cookies } from "next/headers";
import { NOMBRE_COOKIE_ADMIN } from "@/lib/adminAuth";

export async function POST() {
  const cookieStore = await cookies();
  cookieStore.delete(NOMBRE_COOKIE_ADMIN);
  return Response.json({ ok: true });
}
