"use client";

import {
  Copy,
  CircleHelp,
  FileText,
  Repeat,
  Truck,
  Wallet,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { vaBanks } from "@/lib/checkout";
import {
  formatDateTime,
  grossTotal,
  headline,
  orderTotal,
  paymentHref,
  productSubtotal,
  type Order,
} from "@/lib/orders";
import { formatRupiah } from "@/lib/products";
import { trackingHref } from "@/lib/tracking";

const box = "rounded-2xl border border-slate-200";
const side =
  "flex w-full items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-sm font-bold";
const sideOutline = `${side} border-slate-300 bg-white hover:bg-slate-50 transition-all`;

function Row({
  label,
  children,
  className = "",
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className="grid grid-cols-[10rem_1fr] gap-2 py-1.5 text-sm">
      <dt className="text-slate-500">{label}</dt>
      <dd className={`font-semibold ${className}`}>{children}</dd>
    </div>
  );
}

function Money({
  label,
  value,
  negative,
}: {
  label: string;
  value: number;
  negative?: boolean;
}) {
  return (
    <div className="flex justify-between py-1.5 text-sm">
      <span className="text-slate-500">{label}</span>
      <strong className={negative ? "text-orange-600" : ""}>
        {negative ? "-" : ""}
        {formatRupiah(value).replace("Rp ", "Rp")}
      </strong>
    </div>
  );
}

function paymentName(o: Order) {
  return o.payment.method.type === "qris"
    ? "QRIS"
    : `Virtual Account ${vaBanks.find((b) => b.id === (o.payment.method as { bankId: string }).bankId)?.name ?? ""}`;
}

export default function OrderDetailDialog({
  order,
  onClose,
}: {
  order: Order | null;
  onClose: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const { title, note, green } = order ? headline(order) : { title: "" };
  const discounted = order
    ? order.shipping.discount + order.voucherDiscount > 0
    : false;

  const copy = async (text: string) => {
    await navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <Dialog open={!!order} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        className="max-h-[92vh] gap-0 overflow-hidden rounded-3xl p-0 sm:max-w-4xl!"
        showCloseButton={false}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-8 py-6">
          <DialogTitle className="text-xl font-bold">
            Detail Pesanan
          </DialogTitle>
          <DialogClose render={<Button variant="ghost" size="icon-lg" className={"cursor-pointer"} />}>
            <X className="size-6" />
            <span className="sr-only">Close</span>
          </DialogClose>
        </div>
        {order && (
          <div className="grid max-h-[calc(92vh-5rem)] md:grid-cols-[1fr_17rem]">
            <div className="space-y-6 overflow-y-auto p-8">
              <div>
                <h3
                  className={`text-2xl font-semibold ${green ? "text-[#12ad3c]" : ""}`}
                >
                  {title}
                </h3>
                {note && <p className="mt-1 text-sm">{note}</p>}
              </div>
              <dl className={`${box} px-5 py-3`}>
                <Row label="No. Pesanan" className="text-[#12ad3c]">
                  {order.id}
                </Row>
                <Row label="Tanggal Pembelian">
                  {formatDateTime(order.createdAt)}
                </Row>
              </dl>

              <h4 className="font-bold">Ringkasan Barang</h4>
              <ul className={`${box} divide-y divide-slate-200`}>
                {order.items.map((item, i) => (
                  <li
                    key={`${item.productId}-${i}`}
                    className="flex items-center gap-4 px-5 py-4"
                  >
                    <Image
                      src={item.image}
                      alt=""
                      width={70}
                      height={52}
                      className="h-13 w-17.5 object-contain"
                    />
                    <div className="flex-1 text-sm">
                      <p className="font-semibold">{item.name}</p>
                      <p className="mt-2 text-xs text-slate-500">
                        {item.quantity}x
                      </p>
                    </div>
                    <p className="text-sm font-semibold">
                      {formatRupiah(item.price * item.quantity)}
                    </p>
                  </li>
                ))}
              </ul>

              <h4 className="font-bold">Info Pengiriman</h4>
              <dl className={`${box} px-5 py-3`}>
                <Row label="Kurir">{order.shipping.courier}</Row>
                {order.shipping.trackingNumber && (
                  <Row label="No. Resi">
                    <span className="inline-flex items-center gap-2">
                      {order.shipping.trackingNumber}
                      <button
                        type="button"
                        aria-label="Salin no. resi"
                        onClick={() => copy(order.shipping.trackingNumber!)}
                        className="text-[#12ad3c]"
                      >
                        <Copy className="size-4" />
                      </button>
                      {copied && (
                        <span role="status" className="text-xs font-normal">
                          Tersalin
                        </span>
                      )}
                    </span>
                  </Row>
                )}
                <Row label="Penerima">
                  {order.recipient.name}
                  <span className="block font-normal text-slate-500">
                    {order.recipient.whatsapp}
                  </span>
                  <span className="block font-normal text-slate-500">
                    {order.recipient.address}
                  </span>
                </Row>
              </dl>

              <h4 className="font-bold">Rincian Pembayaran</h4>
              <div className={`${box} px-5 py-3`}>
                <Money label="Subtotal Produk" value={productSubtotal(order)} />
                <Money
                  label="Subtotal Pengiriman"
                  value={order.shipping.cost}
                />
                {order.shipping.discount > 0 && (
                  <Money
                    label="Subtotal Diskon Pengiriman"
                    value={order.shipping.discount}
                    negative
                  />
                )}
                {order.voucherDiscount > 0 && (
                  <Money
                    label="Voucher"
                    value={order.voucherDiscount}
                    negative
                  />
                )}
                <div className="flex justify-between py-1.5 text-sm">
                  <span className="text-slate-500">Metode Pembayaran</span>
                  <strong>{paymentName(order)}</strong>
                </div>
                <div className="mt-2 flex items-center justify-between border-t border-slate-200 pt-3">
                  <strong className="text-sm">Total Pesanan</strong>
                  <span className="flex items-baseline gap-3">
                    {discounted && (
                      <s className="text-sm text-orange-600">
                        {formatRupiah(grossTotal(order))}
                      </s>
                    )}
                    <strong className="text-lg">
                      {formatRupiah(orderTotal(order))}
                    </strong>
                  </span>
                </div>
              </div>
            </div>

            <aside className="relative hidden min-h-96 overflow-hidden bg-linear-to-b from-white to-violet-100 p-6 pt-8 md:flex flex-col">
              <div className="space-y-3 z-10">
                {order.status === "pending_payment" && (
                  <Link
                    href={paymentHref(order)}
                    onClick={onClose}
                    className={`${side} border-[#12ad3c] bg-[#12ad3c] text-white`}
                  >
                    <Wallet className="size-4" /> Bayar Sekarang
                  </Link>
                )}
                {order.status === "shipped" &&
                  order.shipping.trackingNumber && (
                    <Link
                      href={trackingHref(order.shipping.trackingNumber)}
                      onClick={onClose}
                      className={`${side} border-[#12ad3c] bg-[#12ad3c] text-white`}
                    >
                      <Truck className="size-4" /> Lacak Paket
                    </Link>
                  )}
                <Link
                  href={`/katalog/${order.items[0].productId}`}
                  onClick={onClose}
                  className={sideOutline}
                >
                  <Repeat className="size-4" /> Beli Lagi
                </Link>
                <a href="#" className={sideOutline}>
                  <FileText className="size-4" /> Lihat Faktur
                </a>
                <a href="#" className={sideOutline}>
                  <CircleHelp className="size-4" /> Bantuan
                </a>
              </div>
              <div className="flex-1 flex justify-end items-end">
                <Image
                  src="/assets/orders/bg-dialog.png"
                  alt=""
                  width={272}
                  height={340}
                  className="pointer-events-none w-full scale-[170%] mb-6"
                />
              </div>
            </aside>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
