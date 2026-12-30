import { authedFetch, BackendConfigError } from "@/lib/auth/backend";
import { toUser, type BackendProfile } from "@/lib/auth/types";

export async function GET() {
  try {
    const res = await authedFetch("/profile/me");
    if (!res.ok)
      return Response.json(
        { error: "Unauthorized" },
        { status: res.status === 401 ? 401 : 502 },
      );
    return Response.json(toUser((await res.json()) as BackendProfile));
  } catch (e) {
    if (e instanceof BackendConfigError)
      return Response.json({ error: e.message }, { status: 500 });
    return Response.json(
      { error: "Tidak dapat terhubung ke server." },
      { status: 502 },
    );
  }
}
