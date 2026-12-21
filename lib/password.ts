export const passwordRules = [
  { label: "Minimal 10 karakter", test: (v: string) => v.length >= 10 },
  { label: "Minimal 1 huruf kapital", test: (v: string) => /[A-Z]/.test(v) },
  { label: "Minimal 1 angka", test: (v: string) => /\d/.test(v) },
  { label: "Minimal 1 karakter spesial", test: (v: string) => /[^A-Za-z0-9]/.test(v) },
];

export const isStrongPassword = (v: string) => passwordRules.every((r) => r.test(v));
