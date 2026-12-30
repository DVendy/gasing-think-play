"use client";

import { Search } from "lucide-react";
import { useState } from "react";
import ProfileLayout from "@/components/profile/ProfileLayout";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { orders, periods, tabs, type Order, type TabKey } from "@/lib/orders";
import OrderCard from "./OrderCard";
import OrderDetailDialog from "./OrderDetailDialog";

export default function OrdersView() {
  const [tab, setTab] = useState<TabKey>("all");
  const [period, setPeriod] = useState("3");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Order | null>(null);
  const [now] = useState(() => Date.now());

  const days = periods.find((p) => p.value === period)?.days ?? null;
  const q = query.trim().toLowerCase();
  const list = orders
    .filter(
      (o) =>
        (tab === "all" || o.status === tab) &&
        (days === null ||
          now - new Date(o.createdAt).getTime() <= days * 86_400_000),
    )
    .filter(
      (o) =>
        !q ||
        o.id.toLowerCase().includes(q) ||
        o.items.some((i) => i.name.toLowerCase().includes(q)),
    )
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  return (
    <ProfileLayout
      active="orders"
      title="Pesanan saya"
      action={
        <label className="flex w-full max-w-sm items-center gap-3 rounded-full bg-slate-100 px-5 py-3 text-sm">
          <Search className="size-5 text-slate-500" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari pesanan"
            aria-label="Cari pesanan"
            className="w-full bg-transparent outline-none"
          />
        </label>
      }
    >
      {() => (
        <>
          <div
            role="tablist"
            className="flex gap-8 overflow-x-auto border-b border-slate-200"
          >
            {tabs.map((t) => (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={tab === t.key}
                onClick={() => setTab(t.key)}
                className={`-mb-px border-b-2 py-3 text-sm font-semibold whitespace-nowrap ${tab === t.key ? "border-[#12ad3c] text-[#12ad3c]" : "border-transparent text-slate-500 hover:text-black"}`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="my-6 flex flex-wrap items-center gap-3 text-sm">
            <span>
              <strong>{list.length} pesanan</strong> dibuat dalam
            </span>
            <Select
              value={period}
              onValueChange={(v) => setPeriod(v ?? "3")}
              items={periods.map((p) => ({ value: p.value, label: p.label }))}
            >
              <SelectTrigger className="h-9 rounded-full bg-slate-100 px-4 text-xs font-bold">
                <SelectValue />
              </SelectTrigger>
              <SelectContent align="end" className="w-50 min-w-50 p-2">
                {periods.map((p) => (
                  <SelectItem
                    key={p.value}
                    value={p.value}
                    className="pl-4 cursor-pointer"
                  >
                    {p.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <ul className="space-y-5">
            {list.map((o) => (
              <OrderCard key={o.id} order={o} onView={() => setSelected(o)} />
            ))}
          </ul>
          {!list.length && (
            <p className="py-16 text-center text-slate-500">
              Belum ada pesanan.
            </p>
          )}
          <OrderDetailDialog
            order={selected}
            onClose={() => setSelected(null)}
          />
        </>
      )}
    </ProfileLayout>
  );
}
