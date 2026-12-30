"use client";

import { LogOut } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth/store";
import type { User } from "@/lib/auth/types";

export default function ProfileSidebar({ user, active }: { user: User; active: "profile" | "address" | "orders" }) {
  const router = useRouter();
  const logout = useAuth((s) => s.logout);
  const item = (on: boolean) => `block rounded-lg px-4 py-3 text-sm font-semibold ${on ? "bg-[#141834] text-white" : "hover:bg-slate-100"}`;

  return (
    <aside className="space-y-4">
      <div className="rounded-2xl border border-slate-200">
        <div className="flex items-center gap-3 border-b border-slate-200 p-6">
          <Image src="/assets/auth/user.png" alt="" width={50} height={50} className="rounded-full" />
          <div className="min-w-0">
            <p className="font-semibold">{user.name}</p>
            <p className="truncate text-xs text-slate-500">{user.email}</p>
          </div>
        </div>
        <nav className="space-y-1 p-3">
          <Link href="/profile" prefetch={false} aria-current={active === "profile" ? "page" : undefined} className={item(active === "profile")}>Profil</Link>
          <Link href="/profile/address" prefetch={false} aria-current={active === "address" ? "page" : undefined} className={item(active === "address")}>Alamat</Link>
          <Link href="/profile/orders" prefetch={false} aria-current={active === "orders" ? "page" : undefined} className={item(active === "orders")}>Pesanan Saya</Link>
        </nav>
      </div>
      <button type="button" onClick={async () => { await logout(); router.replace("/login"); }} className="flex w-full items-center gap-3 rounded-2xl border border-slate-200 p-6 text-sm font-semibold text-orange-600">
        <LogOut className="size-5" /> Keluar
      </button>
    </aside>
  );
}
