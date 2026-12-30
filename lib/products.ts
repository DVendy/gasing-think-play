export const categories = [
  "Buku Cerita",
  "Buku Pelajaran",
  "Mainan Edukasi",
] as const;
export const subcategories = [
  "Modul Pelatihan Gasing",
  "Pandai Matematika Gasing",
  "Kurikulum",
  "Mahir Berhitung",
  "Kupas Angka",
  "TOKU",
];
export const ages = ["4+", "6+", "10+", "Guru & Orang Tua"] as const;

export type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  category: (typeof categories)[number];
  subcategory?: string;
  age: (typeof ages)[number];
  createdAt: string;
  isRecomended: boolean;
};

const VERSIONS = 10;

// The 4 base products. Each one is expanded into VERSIONS variants below.
// Images live in public/assets/catalog/.
const baseProducts = [
  {
    name: "Matematika Dasar: Bilangan Bulat, Pecahan, dan Desimal",
    image: "/assets/catalog/matematika-dasar.jpg",
    price: 125000,
    category: "Buku Pelajaran",
    subcategory: "Buku Cerita",
    age: "4+",
  },
  {
    name: "Modul Pelatihan Gasing: Matematika Dasar: Penjumlahan, Perkalian, Pengurangan, Pembagian",
    image: "/assets/catalog/modul-pelatihan-gasing.jpg",
    price: 169000,
    category: "Buku Cerita",
    age: "Guru & Orang Tua",
  },
  {
    name: "Pandai Matematika Gasing: Perkalian",
    image: "/assets/catalog/pandai-gasing-perkalian.jpg",
    price: 55000,
    category: "Buku Pelajaran",
    subcategory: "Buku Latihan",
    age: "6+",
  },
  {
    name: "Pandai Matematika Gasing: Pembagian",
    image: "/assets/catalog/pandai-gasing-pembagian.jpg",
    price: 55000,
    category: "Buku Pelajaran",
    subcategory: "Buku Latihan",
    age: "10+",
  },
] satisfies Omit<Product, "id" | "createdAt" | "isRecomended">[];

// 40 products, interleaved (base 1, 2, 3, 4, 1, 2, ...) so neighbouring cards show different images
export const products: Product[] = Array.from(
  { length: baseProducts.length * VERSIONS },
  (_, i) => {
    const base = baseProducts[i % baseProducts.length];
    const version = Math.floor(i / baseProducts.length) + 1;
    return {
      ...base,
      id: i + 1,
      name: `${base.name} (Edisi ${version})`,
      price: base.price + (version % 3) * 5000,
      createdAt: new Date(Date.UTC(2026, 0, i + 1)).toISOString(),
      isRecomended: version % 3 === 1,
    };
  },
);

export const formatRupiah = (n: number) => `Rp ${n.toLocaleString("id-ID")}`;