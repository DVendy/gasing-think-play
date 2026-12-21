export type ShippingOption = {
  id: string;
  name: string;
  estimate: string;
  price: number;
};

export type BankOption = {
  id: string;
  name: string;
  image: string;
};

export type Voucher = {
  code: string;
  type: "shipping" | "product";
  amount: number;
};

export const shippingOptions: ShippingOption[] = [
  { id: "jne-reg", name: "JNE Reguler", estimate: "Estimasi Tiba: 14 Des", price: 12000 },
  { id: "jnt-reg", name: "JNT Reguler", estimate: "Estimasi Tiba: 14 - 15 Des", price: 24000 },
  { id: "jnt-cargo", name: "JNT Cargo", estimate: "Estimasi Tiba: 18 - 21 Des", price: 38000 },
];

export const vaBanks: BankOption[] = [
  { id: "bca", name: "BCA", image: "/assets/banks/bca.svg" },
  { id: "bri", name: "BRI", image: "/assets/banks/bri.svg" },
  { id: "bni", name: "BNI", image: "/assets/banks/bni.svg" },
  { id: "mandiri", name: "Mandiri", image: "/assets/banks/mandiri.png" },
  { id: "permata", name: "Permata Bank", image: "/assets/banks/permata.svg" },
  { id: "bsi", name: "BSI", image: "/assets/banks/bsi.svg" },
  { id: "bjb", name: "Bank BJB", image: "/assets/banks/bjb.png" },
  { id: "cimb", name: "CIMB Niaga", image: "/assets/banks/cimb.svg" },
];

export const dummyVouchers: Voucher[] = [
  { code: "KirimMurah40", type: "shipping", amount: 16000 },
  { code: "BaKalKuBagi20", type: "product", amount: 78000 },
];
