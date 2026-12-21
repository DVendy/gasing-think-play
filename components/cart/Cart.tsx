"use client";

import { Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { formatRupiah, products } from "@/lib/products";
import QuantityStepper from "./QuantityStepper";

export const initialCartItems = [1, 2, 9, 99, 1, 1].map((qty, i) => ({
  ...products[i],
  qty,
  selected: [0, 2, 3].includes(i),
}));

export default function Cart() {
  const [items, setItems] = useState(initialCartItems);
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
              <h2 className="max-w-60 font-semibold leading-tight">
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
        {count ? (
          // WIP
          <Link
            href="#"
            className="block w-full rounded-full bg-[#12ad3c] py-3 text-center text-sm font-bold text-white"
          >
            Beli
          </Link>
        ) : (
          <button
            type="button"
            disabled
            className="w-full rounded-full bg-[#12ad3c] py-3 text-sm font-bold text-white opacity-40"
          >
            Beli
          </button>
        )}
      </aside>
    </div>
  );
}
