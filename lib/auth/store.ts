import { create } from "zustand";
import type { User } from "./types";

type Status = "loading" | "authenticated" | "unauthenticated";

type AuthState = {
  user: User | null;
  status: Status;
  /** Asks the server who is signed in (the tokens live in httpOnly cookies) */
  load: () => Promise<void>;
  /** Returns an error message, or null on success */
  login: (email: string, password: string) => Promise<string | null>;
  logout: () => Promise<void>;
};

export const useAuth = create<AuthState>()((set, get) => ({
  user: null,
  status: "loading",

  load: async () => {
    try {
      const res = await fetch("/api/auth/me", { cache: "no-store" });
      if (!res.ok) throw new Error();
      set({ user: (await res.json()) as User, status: "authenticated" });
    } catch {
      set({ user: null, status: "unauthenticated" });
    }
  },

  login: async (email, password) => {
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) return ((await res.json().catch(() => null)) as { error?: string } | null)?.error ?? "Gagal masuk. Coba lagi.";
      await get().load();
      return get().user ? null : "Berhasil masuk, tetapi profil gagal dimuat.";
    } catch {
      return "Tidak dapat terhubung ke server.";
    }
  },

  logout: async () => {
    await fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
    set({ user: null, status: "unauthenticated" });
  },
}));

export const useCurrentUser = () => useAuth((s) => s.user);
/** true once we know whether someone is signed in (use it to avoid a logged-out flash) */
export const useHydrated = () => useAuth((s) => s.status !== "loading");
