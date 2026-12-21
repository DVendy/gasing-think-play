import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";

// MOCK ONLY: passwords are kept in plain text in localStorage. Replace with a real API later.
export type Account = { name: string; email: string; whatsapp: string; password: string };

type AuthState = {
  accounts: Account[];
  currentEmail: string | null;
  register: (account: Account) => string | null;
  login: (email: string, password: string) => string | null;
  logout: () => void;
  updateProfile: (data: Pick<Account, "name" | "whatsapp">) => void;
  changePassword: (oldPassword: string, newPassword: string) => string | null;
  deleteAccount: () => void;
};

const demo: Account = { name: "Rina Wijaya", email: "rina@email.com", whatsapp: "0812 3456 7890", password: "Password1!" };
const same = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();

export const useAuth = create<AuthState>()(
  persist(
    (set, get) => ({
      accounts: [demo],
      currentEmail: null,
      register: (account) => {
        if (get().accounts.some((a) => same(a.email, account.email))) return "Email sudah terdaftar.";
        set({ accounts: [...get().accounts, account], currentEmail: account.email });
        return null;
      },
      login: (email, password) => {
        const found = get().accounts.find((a) => same(a.email, email) && a.password === password);
        if (!found) return "Email atau kata sandi salah.";
        set({ currentEmail: found.email });
        return null;
      },
      logout: () => set({ currentEmail: null }),
      updateProfile: (data) =>
        set({ accounts: get().accounts.map((a) => (a.email === get().currentEmail ? { ...a, ...data } : a)) }),
      changePassword: (oldPassword, newPassword) => {
        const me = get().accounts.find((a) => a.email === get().currentEmail);
        if (!me || me.password !== oldPassword) return "Kata sandi lama salah.";
        set({ accounts: get().accounts.map((a) => (a === me ? { ...a, password: newPassword } : a)) });
        return null;
      },
      deleteAccount: () =>
        set({ accounts: get().accounts.filter((a) => a.email !== get().currentEmail), currentEmail: null }),
    }),
    { name: "gasing-auth" },
  ),
);

export const useCurrentUser = () => useAuth((s) => s.accounts.find((a) => a.email === s.currentEmail) ?? null);

/** false on the server and during hydration, so persisted state never causes a mismatch */
export const useHydrated = () => useSyncExternalStore(() => () => {}, () => true, () => false);
