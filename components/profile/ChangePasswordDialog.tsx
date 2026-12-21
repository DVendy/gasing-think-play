"use client";

import { useState } from "react";
import { PasswordField, PasswordRules } from "@/components/auth/fields";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { useAuth } from "@/lib/auth-store";
import { isStrongPassword } from "@/lib/password";

const empty = { old: "", next: "", confirm: "" };

export default function ChangePasswordDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const changePassword = useAuth((s) => s.changePassword);
  const [form, setForm] = useState(empty);
  const [error, setError] = useState<string | null>(null);
  const valid = form.old !== "" && isStrongPassword(form.next) && form.next === form.confirm;
  const set = (key: keyof typeof empty) => (e: { target: { value: string } }) => setForm({ ...form, [key]: e.target.value });
  const close = () => { setForm(empty); setError(null); onClose(); };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && close()}>
      <DialogContent className="rounded-3xl p-8 sm:max-w-lg!">
        <DialogTitle className="text-2xl font-bold">Ubah Kata Sandi</DialogTitle>
        {/* a plain <div>, not a <form>: this dialog lives inside the profile form */}
        <div className="mt-4 space-y-4">
          <PasswordField label="Kata Sandi Lama" value={form.old} onChange={set("old")} className="bg-white border-slate-300" />
          <PasswordField label="Kata Sandi Baru" value={form.next} onChange={set("next")} className="bg-white border-slate-300" />
          <PasswordRules value={form.next} />
          <PasswordField label="Konfirmasi Sandi Baru" value={form.confirm} onChange={set("confirm")} className="bg-white border-slate-300" />
          {error && <p role="alert" className="text-sm text-orange-600">{error}</p>}
          <div className="grid grid-cols-2 gap-4 pt-2">
            <button type="button" onClick={close} className="rounded-full border border-slate-300 py-3 text-sm font-bold">Batal</button>
            <button type="button" disabled={!valid} onClick={() => { const r = changePassword(form.old, form.next); if (r) setError(r); else close(); }} className="rounded-full bg-[#12ad3c] py-3 text-sm font-bold text-white disabled:opacity-40">Ubah</button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
