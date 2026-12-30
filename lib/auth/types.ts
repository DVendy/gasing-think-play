export type AuthTokens = {
  accessToken: string;
  refreshToken: string;
  tokenType: string; // "Bearer"
  expiresIn: string; // "2h"
  sessionType: string; // "full"
  additionalInfo: unknown;
};

export type ApiTime = {
  unix: number;
  utc: { raw: string; iso: string; formatted: string };
  local: { raw: string; iso: string; formatted: string };
};

/** GET /profile/me, as the backend returns it */
export type BackendProfile = {
  id: string;
  email: string;
  mobilePhoneNo: string;
  name: string;
  confirmedAt: ApiTime | null;
  createdAt: ApiTime;
  updatedAt: ApiTime;
  superAdmin: boolean;
  capabilities: string[];
};

/** What the UI works with */
export type User = {
  id: string;
  name: string;
  email: string;
  phone: string;
};

export const toUser = (p: BackendProfile): User => ({ id: p.id, name: p.name, email: p.email, phone: p.mobilePhoneNo });
