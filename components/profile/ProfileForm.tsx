"use client";

import { Info } from "lucide-react";
import { useState } from "react";
import { primaryButton, inputClass } from "@/components/auth/fields";
import type { User } from "@/lib/auth/types";
import ChangePasswordDialog from "./ChangePasswordDialog";
import DeleteAccountDialog from "./DeleteAccountDialog";

export default function ProfileForm({ user }: { user: User }) {
  const [dialog, setDialog] = useState<"password" | "delete" | null>(null);
  const label = "block text-xs font-semibold";
  const field = `${inputClass} border-slate-200 bg-white text-slate-600`;

  // Name, email and phone come from GET /profile/me. They are read-only until the update endpoint exists.
  return (
    <form
      className="space-y-5 rounded-2xl border border-slate-200 p-8 max-w-[876px]"
      onSubmit={(e) => e.preventDefault()}
    >
      <label className={label}>
        Nama Lengkap
        <input readOnly value={user.name} className={field} />
      </label>
      <label className={label}>
        Email
        <input readOnly value={user.email} className={field} />
      </label>
      <div>
        <p className={label}>Kata Sandi</p>
        <button
          type="button"
          onClick={() => setDialog("password")}
          className="mt-2 rounded-full border border-slate-300 px-4 py-2 text-xs font-bold"
        >
          Ubah Kata Sandi
        </button>
      </div>
      <label className={label}>
        <span className="flex items-center gap-1">
          Nomor WhatsApp{" "}
          <Info
            className="size-3.5 text-slate-500"
            aria-label="Digunakan agar kami mudah menghubungi kamu"
          />
        </span>
        <input readOnly type="tel" value={user.phone} className={field} />
      </label>
      <div className="flex items-center justify-end gap-6 pt-3">
        <button
          type="button"
          onClick={() => setDialog("delete")}
          className="text-sm font-bold text-orange-600 underline"
        >
          Hapus Akun
        </button>
        <button
          type="submit"
          disabled
          title="Segera hadir"
          className={`px-8 ${primaryButton}`}
        >
          Simpan Perubahan
        </button>
      </div>
      <ChangePasswordDialog
        open={dialog === "password"}
        onClose={() => setDialog(null)}
      />
      <DeleteAccountDialog
        open={dialog === "delete"}
        onClose={() => setDialog(null)}
        email={user.email}
      />
    </form>
  );
}
