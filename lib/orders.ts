import { products, type Product } from "./products";

export type OrderStatus =
  | "pending_payment"
  | "packed"
  | "shipped"
  | "delivered"
  | "cancelled";

export type OrderItem = {
  productId: number;
  name: string; // snapshot at purchase time
  image: string;
  price: number; // unit price
  quantity: number;
};

export type PaymentMethod = { type: "va"; bankId: string } | { type: "qris" };

export type Order = {
  id: string; // order number, e.g. GTP-241218-0042
  status: OrderStatus;
  createdAt: string; // ISO
  items: OrderItem[];
  recipient: { name: string; whatsapp: string; address: string };
  shipping: {
    courier: string;
    cost: number;
    discount: number;
    trackingNumber?: string;
    arrival?: string; // estimate label, e.g. "21 - 22 Desember"
    deliveredAt?: string; // ISO
  };
  voucherDiscount: number;
  payment: { method: PaymentMethod; deadline?: string };
};

// ---- calculations (the totals are always derived, never stored) ----
export const productSubtotal = (o: Order) =>
  o.items.reduce((n, i) => n + i.price * i.quantity, 0);
export const grossTotal = (o: Order) => productSubtotal(o) + o.shipping.cost;
export const orderTotal = (o: Order) =>
  grossTotal(o) - o.shipping.discount - o.voucherDiscount;
export const itemCount = (o: Order) =>
  o.items.reduce((n, i) => n + i.quantity, 0);

// ---- payment ----
export const paymentHref = (o: Order) =>
  o.payment.method.type === "qris"
    ? "/payment?method=qris"
    : `/payment?method=va&bank=${o.payment.method.bankId}`;

// ---- dates (always shown in WIB, UTC+7) ----
const short = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
];
const long = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];
const pad = (n: number) => String(n).padStart(2, "0");
const wib = (iso: string) => new Date(new Date(iso).getTime() + 7 * 3600_000);

export const formatDate = (iso: string) => {
  const d = wib(iso);
  return `${d.getUTCDate()} ${short[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
};
export const formatDayMonth = (iso: string) => {
  const d = wib(iso);
  return `${d.getUTCDate()} ${long[d.getUTCMonth()]}`;
};
export const formatDeadline = (iso: string) => {
  const d = wib(iso);
  return `${formatDate(iso)}, ${pad(d.getUTCHours())}.${pad(d.getUTCMinutes())} WIB`;
};
export const formatDateTime = (iso: string) => {
  const d = wib(iso);
  return `${d.getUTCDate()} ${long[d.getUTCMonth()]} ${d.getUTCFullYear()}, ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())} WIB`;
};

// ---- presentation ----
export const statusMeta: Record<
  OrderStatus,
  { label: string; className: string }
> = {
  pending_payment: {
    label: "Menunggu pembayaran",
    className: "text-slate-900",
  },
  packed: { label: "Dikemas", className: "text-slate-900" },
  shipped: { label: "Sedang di perjalanan", className: "text-[#12ad3c]" },
  delivered: { label: "Telah tiba", className: "text-slate-900" },
  cancelled: { label: "Dibatalkan", className: "text-orange-600" },
};

export function headline(o: Order): {
  title: string;
  note?: string;
  green?: boolean;
} {
  switch (o.status) {
    case "pending_payment":
      return {
        title: "Menunggu pembayaran",
        note:
          o.payment.deadline &&
          `Selesaikan pembayaran sebelum ${formatDeadline(o.payment.deadline)}.`,
      };
    case "packed":
      return {
        title: "Pesanan sedang dikemas",
        note: "Penjual sedang menyiapkan pesananmu.",
      };
    case "shipped":
      return {
        title: `Tiba ${o.shipping.arrival}`,
        note: "Paketmu sedang dalam perjalanan menuju alamat tujuan.",
        green: true,
      };
    case "delivered":
      return {
        title: `Diterima ${o.shipping.deliveredAt ? formatDayMonth(o.shipping.deliveredAt) : ""}`,
        note: "Paket sudah sampai di alamat tujuan.",
      };
    case "cancelled":
      return {
        title: "Dibatalkan",
        note: "Pesanan dibatalkan. Kamu tidak dikenai biaya untuk pesanan ini.",
      };
  }
}

export const tabs = [
  { key: "all", label: "Semua" },
  { key: "packed", label: "Dikemas" },
  { key: "shipped", label: "Dikirim" },
  { key: "delivered", label: "Pesanan tiba" },
  { key: "cancelled", label: "Dibatalkan" },
] as const;
export type TabKey = (typeof tabs)[number]["key"];

export const periods = [
  { value: "1", label: "30 hari", days: 30 },
  { value: "3", label: "3 bulan", days: 90 },
  { value: "6", label: "6 bulan", days: 180 },
  { value: "12", label: "1 tahun", days: 365 },
  { value: "all", label: "Semua", days: null },
];

// ---- MOCK DATA: replace with an API later ----
const line = (productId: number, quantity: number): OrderItem => {
  const p = products.find((x) => x.id === productId) as Product;
  return {
    productId: p.id,
    name: p.name,
    image: p.image,
    price: p.price,
    quantity,
  };
};
const recipient = {
  name: "Rina Wijaya",
  whatsapp: "(+62) 812-0000-0000",
  address: "Jl. Contoh No. 12, Kelapa Gading, Jakarta Utara, DKI Jakarta 14240",
};

export const orders: Order[] = [
  {
    id: "GTP-241212-0031",
    status: "pending_payment",
    createdAt: "2026-12-12T03:00:00Z",
    items: [line(1, 1)],
    recipient,
    shipping: { courier: "JNE Reguler", cost: 12000, discount: 0 },
    voucherDiscount: 0,
    payment: {
      method: { type: "va", bankId: "bca" },
      deadline: "2026-12-13T16:59:00Z",
    },
  },
  {
    id: "GTP-241218-0042",
    status: "shipped",
    createdAt: "2026-12-18T03:02:00Z",
    items: [
      line(2, 2),
      line(3, 1),
      line(4, 1),
      line(1, 2),
      line(6, 1),
      line(7, 3),
    ],
    recipient,
    shipping: {
      courier: "JNE Reguler",
      cost: 54000,
      discount: 16000,
      trackingNumber: "JY2557886700",
      arrival: "21 - 22 Desember",
    },
    voucherDiscount: 78000,
    payment: { method: { type: "va", bankId: "mandiri" } },
  },
  {
    id: "GTP-241220-0050",
    status: "packed",
    createdAt: "2026-12-20T08:30:00Z",
    items: [line(1, 1), line(3, 2)],
    recipient,
    shipping: {
      courier: "JNT Reguler",
      cost: 24000,
      discount: 0,
      arrival: "24 - 25 Desember",
    },
    voucherDiscount: 0,
    payment: { method: { type: "qris" } },
  },
  {
    id: "GTP-241128-0017",
    status: "delivered",
    createdAt: "2026-11-28T05:00:00Z",
    items: [line(3, 1)],
    recipient,
    shipping: {
      courier: "JNT Reguler",
      cost: 24000,
      discount: 0,
      trackingNumber: "JT6612094455",
      deliveredAt: "2026-12-02T06:00:00Z",
    },
    voucherDiscount: 0,
    payment: { method: { type: "va", bankId: "bni" } },
  },
  {
    id: "GTP-241105-0009",
    status: "cancelled",
    createdAt: "2026-11-05T02:00:00Z",
    items: [line(4, 1)],
    recipient,
    shipping: { courier: "JNE Reguler", cost: 12000, discount: 0 },
    voucherDiscount: 0,
    payment: { method: { type: "qris" } },
  },
];
