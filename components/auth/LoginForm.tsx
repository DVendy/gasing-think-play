"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/lib/auth-store";
import { Field, PasswordField, primaryButton } from "./fields";

export default function LoginForm() {
  const router = useRouter();
  const login = useAuth((s) => s.login);
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState<string | null>(null);

  return (
    <form
      className="space-y-5"
      onSubmit={(e) => {
        e.preventDefault();
        const result = login(form.email, form.password);
        if (result) setError(result);
        else router.push("/");
      }}
    >
      <Field label="Email" type="email" required placeholder="saya@email.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <PasswordField label="Kata Sandi" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
      <div className="flex items-center justify-between text-xs">
        <label className="flex items-center gap-2"><input type="checkbox" className="size-4 accent-[#12ad3c]" /> Ingat saya</label>
        <a href="#" className="font-bold text-[#12ad3c]">Lupa kata sandi?</a>
      </div>
      {error && <p role="alert" className="text-sm text-orange-600">{error}</p>}
      <button type="submit" className={`${primaryButton} w-full`}>Masuk</button>
      <p className="text-center text-xs text-slate-500">Belum punya akun? <Link href="/register" className="font-bold text-[#12ad3c] underline">Daftar</Link></p>
      <p className="text-center text-xs text-slate-400">Demo: rina@email.com / Password1!</p>
    </form>
  );
}
