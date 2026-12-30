"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function Description({ paragraphs }: { paragraphs: string[] }) {
  const [open, setOpen] = useState(false);

  return (
    <section className="mt-12">
      <h2 className="mb-2 text-lg font-bold">Deskripsi</h2>
      <div
        className={`relative space-y-4 text-lg leading-loose text-slate-600 ${open ? "" : "max-h-screen overflow-hidden"}`}
      >
        {paragraphs.map((text, i) => (
          <p key={i}>{text}</p>
        ))}
        {!open && (
          <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-white" />
        )}
      </div>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="mt-3 flex items-center gap-1 text-sm font-bold text-[#12ad3c]"
      >
        {open ? (
          <ChevronUp className="size-4" />
        ) : (
          <ChevronDown className="size-4" />
        )}
        {open ? "Sembunyikan" : "Lihat Selengkapnya"}
      </button>
    </section>
  );
}
