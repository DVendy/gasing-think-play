import { NextResponse, type NextRequest } from "next/server";
import { ACCESS_COOKIE, GUEST_ONLY_PATHS, LOGIN_PATH, PROTECTED_PREFIXES, REFRESH_COOKIE } from "@/lib/auth/config";

/**
 * Optimistic route guard: only checks that a session cookie exists.
 * The real check happens in the API routes (the backend rejects bad tokens).
 * A refresh token alone counts as a session, because the access token expires first.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const hasSession = request.cookies.has(ACCESS_COOKIE) || request.cookies.has(REFRESH_COOKIE);

  if (hasSession && GUEST_ONLY_PATHS.includes(pathname)) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  const isProtected = PROTECTED_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`));
  if (isProtected && !hasSession) {
    const url = new URL(LOGIN_PATH, request.url);
    url.searchParams.set("next", pathname + search);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

// matcher values must be constants, so keep this in sync with lib/auth/config.ts
export const config = {
  matcher: ["/profile/:path*", "/checkout/:path*", "/payment/:path*", "/login", "/register"],
};
