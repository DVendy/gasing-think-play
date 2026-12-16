"use client";

import Image from "next/image";
import { useRef } from "react";

const photos = [
  { file: "doc-1", alt: "Siswi SD belajar menulis", width: 300 },
  { file: "doc-2", alt: "Pelatihan guru", width: 225 },
  { file: "doc-3", alt: "Siswa berhitung dengan jari", width: 338 },
  { file: "doc-4", alt: "Siswi berlatih jarimatika", width: 225 },
];

export default function PhotoCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const slide = (dir: 1 | -1) => track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.8, behavior: "smooth" });
  const button = "size-10 rounded-full border border-slate-300 hover:bg-slate-100";

  return (
    <section className="py-16">
      <div className="relative mx-auto w-fit px-6">
        <Image src="/assets/shapes/sharp.svg" alt="" width={142} height={142} className="absolute -top-14 -left-2 w-24 md:w-36" />
        <h2 className="relative text-center text-3xl leading-snug md:text-[2.4rem]">
          Mengubah matematika yang<br />menakutkan menjadi <em className="font-serif font-semibold">Menyenangkan!</em>
        </h2>
      </div>
      <div className="mx-auto mt-14 max-w-[1184px] px-6">
        <div ref={track} className="flex snap-x snap-mandatory gap-4 overflow-x-auto [scrollbar-width:none]">
          {photos.map((p) => (
            <div key={p.file} style={{ flexGrow: p.width, flexBasis: p.width }} className="relative h-72 min-w-60 snap-start overflow-hidden rounded-xl lg:min-w-0">
              <Image src={`/assets/documentations/${p.file}.jpg`} alt={p.alt} fill sizes="(min-width: 1024px) 430px, 80vw" className="object-cover" />
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-center gap-3 lg:hidden">
          <button type="button" aria-label="Foto sebelumnya" className={button} onClick={() => slide(-1)}>‹</button>
          <button type="button" aria-label="Foto berikutnya" className={button} onClick={() => slide(1)}>›</button>
        </div>
      </div>
    </section>
  );
}
