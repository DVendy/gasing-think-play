"use client";

import { useState } from "react";
import QuantityStepper from "@/components/cart/QuantityStepper";

export default function PurchasePanel() {
  const [qty, setQty] = useState(1);
  const [message, setMessage] = useState("");

  return (
    <div>
      <p className="mb-2 text-sm font-semibold">Jumlah</p>
      <QuantityStepper value={qty} onChange={(n) => setQty(Math.max(1, n))} />
      <div className="mt-4 flex gap-3">
        <button
          type="button"
          onClick={() => setMessage(`${qty} barang ditambahkan ke keranjang`)}
          className="flex-1 rounded-full bg-[#12ad3c] hover:bg-[#12ad3c]/90 transition-all py-3 text-sm font-bold text-white"
        >
          Tambah ke Keranjang
        </button>
        <button
          type="button"
          className="rounded-full border border-[#12ad3c] px-6 text-sm font-bold text-[#12ad3c] hover:bg-slate-100 transition-all"
        >
          Beli Sekarang
        </button>
      </div>
      <p role="status" className="mt-2 text-sm text-[#12ad3c]">
        {message}
      </p>
    </div>
  );
}
