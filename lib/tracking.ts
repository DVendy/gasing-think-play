import { orders, type Order } from "./orders";

export type TrackingEvent = {
  timestamp: string; // ISO
  title: string;
  description: string;
  location?: string;
};

export type Tracking = {
  trackingNumber: string;
  orderId: string; // links to Order.id
  estimate: string; // e.g. "21 - 22 Des 2026"
  events: TrackingEvent[]; // newest first, the first one is the current status
};

// ---- MOCK DATA: replace with a courier API later ----
export const trackings: Tracking[] = [
  {
    trackingNumber: "JY2557886700",
    orderId: "GTP-241218-0042",
    estimate: "21 - 22 Des 2026",
    events: [
      { timestamp: "2026-12-20T14:10:00Z", title: "Paket tiba di fasilitas sortir Jakarta Utara", description: "Paket sedang disortir dan akan segera diantar ke alamat tujuan.", location: "Jakarta Utara" },
      { timestamp: "2026-12-20T06:25:00Z", title: "Paket meninggalkan fasilitas sortir Tangerang", description: "Paket dalam perjalanan menuju Jakarta Utara.", location: "Tangerang" },
      { timestamp: "2026-12-19T15:48:00Z", title: "Paket tiba di fasilitas sortir Tangerang", description: "Paket diterima di pusat sortir JNE.", location: "Tangerang" },
      { timestamp: "2026-12-19T09:05:00Z", title: "Paket diserahkan ke kurir JNE", description: "Kurir JNE mengambil paket dari gudang Gasing Think & Play.", location: "Tangerang" },
      { timestamp: "2026-12-18T08:30:00Z", title: "Pesanan sedang dikemas", description: "Pesananmu sedang disiapkan dan dikemas." },
      { timestamp: "2026-12-18T03:20:00Z", title: "Pembayaran diterima", description: "Pembayaran terverifikasi dan pesanan diteruskan ke gudang." },
      { timestamp: "2026-12-18T03:02:00Z", title: "Pesanan dibuat", description: "Pesananmu berhasil dibuat." },
    ],
  },
];

export const trackingHref = (trackingNumber: string) => `/profile/orders/tracking/${encodeURIComponent(trackingNumber)}`;

/** Finds a tracking by tracking number or by order number */
export function findTracking(query: string): { tracking: Tracking; order: Order } | null {
  const q = query.trim().toLowerCase();
  const tracking = trackings.find((t) => t.trackingNumber.toLowerCase() === q || t.orderId.toLowerCase() === q);
  const order = tracking && orders.find((o) => o.id === tracking.orderId);
  return tracking && order ? { tracking, order } : null;
}

// ---- WIB date/time, e.g. "20 Des 2026" + "21:10 WIB" ----
const months = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
const wib = (iso: string) => new Date(new Date(iso).getTime() + 7 * 3600_000);
const pad = (n: number) => String(n).padStart(2, "0");
export const stampDate = (iso: string) => { const d = wib(iso); return `${d.getUTCDate()} ${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`; };
export const stampTime = (iso: string) => { const d = wib(iso); return `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())} WIB`; };
