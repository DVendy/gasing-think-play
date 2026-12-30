import { cookies } from "next/headers";
import { ACCESS_COOKIE, REFRESH_COOKIE, REFRESH_MAX_AGE } from "./config";
import type { AuthTokens } from "./types";

/** "2h" -> 7200. Falls back to 1 hour when the format is unknown. */
export function parseExpiresIn(value: string): number {
  const m = /^(\d+)\s*([smhd])$/.exec(value.trim());
  if (!m) return 3600;
  return Number(m[1]) * { s: 1, m: 60, h: 3600, d: 86400 }[m[2] as "s" | "m" | "h" | "d"];
}

const base = { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/" } as const;

/** Route Handlers only: stores both tokens in httpOnly cookies (invisible to browser JS). */
export async function saveSession(tokens: AuthTokens) {
  const store = await cookies();
  store.set(ACCESS_COOKIE, tokens.accessToken, { ...base, maxAge: parseExpiresIn(tokens.expiresIn) });
  store.set(REFRESH_COOKIE, tokens.refreshToken, { ...base, maxAge: REFRESH_MAX_AGE });
}

export async function readSession() {
  const store = await cookies();
  return { accessToken: store.get(ACCESS_COOKIE)?.value, refreshToken: store.get(REFRESH_COOKIE)?.value };
}

export async function clearSession() {
  const store = await cookies();
  store.delete(ACCESS_COOKIE);
  store.delete(REFRESH_COOKIE);
}
