"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import PageHero from "@/components/layout/PageHero";
import PageShell from "@/components/layout/PageShell";
import ShapesBackground from "@/components/layout/ShapesBackground";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import type { FaqContent } from "@/lib/content";

export default function FaqView({ content }: { content: FaqContent }) {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const sections = content.categories
    .filter((c) => category === "all" || c.id === category)
    .map((c) => ({ ...c, items: c.items.filter((i) => !q || i.q.toLowerCase().includes(q) || i.a.toLowerCase().includes(q)) }))
    .filter((c) => c.items.length > 0);

  const pill = (active: boolean) => `block w-full rounded-lg px-3 py-2.5 text-left text-xs font-semibold ${active ? "bg-[#141834] text-white" : "hover:bg-slate-100"}`;

  return (
    <PageShell>
      <PageHero {...content.hero} />
      <ShapesBackground>
        <div className="mx-auto grid w-full max-w-[1920px] items-start gap-8 pt-12 md:grid-cols-[17rem_1fr]">
          <nav aria-label="Kategori" className="top-6 rounded-2xl border border-slate-200 bg-white p-6 md:sticky">
            <h2 className="border-b border-slate-200 pb-4 text-lg font-semibold">Kategori</h2>
            <ul className="mt-4 space-y-1">
              <li><button type="button" aria-pressed={category === "all"} onClick={() => setCategory("all")} className={pill(category === "all")}>Semua Pertanyaan</button></li>
              {content.categories.map((c) => (
                <li key={c.id}><button type="button" aria-pressed={category === c.id} onClick={() => setCategory(c.id)} className={pill(category === c.id)}>{c.title}</button></li>
              ))}
            </ul>
          </nav>

          <div className="max-w-3xl space-y-8">
            <label className="flex max-w-md items-center gap-3 rounded-full bg-slate-100 px-5 py-3 text-sm">
              <Search className="size-5 text-slate-500" />
              <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={content.searchPlaceholder} aria-label={content.searchPlaceholder} className="w-full bg-transparent outline-none" />
            </label>

            {sections.map((c, index) => (
              <section key={c.id} aria-labelledby={`faq-${c.id}`}>
                <h2 id={`faq-${c.id}`} className="mb-4 text-2xl font-semibold">{c.title}</h2>
                {/* the very first question starts open, like the design */}
                <Accordion defaultValue={index === 0 && !q ? [`${c.id}-0`] : []} className="rounded-2xl border border-slate-200 bg-white p-5">
                  {c.items.map((item, i) => (
                    <AccordionItem key={item.q} value={`${c.id}-${i}`} className="border-b border-slate-200 px-5 last:border-b-0 data-open:bg-slate-100 data-open:rounded-2xl data-open:pb-2 mt-2 first:mt-0">
                      <AccordionTrigger className="py-5 text-sm font-semibold hover:no-underline">{item.q}</AccordionTrigger>
                      <AccordionContent className="pb-1 text-xs leading-relaxed text-slate-600">{item.a}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </section>
            ))}
            {!sections.length && <p className="py-10 text-center text-slate-500">Pertanyaan tidak ditemukan.</p>}

            <section className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-[#141834] p-8 text-white">
              <div>
                <h2 className="text-2xl font-bold">{content.contact.title}</h2>
                <p className="mt-1 text-sm text-slate-300">{content.contact.text}</p>
              </div>
              <Link href="/kontak" className="rounded-full border border-[#12ad3c] bg-white px-8 py-3 text-sm font-bold text-[#12ad3c]">{content.contact.button}</Link>
            </section>
          </div>
        </div>
      </ShapesBackground>
    </PageShell>
  );
}
