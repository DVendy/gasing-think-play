export const ACCESS_COOKIE = "gtp_access_token";
export const REFRESH_COOKIE = "gtp_refresh_token";

/** The backend does not say how long a refresh token lives, so this is our own cookie lifetime. */
export const REFRESH_MAX_AGE = 60 * 60 * 24 * 30;

// Route guard (see proxy.ts). A path matches itself and everything below it.
export const PROTECTED_PREFIXES = ["/profile", "/checkout", "/payment"];
export const GUEST_ONLY_PATHS = ["/login", "/register"];
export const LOGIN_PATH = "/login";
