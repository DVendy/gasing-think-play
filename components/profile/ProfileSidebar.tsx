"use client";

import { LogOut } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth, type Account } from "@/lib/auth-store";

export default function ProfileSidebar({ user }: { user: Account }) {
  const router = useRouter();
  const logout = useAuth((s) => s.logout);
  const item = "block rounded-full px-4 py-3 text-sm font-semibold hover:bg-slate-100";

  return (
    <aside className="space-y-4">
      <div className="rounded-2xl border border-slate-200">
        <div className="flex items-center gap-3 border-b border-slate-200 p-6">
          <Image src="/assets/auth/avatar.png" alt="" width={50} height={50} className="rounded-full" />
          <div className="min-w-0">
            <p className="font-semibold">{user.name}</p>
            <p className="truncate text-xs text-slate-500">{user.email}</p>
          </div>
        </div>
        <nav className="space-y-1 p-3">
          <Link href="/profile" aria-current="page" className="block rounded-full bg-[#141834] px-4 py-3 text-sm font-semibold text-white">Profil</Link>
          <a href="#" className={item}>Alamat</a>
          <a href="#" className={item}>Pesanan Saya</a>
        </nav>
      </div>
      <button type="button" onClick={() => { logout(); router.push("/login"); }} className="flex w-full items-center gap-3 rounded-2xl border border-slate-200 p-6 text-sm font-semibold text-orange-600">
        <LogOut className="size-5" /> Keluar
      </button>
    </aside>
  );
}
