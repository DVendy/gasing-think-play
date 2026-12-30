import ProductCard from "@/components/catalog/ProductCard";
import PageShell from "@/components/layout/PageShell";
import Description from "@/components/product/Description";
import PurchasePanel from "@/components/product/PurchasePanel";
import { formatRupiah, products } from "@/lib/products";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

const images = [
  "cover",
  "page-1",
  "page-2",
  "page-3",
  "page-4",
  "page-5",
  "page-6",
];
const intro =
  "Matematika selama ini telah menjadi mata pelajaran yang ditakuti banyak siswa. Siswa kesulitan ketika mengerjakan soal-soal matematika karena lemahnya kemampuan konsep matematika mereka. Untuk itu diperlukan suatu cara agar siswa tertarik dengan matematika dan dapat belajar matematika dengan mudah. Modul pembelajaran matematika GASING ini disusun untuk memberi bimbingan pada orangtua atau pendidik bagaimana mengajar berhitung GASING yang meliputi materi dasar dalam matematika, yaitu penjumlahan, perkalian, pengurangan dan pembagian. Penjelasan dalam buku ini menggunakan contoh contoh yang konkret dengan alat peraga, sehingga akan mampu menguatkan kemampuan literasi numerasi bagi siswa.";

type Props = { params: Promise<{ id: string }> };

export default function ProductPage({ params }: Props) {
  // params is only known at request time, so it has to be read inside Suspense
  return (
    <Suspense
      fallback={<p className="p-10 text-center text-slate-500">Memuat…</p>}
    >
      <ProductDetail params={params} />
    </Suspense>
  );
}

async function ProductDetail({ params }: Props) {
  const { id } = await params;
  const product = products.find((p) => p.id === Number(id));
  if (!product) notFound();

  const specs = [
    ["Kategori", "kategori", product.subcategory ?? product.category],
    ["Untuk Pembaca", "pembaca", product.age],
    ["Berat", "berat", "280 gr"],
    ["Jumlah Halaman", "jumlah", "239 halaman"],
    ["Bahasa", "bahasa", "Indonesia & Inggris"],
  ];

  return (
    <PageShell>
      <div className="mx-auto w-full max-w-[1920px] px-32 pt-6">
        <div className="grid items-start gap-12 lg:grid-cols-[3fr_2fr]">
          <div className="order-2 min-w-0 lg:order-1">
            <div className="grid grid-cols-2 gap-3">
              {images.map((name, i) => {
                const full = i % 4 === 0 || i % 4 === 3; // rows of 1, 2, 1
                return (
                  <div
                    key={name}
                    className={`relative overflow-hidden rounded-2xl border border-slate-200 ${full ? "col-span-2 aspect-4/3" : "aspect-5/7"}`}
                  >
                    <Image
                      src={`/assets/product/${name}.png`}
                      alt={`${product.name}, gambar ${i + 1}`}
                      fill
                      sizes="(min-width: 1024px) 660px, 100vw"
                      className="object-contain p-4"
                    />
                  </div>
                );
              })}
            </div>
            <Description paragraphs={Array(8).fill(intro)} />
          </div>

          <aside className="order-1 space-y-5 lg:sticky lg:top-6 lg:order-2">
            <nav className="text-xs text-slate-500">
              <Link href="/katalog">Katalog</Link> / {product.category}
              {product.subcategory && ` / ${product.subcategory}`}
            </nav>
            <h1 className="text-2xl font-semibold">{product.name}</h1>
            <p className="text-lg">{formatRupiah(product.price)}</p>
            <PurchasePanel />
            <h2 className="border-t border-slate-200 pt-4 font-bold">
              Spesifikasi
            </h2>
            <dl className="grid grid-cols-3 gap-4 rounded-2xl bg-slate-50 p-4 text-center text-xs sm:grid-cols-5">
              {specs.map(([label, icon, value]) => (
                <div key={label} className="flex flex-col items-center gap-2">
                  <Image
                    src={`/assets/product/${icon}.svg`}
                    width={40}
                    height={40}
                    alt={label}
                  />
                  <dt className="text-slate-400">{label}</dt>
                  <dd className="font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>

        <h2 className="mt-12 mb-4 text-lg font-bold">Produk Terkait</h2>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {products
            .filter((p) => p.id !== product.id)
            .slice(0, 8)
            .map((p) => (
              <div key={p.id} className="w-56 shrink-0">
                <ProductCard product={p} />
              </div>
            ))}
        </div>
      </div>
    </PageShell>
  );
}
