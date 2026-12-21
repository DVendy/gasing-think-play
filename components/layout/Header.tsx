"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useCurrentUser, useHydrated } from "@/lib/auth-store";

const links = [
  { label: "Beranda", href: "/" },
  { label: "Katalog", href: "/katalog" },
  { label: "Kontak Kami", href: "/kontak" },
];

export default function Header({ cartCount = 0 }: { cartCount?: number }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const hydrated = useHydrated();
  const user = useCurrentUser();

  return (
    <header
      className={`${pathname !== "/" ? "sticky top-0 z-40 " : ""}${["/", "/login", "/register"].includes(pathname) ? "bg-[#fdf9f2]" : pathname === "/checkout" ? "bg-[#F8F9FF]" : "bg-white"}`}
    >
      <div className="mx-auto flex max-w-[1184px] flex-wrap items-center justify-between gap-y-4 px-6 py-4">
        <Link href="/" className="flex items-center gap-3 font-bold uppercase">
          <Image
            src="/assets/logo-gasing-think-play.png"
            alt=""
            width={40}
            height={44}
          />
          <span className="text-sm sm:text-base">Gasing Think &amp; Play</span>
        </Link>

        <button
          type="button"
          className="text-sm font-semibold md:hidden"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          Menu
        </button>

        <nav
          className={`${open ? "flex" : "hidden"} order-last w-full flex-col gap-4 md:order-none md:flex md:w-auto md:flex-row md:gap-9`}
        >
          {links.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className={`w-fit border-b-2 py-1 text-sm ${pathname === href ? "border-[#12ad3c] font-bold text-[#12ad3c]" : "border-transparent hover:text-[#12ad3c]"}`}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4 text-sm font-bold">
          <Link
            href="/keranjang"
            aria-label={`Keranjang, ${cartCount} barang`}
            className="relative mr-3"
          >
            <Image src="/assets/icon-cart.svg" alt="" width={22} height={22} />
            {cartCount > 0 && (
              <span className="absolute -top-3 -right-3 grid size-4 place-items-center rounded-full bg-[#12ad3c] text-[10px] text-white">
                {cartCount}
              </span>
            )}
          </Link>
          {hydrated && user ? (
            <Link href="/profile" className="flex items-center gap-3">
              <Image
                src="/assets/auth/user.png"
                alt=""
                width={50}
                height={50}
                className="rounded-full"
              />
              Hai, {user.name.split(" ")[0]}!
            </Link>
          ) : (
            <>
              {/* WIP */}
              <Link href="#">Masuk</Link>
              <Link
                href="#"
                className="rounded-full bg-[#12ad3c] px-5 py-2.5 text-white hover:bg-[#0e9433]"
              >
                Daftar
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
