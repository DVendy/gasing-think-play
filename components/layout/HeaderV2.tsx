"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useCurrentUser, useHydrated } from "@/lib/auth/store";

const links = [
  { label: "Beranda", href: "/" },
  { label: "Katalog", href: "/katalog" },
  { label: "Kontak Kami", href: "/kontak" },
];

const popMarkup =
  '<svg class="pop" viewBox="0 0 24 24" style="--x:-1.04;--y:-.44;--q:-20deg;--w:0ms" aria-hidden="true"><path fill="#fe6675" d="M12 21C5 15.5 2 12 2 8a5 5 0 0 1 10-1.500A5 5 0 0 1 22 8c0 4-3 7.500-10 13z"/></svg><svg class="pop" viewBox="0 0 24 24" style="--x:.08;--y:-.59;--q:36deg;--w:40ms" aria-hidden="true"><path fill="#ffcb34" d="M12 1l3 7 8 .7-6 5.200 1.800 7.600L12 17.500 5.200 21.500 7 13.900 1 8.700 9 8z"/></svg><svg class="pop" viewBox="0 0 24 24" style="--x:1.08;--y:-.38;--q:50deg;--w:80ms" aria-hidden="true"><g fill="#49a3fe"><circle cx="12" cy="6" r="5"/><circle cx="18" cy="12" r="5"/><circle cx="12" cy="18" r="5"/><circle cx="6" cy="12" r="5"/><circle cx="12" cy="12" r="5"/></g></svg><svg class="pop" viewBox="0 0 24 24" style="--x:-.66;--y:.63;--q:60deg;--w:60ms" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4" fill="#c48bff"/></svg><svg class="pop" viewBox="0 0 24 24" style="--x:.74;--y:.63;--q:-40deg;--w:20ms" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="#ff8a3d"/></svg>';

export default function HeaderV2({ cartCount = 0 }: { cartCount?: number }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const hydrated = useHydrated();
  const user = useCurrentUser();

  return (
    <header className="top" id="top">
      <div className="top-in">
        <Link className="logo" href="/" aria-label="Gasing Think & Play">
          <Image src="/assets/home/logo.svg" alt="" width={196} height={65} />
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Tutup" : "Menu"}
        </button>
        <nav
          id="primary-navigation"
          className={`nav${open ? " mobile-open" : ""}`}
          aria-label="Utama"
        >
          {links.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className={pathname === href ? "on" : ""}
              aria-current={pathname === href ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              <span data-t={label}>{label}</span>
            </Link>
          ))}
        </nav>
        <div className="acts">
          <Link
            className="cart"
            href="/keranjang"
            aria-label={`Keranjang, ${cartCount} barang`}
          >
            <Image src="/assets/home/cart.svg" alt="" width={32} height={32} />
            {cartCount > 0 && <b>{cartCount}</b>}
          </Link>
          {hydrated && user ? (
            <Link className="login flex items-center gap-4" href="/profile" prefetch={false}>
              <Image
                src="/assets/auth/user.png"
                alt=""
                width={40}
                height={40}
                className="rounded-full"
              />
              Hai, {user.name.split(" ")[0]}!
            </Link>
          ) : (
            <>
              <Link className="login" href="/login">
                Masuk
              </Link>
              <Link
                className="btn flex items-center justify-center"
                href="/register"
              >
                Daftar
                <span
                  dangerouslySetInnerHTML={{ __html: popMarkup }}
                  className="absolute"
                />
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
