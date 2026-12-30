import { clearSession, readSession, saveSession } from "./session";
import type { AuthTokens } from "./types";

export class BackendConfigError extends Error {}

function baseUrl() {
  const url = process.env.BASE_URL;
  if (!url) throw new BackendConfigError("BASE_URL belum diatur. Lihat .env.example.");
  return url.replace(/\/+$/, "");
}

type Init = { method?: string; body?: unknown; token?: string };

/** Low-level call to the backend. Server-side only. */
export function backendFetch(path: string, { method = "GET", body, token }: Init = {}) {
  return fetch(`${baseUrl()}${path}`, {
    method,
    cache: "no-store",
    headers: {
      Accept: "application/json",
      ...(body !== undefined && { "Content-Type": "application/json" }),
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
}

export const loginRequest = (email: string, password: string) => backendFetch("/auth/login", { method: "POST", body: { email, password } });

/**
 * ASSUMPTION: the refresh endpoint was not specified yet. Adjust path/payload here once confirmed.
 * Expected: POST /auth/refresh { refreshToken } -> same shape as the login response.
 */
async function refreshSession(refreshToken: string): Promise<AuthTokens | null> {
  const res = await backendFetch("/auth/refresh", { method: "POST", body: { refreshToken } });
  if (!res.ok) return null;
  const tokens = (await res.json()) as AuthTokens;
  if (tokens.sessionType !== "full") return null;
  await saveSession(tokens);
  return tokens;
}

/**
 * Calls an authenticated backend endpoint using the session cookies.
 * Refreshes the tokens once when the access token is missing or rejected (401).
 * Route Handlers only, because it may write cookies.
 */
export async function authedFetch(path: string, init: Omit<Init, "token"> = {}): Promise<Response> {
  const { accessToken, refreshToken } = await readSession();
  const unauthorized = () => Response.json({ error: "Unauthorized" }, { status: 401 });

  let token = accessToken;
  if (!token) {
    const tokens = refreshToken ? await refreshSession(refreshToken) : null;
    if (!tokens) {
      await clearSession();
      return unauthorized();
    }
    token = tokens.accessToken;
  }

  const res = await backendFetch(path, { ...init, token });
  if (res.status !== 401 || !refreshToken) return res;

  const tokens = await refreshSession(refreshToken);
  if (!tokens) {
    await clearSession();
    return res;
  }
  return backendFetch(path, { ...init, token: tokens.accessToken });
}
