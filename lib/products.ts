export const categories = [
  "Buku Modul",
  "Buku Pelajaran",
  "Mainan Edukasi",
] as const;
export const subcategories = ["Buku Modul", "Buku Latihan"];
export const ages = ["Guru", "Siswa", "Orang Tua", "Guru & Orang Tua"] as const;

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

export const products: Product[] = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  name: `Bonny Bonbon: The Recycling Captain ${i + 1}`,
  price: 45000 + ((i * 7) % 12) * 5000,
  image: "/assets/catalog/bonny-bonbon.png",
  category: categories[i % 3],
  subcategory: i % 3 === 1 ? subcategories[i % 2] : undefined,
  age: ages[i % 4],
  createdAt: new Date(Date.UTC(2026, 0, i + 1)).toISOString(),
  isRecomended: i % 5 === 0,
}));

export const formatRupiah = (n: number) => `Rp ${n.toLocaleString("id-ID")}`;
