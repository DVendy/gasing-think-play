"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/lib/auth-store";
import { isStrongPassword } from "@/lib/password";
import { Field, PasswordField, PasswordRules, primaryButton } from "./fields";

export default function RegisterForm() {
  const router = useRouter();
  const register = useAuth((s) => s.register);
  const [form, setForm] = useState({ name: "", email: "", whatsapp: "", password: "", confirm: "" });
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const set = (key: keyof typeof form) => (e: { target: { value: string } }) => setForm({ ...form, [key]: e.target.value });
  const mismatch = form.confirm !== "" && form.confirm !== form.password;
  const valid = isStrongPassword(form.password) && form.password === form.confirm && agree;

  return (
    <form
      className="space-y-5"
      onSubmit={(e) => {
        e.preventDefault();
        const result = register({ name: form.name.trim(), email: form.email.trim(), whatsapp: form.whatsapp.trim(), password: form.password });
        if (result) setError(result);
        else router.push("/");
      }}
    >
      <Field label="Nama Lengkap" required placeholder="Nama lengkapmu" value={form.name} onChange={set("name")} />
      <Field label="Email" type="email" required placeholder="saya@email.com" value={form.email} onChange={set("email")} />
      <Field label="Nomor WhatsApp" type="tel" required placeholder="08…" value={form.whatsapp} onChange={set("whatsapp")} />
      <PasswordField label="Kata Sandi" required value={form.password} onChange={set("password")} />
      <PasswordField label="Konfirmasi Kata Sandi" required value={form.confirm} onChange={set("confirm")} aria-invalid={mismatch} />
      {mismatch && <p role="alert" className="text-xs text-orange-600">Konfirmasi kata sandi tidak sama.</p>}
      <PasswordRules value={form.password} />
      <label className="flex items-start gap-3 text-xs">
        <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-0.5 size-4 accent-[#12ad3c]" />
        <span>Saya setuju dengan <Link href="/terms-of-service" target="_blank" className="font-semibold text-[#12ad3c]">Syarat Layanan</Link> dan <Link href="/privacy-policy" target="_blank" className="font-semibold text-[#12ad3c]">Kebijakan Privasi</Link> Gasing Think &amp; Play.</span>
      </label>
      {error && <p role="alert" className="text-sm text-orange-600">{error}</p>}
      <button type="submit" disabled={!valid} className={`${primaryButton} w-full`}>Daftar</button>
      <p className="text-center text-xs text-slate-500">Sudah punya akun? <Link href="/login" className="font-bold text-[#12ad3c] underline">Masuk</Link></p>
    </form>
  );
}
