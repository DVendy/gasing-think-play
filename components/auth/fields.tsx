"use client";

import { Check, Circle, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { passwordRules } from "@/lib/password";

export const inputClass = "mt-2 w-full rounded-xl border border-transparent bg-slate-100 px-4 py-3.5 text-sm font-normal outline-none focus:border-[#12ad3c]";
export const primaryButton = "w-full rounded-full bg-[#12ad3c] py-3.5 text-sm font-bold text-white hover:bg-[#0e9433] disabled:opacity-40";

export function Field({ label, ...props }: { label: string } & React.ComponentProps<"input">) {
  return (
    <label className="block text-sm font-semibold">
      {label}
      <input {...props} className={`${inputClass} ${props.className ?? ""}`} />
    </label>
  );
}

export function PasswordField({ label, className = "", ...props }: { label: string } & React.ComponentProps<"input">) {
  const [show, setShow] = useState(false);
  return (
    <label className="block text-sm font-semibold">
      {label}
      <span className="relative block">
        <input {...props} type={show ? "text" : "password"} className={`${inputClass} pr-12 ${className}`} />
        <button type="button" aria-label={show ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"} onClick={() => setShow(!show)} className="absolute top-1/2 right-4 mt-1 -translate-y-1/2 text-slate-500">
          {show ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
        </button>
      </span>
    </label>
  );
}

export function PasswordRules({ value }: { value: string }) {
  return (
    <ul className="space-y-1.5 text-xs text-slate-500">
      {passwordRules.map((r) => {
        const ok = r.test(value);
        return (
          <li key={r.label} className="flex items-center gap-2">
            <span className={`grid size-4 place-items-center rounded-full border ${ok ? "border-[#12ad3c] bg-[#12ad3c] text-white" : "border-slate-400"}`}>
              {ok ? <Check className="size-3" /> : <Circle className="size-0" />}
            </span>
            {r.label}
          </li>
        );
      })}
    </ul>
  );
}
