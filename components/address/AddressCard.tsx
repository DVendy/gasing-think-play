"use client";

import { useEffect, useRef, useState } from "react";
import { formatAddress, type Address } from "@/lib/address-store";

type Props = {
  address: Address;
  onEdit: () => void;
  onDelete: () => void;
  onMakePrimary: () => void;
};

export default function AddressCard({
  address: a,
  onEdit,
  onDelete,
  onMakePrimary,
}: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (
        e instanceof KeyboardEvent
          ? e.key === "Escape"
          : !ref.current?.contains(e.target as Node)
      )
        setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  const run = (fn: () => void) => () => {
    setOpen(false);
    fn();
  };
  const item =
    "block w-full px-4 py-2.5 text-left text-sm hover:text-white hover:bg-[#12ad3c] rounded-full";

  return (
    <li
      className={`rounded-2xl border p-6 ${a.isPrimary ? "border-[#12ad3c]" : "border-slate-200"}`}
    >
      <div className="flex items-center justify-between">
        <h3 className="font-bold">{a.label}</h3>
        <div ref={ref} className="relative">
          <button
            type="button"
            aria-label="Menu alamat"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className={`px-2 text-xl leading-none font-bold ${a.isPrimary ? "text-[#12ad3c]" : ""}`}
          >
            •••
          </button>
          {open && (
            <div
              role="menu"
              className="absolute top-full right-0 z-20 mt-2 w-40 rounded-xl bg-white p-2 shadow-xl ring-1 ring-slate-100"
            >
              {!a.isPrimary && (
                <button
                  type="button"
                  role="menuitem"
                  onClick={run(onMakePrimary)}
                  className={item}
                >
                  Jadikan Utama
                </button>
              )}
              <button
                type="button"
                role="menuitem"
                onClick={run(onEdit)}
                className={item}
              >
                Ubah Alamat
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={run(onDelete)}
                className={item}
              >
                Hapus
              </button>
            </div>
          )}
        </div>
      </div>
      <p className="mt-4 font-semibold">{a.recipient}</p>
      <p className="text-xs text-slate-500">{a.whatsapp}</p>
      <p className="mt-2 text-sm leading-relaxed">{formatAddress(a)}</p>
      {a.note && (
        <p className="mt-2 text-xs text-slate-500">Catatan: {a.note}</p>
      )}
    </li>
  );
}
