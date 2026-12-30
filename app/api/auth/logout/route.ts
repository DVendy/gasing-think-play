import { clearSession } from "@/lib/auth/session";

// TODO: also call the backend logout/revoke endpoint once it exists.
export async function POST() {
  await clearSession();
  return Response.json({ ok: true });
}
