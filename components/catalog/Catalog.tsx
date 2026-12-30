"use client";

import { useEffect, useRef, useState } from "react";
import { ages, categories, products, subcategories } from "@/lib/products";
import ProductCard from "./ProductCard";
import { ChevronDown } from "lucide-react";

const sorts = {
  recommended: "Rekomendasi",
  newest: "Terbaru",
  cheapest: "Harga Terendah",
  priciest: "Harga Tertinggi",
};
type Sort = keyof typeof sorts;
const PAGE = 12;

const toggle = (list: string[], v: string) =>
  list.includes(v) ? list.filter((x) => x !== v) : [...list, v];

function Check({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-3 py-1.5 text-sm">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="size-4 accent-[#12ad3c]"
      />
      {label}
    </label>
  );
}

export default function Catalog() {
  const [query, setQuery] = useState("");
  const [cats, setCats] = useState<string[]>([]);
  const [subs, setSubs] = useState<string[]>([]);
  const [age, setAge] = useState<string[]>([]);
  const [sort, setSort] = useState<Sort>("recommended");
  const [expanded, setExpanded] = useState(false);
  const [limit, setLimit] = useState(PAGE);
  const sentinel = useRef<HTMLDivElement>(null);

  const list = products
    .filter(
      (p) =>
        p.name.toLowerCase().includes(query.toLowerCase()) &&
        (!(cats.length || subs.length) ||
          cats.includes(p.category) ||
          subs.includes(p.subcategory ?? "")) &&
        (!age.length || age.includes(p.age)),
    )
    .sort((a, b) => {
      if (sort === "cheapest") return a.price - b.price;
      if (sort === "priciest") return b.price - a.price;
      if (sort === "newest") return b.createdAt.localeCompare(a.createdAt);
      return Number(b.isRecomended) - Number(a.isRecomended);
    });

  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([e]) => e.isIntersecting && setLimit((n) => n + PAGE),
      { rootMargin: "200px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [limit, list.length]);

  // every filter change starts again from the first batch
  const update = (fn: () => void) => {
    fn();
    setLimit(PAGE);
  };

  return (
    <div className="mx-auto grid w-full max-w-[1920px] items-start gap-6 px-32 pt-6 md:grid-cols-[13rem_1fr]">
      <aside className="rounded-2xl bg-slate-50 p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Filter</h2>
          <button
            type="button"
            className="text-xs font-bold text-orange-500 underline"
            onClick={() =>
              update(() => {
                setCats([]);
                setSubs([]);
                setAge([]);
                setQuery("");
              })
            }
          >
            Hapus Filter
          </button>
        </div>
        <h3 className="mt-4 text-sm font-bold">Kategori</h3>
        {categories.map((c) => (
          <div key={c}>
            <div className="flex items-center justify-between">
              <Check
                label={c}
                checked={cats.includes(c)}
                onChange={() => update(() => setCats(toggle(cats, c)))}
              />
              {c === "Buku Pelajaran" && (
                <button
                  type="button"
                  aria-label="Subkategori"
                  aria-expanded={expanded}
                  onClick={() => setExpanded(!expanded)}
                  className={`cursor-pointer ${expanded ? "rotate-180" : ""}`}
                >
                  <ChevronDown className="size-5"/>
                </button>
              )}
            </div>
            {c === "Buku Pelajaran" && expanded && (
              <div className="pl-6">
                {subcategories.map((s) => (
                  <Check
                    key={s}
                    label={s}
                    checked={subs.includes(s)}
                    onChange={() => update(() => setSubs(toggle(subs, s)))}
                  />
                ))}
              </div>
            )}
          </div>
        ))}
        <h3 className="mt-4 text-sm font-bold">Umur</h3>
        {ages.map((a) => (
          <Check
            key={a}
            label={a}
            checked={age.includes(a)}
            onChange={() => update(() => setAge(toggle(age, a)))}
          />
        ))}
      </aside>

      <div>
        <div className="mb-4 flex flex-wrap justify-between gap-3">
          <input
            type="search"
            value={query}
            onChange={(e) => update(() => setQuery(e.target.value))}
            placeholder="Cari Produk"
            aria-label="Cari Produk"
            className="w-full max-w-xs rounded-full bg-slate-100 px-4 py-2 text-sm"
          />
          <select
            value={sort}
            onChange={(e) => update(() => setSort(e.target.value as Sort))}
            aria-label="Urutkan"
            className="text-sm font-semibold"
          >
            {Object.entries(sorts).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 pb-60">
          {list.slice(0, limit).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        {!list.length && (
          <p className="py-16 text-center text-slate-500">
            Produk tidak ditemukan.
          </p>
        )}
        {limit < list.length && (
          <div
            ref={sentinel}
            className="py-8 text-center text-sm text-slate-400"
          >
            Memuat…
          </div>
        )}
      </div>
    </div>
  );
}
