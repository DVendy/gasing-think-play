"use client";

import { Copy, Search } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import OrderDetailDialog from "@/components/orders/OrderDetailDialog";
import ProfileLayout from "@/components/profile/ProfileLayout";
import { statusMeta, type Order } from "@/lib/orders";
import { findTracking, stampDate, stampTime, trackingHref, type Tracking } from "@/lib/tracking";

const card = "rounded-2xl border border-slate-200";
const btn = "block w-full rounded-full border border-slate-300 py-3 text-center text-sm font-bold hover:bg-slate-50";

const Meta = ({ label, value }: { label: string; value: string }) => (
  <div>
    <dt className="text-[10px] font-semibold tracking-wide text-slate-500 uppercase">{label}</dt>
    <dd className="text-sm font-bold">{value}</dd>
  </div>
);

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[6rem_1fr] gap-2 py-1.5 text-xs">
      <dt className="text-slate-500">{label}</dt>
      <dd className="font-semibold">{children}</dd>
    </div>
  );
}

function Timeline({ tracking, order }: { tracking: Tracking; order: Order }) {
  const rows = [
    { key: "estimate", when: <><p className="font-semibold text-slate-500">Estimasi</p><p className="text-slate-500">{tracking.estimate}</p></>, title: "Paket diterima", description: `Paket akan diterima oleh ${order.recipient.name} di alamat tujuan.`, state: "upcoming" as const },
    ...tracking.events.map((e, i) => ({
      key: e.timestamp,
      when: <><p className="font-bold">{stampDate(e.timestamp)}</p><p className="text-slate-500">{stampTime(e.timestamp)}</p></>,
      title: e.title, description: e.description, location: e.location,
      state: i === 0 ? ("current" as const) : ("done" as const),
    })),
  ];

  return (
    <ol>
      {rows.map((r, i) => (
        <li key={r.key} className="grid grid-cols-[8rem_2rem_1fr] pb-8 text-xs last:pb-0">
          <div className="pt-0.5">{r.when}</div>
          <div className="relative flex justify-center">
            {i < rows.length - 1 && <span aria-hidden className="absolute top-3 -bottom-11 w-0.5 bg-slate-200" />}
            <span className={`relative mt-1 size-3 rounded-full ${r.state === "current" ? "bg-[#12ad3c]" : r.state === "done" ? "bg-slate-300" : "border-2 border-slate-300 bg-white"}`} />
          </div>
          <div>
            <h3 className={`text-sm font-semibold ${r.state === "current" ? "text-[#12ad3c]" : r.state === "upcoming" ? "text-slate-500" : ""}`}>{r.title}</h3>
            <p className="mt-1 text-slate-500">{r.description}</p>
            {"location" in r && r.location && <p className="mt-1.5 font-semibold">{r.location}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function TrackingView({ trackingId }: { trackingId: string }) {
  const router = useRouter();
  const [value, setValue] = useState(trackingId);
  const [viewing, setViewing] = useState(false);
  const [copied, setCopied] = useState(false);
  const found = findTracking(trackingId);

  const copy = async (text: string) => {
    await navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <ProfileLayout active="orders" title="Lacak Paket" back={{ href: "/profile/orders", label: "Kembali ke Pesanan saya" }}>
      {() => (
        <div className="space-y-6">
          <form
            className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-slate-50 p-6"
            onSubmit={(e) => { e.preventDefault(); if (value.trim()) router.push(trackingHref(value.trim())); }}
          >
            <div>
              <h2 className="font-semibold">Lacak paket dengan nomor resi</h2>
              <p className="text-xs text-slate-500">Masukkan nomor resi atau nomor pesanan untuk melihat status pengirimanmu.</p>
            </div>
            <div className="flex w-full max-w-xl items-center gap-4">
              <label className="flex flex-1 items-center gap-3 rounded-full border border-slate-300 bg-white px-5 py-3.5 text-sm">
                <Search className="size-5 text-slate-500" />
                <input value={value} onChange={(e) => setValue(e.target.value)} aria-label="Nomor resi atau nomor pesanan" className="w-full outline-none" />
              </label>
              <button type="submit" className="rounded-full bg-[#12ad3c] px-10 py-3.5 text-sm font-bold text-white hover:bg-[#0e9433]">Lacak</button>
            </div>
          </form>

          {!found ? (
            <p role="alert" className={`${card} p-10 text-center text-slate-500`}>Nomor resi atau nomor pesanan <strong>{trackingId}</strong> tidak ditemukan.</p>
          ) : (
            <TrackingResult {...found} copied={copied} onCopy={copy} onView={() => setViewing(true)} />
          )}
          {found && <OrderDetailDialog order={viewing ? found.order : null} onClose={() => setViewing(false)} />}
        </div>
      )}
    </ProfileLayout>
  );
}

function TrackingResult({ tracking, order, copied, onCopy, onView }: { tracking: Tracking; order: Order; copied: boolean; onCopy: (t: string) => void; onView: () => void }) {
  const status = statusMeta[order.status];
  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1fr_22.5rem]">
      <section className={`${card} overflow-hidden`}>
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 bg-slate-50 px-6 py-4">
          <dl className="flex flex-wrap gap-x-10 gap-y-2">
            <Meta label="No. Resi" value={tracking.trackingNumber} />
            <Meta label="Kurir" value={order.shipping.courier} />
            <Meta label="Kirim ke" value={order.recipient.name} />
          </dl>
          <div className="text-right">
            <p className="text-[10px] font-semibold tracking-wide text-slate-500 uppercase">No. Pesanan # <span className="text-xs font-bold text-black">{order.id}</span></p>
            <p className={`text-xs font-bold ${status.className}`}>{status.label}</p>
          </div>
        </div>
        <div className="p-8">
          <h2 className="text-3xl font-bold text-[#12ad3c]">Tiba {order.shipping.arrival}</h2>
          <p className="mt-3 text-sm">Paketmu sedang dalam perjalanan menuju alamat tujuan. Terakhir diperbarui {stampDate(tracking.events[0].timestamp)}, {stampTime(tracking.events[0].timestamp)}.</p>
          <h3 className="mt-8 mb-8 border-t border-slate-200 pt-8 text-xl font-semibold">Riwayat Pengiriman</h3>
          <Timeline tracking={tracking} order={order} />
        </div>
      </section>

      <aside className="space-y-5">
        <section className={`${card} p-6`}>
          <h2 className="mb-3 font-semibold">Info Pengiriman</h2>
          <dl>
            <Row label="Kurir">{order.shipping.courier}</Row>
            <Row label="No. Resi">
              <span className="inline-flex items-center gap-2">
                {tracking.trackingNumber}
                <button type="button" aria-label="Salin no. resi" onClick={() => onCopy(tracking.trackingNumber)} className="text-[#12ad3c]"><Copy className="size-4" /></button>
                {copied && <span role="status" className="font-normal">Tersalin</span>}
              </span>
            </Row>
            <Row label="No. Pesanan"><span className="text-[#12ad3c]">{order.id}</span></Row>
            <Row label="Penerima">
              {order.recipient.name}
              <span className="block font-normal text-slate-600">{order.recipient.whatsapp}</span>
              <span className="block font-normal text-slate-600">{order.recipient.address}</span>
            </Row>
          </dl>
        </section>

        <section className={`${card} p-6`}>
          <h2 className="mb-3 font-semibold">Isi Paket</h2>
          <ul className="space-y-3 text-xs font-semibold">
            {order.items.map((item, i) => (
              <li key={`${item.productId}-${i}`} className="flex justify-between gap-4">
                <span>{item.name}</span>
                <span className="font-normal text-slate-500">{item.quantity}x</span>
              </li>
            ))}
          </ul>
        </section>

        <button type="button" onClick={onView} className={btn}>Lihat Pesanan</button>
        <a href="#" className={btn}>Bantuan</a>

        <section className="rounded-2xl bg-[#eaf5ee] p-5 text-xs">
          <h2 className="text-sm font-bold">Paket belum tiba?</h2>
          <p className="mt-2 leading-relaxed text-slate-600">Jika paket belum diterima lebih dari 3 hari dari estimasi, hubungi kami lewat halaman Kontak Kami.</p>
          <Link href="/kontak" className="mt-2 inline-block font-bold text-[#12ad3c]">Hubungi kami</Link>
        </section>
      </aside>
    </div>
  );
}
