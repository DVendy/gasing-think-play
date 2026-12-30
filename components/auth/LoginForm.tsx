"use client";

import Link from "next/link";
import { useState } from "react";
import { useAuth } from "@/lib/auth/store";
import { Field, PasswordField, primaryButton } from "./fields";

/** Where to go after login: the page the guard sent us from (?next=), if it is a local path */
function redirectTarget() {
  const next = new URLSearchParams(window.location.search).get("next");
  return next && next.startsWith("/") && !next.startsWith("//") ? next : "/";
}

export default function LoginForm() {
  const login = useAuth((s) => s.login);
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  return (
    <form
      className="space-y-5"
      onSubmit={async (e) => {
        e.preventDefault();
        setError(null);
        setSubmitting(true);
        const result = await login(form.email, form.password);
        setSubmitting(false);
        if (result) return setError(result);
        // Start a fresh request so proxy checks the session cookie set by login,
        // instead of reusing an anonymous prefetch redirect from the router cache.
        window.location.replace(redirectTarget());
      }}
    >
      <Field
        label="Email"
        type="email"
        required
        placeholder="saya@email.com"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <PasswordField
        label="Kata Sandi"
        required
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />
      <div className="flex items-center justify-between text-xs">
        <label className="flex items-center gap-2">
          <input type="checkbox" className="size-4 accent-[#12ad3c]" /> Ingat
          saya
        </label>
        <a href="#" className="font-bold text-[#12ad3c]">
          Lupa kata sandi?
        </a>
      </div>
      {error && (
        <p role="alert" className="text-sm text-orange-600">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={submitting}
        className={`${primaryButton} w-full`}
      >
        {submitting ? "Memproses…" : "Masuk"}
      </button>
      <p className="text-center text-xs text-slate-500">
        Belum punya akun?{" "}
        <Link href="/register" className="font-bold text-[#12ad3c] underline">
          Daftar
        </Link>
      </p>
    </form>
  );
}
