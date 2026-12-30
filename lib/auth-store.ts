import { create } from "zustand";
import { persist } from "zustand/middleware";

// LEGACY MOCK: the session now lives in lib/auth/. Still used by register, change password and
// delete account until those are connected to the backend.
// MOCK ONLY: passwords are kept in plain text in localStorage. Replace with a real API later.
export type Account = { name: string; email: string; whatsapp: string; password: string };

type AuthState = {
  accounts: Account[];
  currentEmail: string | null;
  register: (account: Account) => string | null;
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

