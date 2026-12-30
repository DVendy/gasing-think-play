"use client";

import { BadgeCheck, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { useCurrentUser, useHydrated } from "@/lib/auth/store";
import { formatRupiah, products } from "@/lib/products";
import QuantityStepper from "./QuantityStepper";

const memberPerks = [
  "Kumpulkan poin & dapatkan voucher eksklusif",
  "Proses pemesanan lebih praktis dengan menyimpan alamat",
  "Akses riwayat pembelian",
];

export const initialCartItems = [1, 2, 9, 99, 1, 1].map((qty, i) => ({
  ...products[i],
  qty,
  selected: [0, 2, 3].includes(i),
}));

export default function Cart() {
  const router = useRouter();
  const hydrated = useHydrated();
  const user = useCurrentUser();
  const [items, setItems] = useState(initialCartItems);
  const [showCheckoutDialog, setShowCheckoutDialog] = useState(false);
  const chosen = items.filter((i) => i.selected);
  const count = chosen.reduce((n, i) => n + i.qty, 0);
  const total = chosen.reduce((n, i) => n + i.qty * i.price, 0);
  const patch = (
    id: number,
    change: Partial<(typeof initialCartItems)[number]>,
  ) => setItems(items.map((i) => (i.id === id ? { ...i, ...change } : i)));

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_18rem]">
      <ul className="divide-y divide-slate-200 rounded-2xl border border-slate-200 px-4">
        {items.map((item) => (
          <li key={item.id} className="flex flex-wrap items-center gap-4 py-6">
            <label className="relative grid size-5 shrink-0 cursor-pointer place-items-center">
              <input
                type="checkbox"
                aria-label={`Pilih ${item.name}`}
                checked={item.selected}
                onChange={() => patch(item.id, { selected: !item.selected })}
                className="peer size-5 appearance-none rounded border border-slate-300 bg-white checked:border-[#12ad3c] checked:bg-[#12ad3c]"
              />
              <Check className="pointer-events-none absolute size-4 stroke-[3] text-white opacity-0 peer-checked:opacity-100" />
            </label>
            <Image src={item.image} alt="" width={80} height={60} />
            <div className="min-w-40 flex-1">
              <h2 className="font-semibold leading-tight">
                {item.name}
              </h2>
              <p className="mt-2 text-sm">{formatRupiah(item.price)}</p>
            </div>
            <QuantityStepper
              value={item.qty}
              onChange={(qty) => patch(item.id, { qty: Math.max(1, qty) })}
              onRemove={() => setItems(items.filter((i) => i.id !== item.id))}
            />
          </li>
        ))}
        {!items.length && (
          <li className="py-12 text-center text-slate-500">
            Keranjang masih kosong.
          </li>
        )}
      </ul>
      <aside className="rounded-2xl bg-slate-50 p-4">
        <h2 className="font-bold">Ringkasan Pesanan</h2>
        <p className="my-4 flex flex-wrap justify-between gap-2 text-sm">
          Subtotal ({count} barang){" "}
          <strong className="text-base">{formatRupiah(total)}</strong>
        </p>
        <button
          type="button"
          disabled={!count}
          onClick={() => {
            if (hydrated && user) router.push("/checkout");
            else setShowCheckoutDialog(true);
          }}
          className="w-full rounded-full bg-[#12ad3c] hover:bg-[#0e9433] transition-all py-3 text-sm font-bold text-white disabled:opacity-40"
        >
          Beli
        </button>
      </aside>

      <Dialog open={showCheckoutDialog} onOpenChange={setShowCheckoutDialog}>
        <DialogContent className="rounded-3xl p-8 sm:max-w-lg!">
          <DialogTitle className="text-2xl font-bold text-slate-900">
            Lanjut ke Pembayaran
          </DialogTitle>
          <div className="mt-2 space-y-3">
            <p className="text-sm font-bold text-slate-900">
              Dapatkan keuntungan eksklusif dengan menjadi member:
            </p>
            <ul className="space-y-2.5 text-sm text-slate-600">
              {memberPerks.map((perk) => (
                <li key={perk} className="flex items-center gap-2.5">
                  <BadgeCheck className="size-5 shrink-0 text-[#12ad3c]" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-4 space-y-3">
            <Link
              href="/checkout"
              className="block w-full rounded-full bg-[#12ad3c] py-3 text-center text-sm font-bold text-white hover:bg-[#0e9433] transition-all"
            >
              Lanjut Sebagai Tamu
            </Link>
            <Link
              href="/login"
              className="block w-full rounded-full border border-[#12ad3c] py-3 text-center text-sm font-bold text-[#12ad3c] hover:bg-[#f4fbf6]"
            >
              Masuk
            </Link>
          </div>
          <div className="my-2 flex items-center gap-3 text-xs text-slate-400">
            <span className="h-px flex-1 bg-slate-200" />
            <span>atau</span>
            <span className="h-px flex-1 bg-slate-200" />
          </div>
          <Link
            href="/register"
            className="block text-center text-sm font-bold text-[#12ad3c] underline underline-offset-4 hover:text-[#0e9433]"
          >
            Daftar Jadi Member
          </Link>
        </DialogContent>
      </Dialog>
    </div>
  );
}
