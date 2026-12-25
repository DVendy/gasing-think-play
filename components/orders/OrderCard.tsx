import { Repeat } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { formatDate, headline, orderTotal, paymentHref, statusMeta, type Order } from "@/lib/orders";
import { formatRupiah } from "@/lib/products";
import { trackingHref } from "@/lib/tracking";

const MAX_ITEMS = 3;
const btn = "block w-full rounded-full border px-6 py-2.5 text-center text-sm font-bold";
const outline = `${btn} border-slate-300 hover:bg-slate-50`;
const solid = `${btn} border-[#12ad3c] bg-[#12ad3c] text-white hover:bg-[#0e9433]`;

const Meta = ({ label, value }: { label: string; value: string }) => (
  <div>
    <dt className="text-[10px] font-semibold tracking-wide text-slate-500 uppercase">{label}</dt>
    <dd className="text-xs font-bold">{value}</dd>
  </div>
);

export default function OrderCard({ order, onView }: { order: Order; onView: () => void }) {
  const { title, note, green } = headline(order);
  const status = statusMeta[order.status];
  const hasTotals = order.status !== "cancelled";
  const hidden = order.items.length - MAX_ITEMS;

  return (
    <li className="overflow-hidden rounded-2xl border border-slate-200">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 bg-slate-50 px-6 py-4">
        <dl className="flex flex-wrap gap-x-10 gap-y-2">
          <Meta label="Pesanan dibuat" value={formatDate(order.createdAt)} />
          {hasTotals && <Meta label="Total" value={formatRupiah(orderTotal(order))} />}
          {hasTotals && <Meta label="Kirim ke" value={order.recipient.name} />}
        </dl>
        <div className="text-right">
          <p className="text-[10px] font-semibold tracking-wide text-slate-500 uppercase">No. Pesanan # <span className="text-xs font-bold text-black">{order.id}</span></p>
          <p className={`text-xs font-bold ${status.className}`}>{status.label}</p>
        </div>
      </div>

      <div className="grid gap-6 p-6 md:grid-cols-[1fr_15rem]">
        <div>
          <h2 className={`${order.status === "delivered" ? "text-lg font-semibold" : "text-xl font-bold"} ${green ? "text-[#12ad3c]" : ""}`}>{title}</h2>
          {note && order.status !== "delivered" && order.status !== "shipped" && <p className="mt-1 text-sm">{note}</p>}
          <ul className="mt-5 space-y-5">
            {order.items.slice(0, MAX_ITEMS).map((item, i) => (
              <li key={`${item.productId}-${i}`} className="flex items-center gap-4">
                <Image src={item.image} alt="" width={70} height={52} className="h-13 w-17.5 object-contain" />
                <div>
                  <p className="text-sm font-semibold">{item.name}</p>
                  {order.status === "delivered" && (
                    <Link href={`/katalog/${item.productId}`} className="mt-2 inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-1.5 text-xs font-bold hover:bg-slate-50">
                      <Repeat className="size-3.5" /> Beli lagi
                    </Link>
                  )}
                </div>
              </li>
            ))}
          </ul>
          {hidden > 0 && <p className="mt-5 text-xs text-slate-500">+{hidden} barang lainnya</p>}
        </div>

        <div className="space-y-3 self-start">
          {order.status === "pending_payment" && <Link href={paymentHref(order)} className={solid}>Bayar Sekarang</Link>}
          {order.status === "shipped" && order.shipping.trackingNumber && <Link href={trackingHref(order.shipping.trackingNumber)} className={solid}>Lacak Paket</Link>}
          <button type="button" onClick={onView} className={outline}>Lihat Pesanan</button>
          {order.status === "pending_payment" && <a href="#" className={`${btn} border-orange-500 text-orange-600 hover:bg-orange-50`}>Batalkan Pesanan</a>}
        </div>
      </div>
    </li>
  );
}
