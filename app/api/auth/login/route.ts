import { BackendConfigError, loginRequest } from "@/lib/auth/backend";
import { saveSession } from "@/lib/auth/session";
import type { AuthTokens } from "@/lib/auth/types";

const message = (data: unknown, status: number) => {
  const m = (data as { message?: unknown } | null)?.message;
  if (typeof m === "string" && m) return m;
  return status === 400 || status === 401 || status === 422 ? "Email atau kata sandi salah." : "Terjadi kesalahan. Coba lagi.";
};

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { email?: unknown; password?: unknown } | null;
  if (typeof body?.email !== "string" || typeof body.password !== "string" || !body.email || !body.password) {
    return Response.json({ error: "Email dan kata sandi wajib diisi." }, { status: 400 });
  }

  try {
    const res = await loginRequest(body.email.trim(), body.password);
    const data = await res.json().catch(() => null);
    if (!res.ok) return Response.json({ error: message(data, res.status) }, { status: res.status });

    const tokens = data as AuthTokens;
    if (tokens.sessionType !== "full") {
      return Response.json({ error: "Verifikasi tambahan diperlukan sebelum masuk." }, { status: 403 });
    }
    await saveSession(tokens);
    return Response.json({ ok: true });
  } catch (e) {
    if (e instanceof BackendConfigError) return Response.json({ error: e.message }, { status: 500 });
    return Response.json({ error: "Tidak dapat terhubung ke server." }, { status: 502 });
  }
}
