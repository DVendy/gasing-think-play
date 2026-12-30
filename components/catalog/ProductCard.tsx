import Image from "next/image";
import Link from "next/link";
import { formatRupiah, type Product } from "@/lib/products";

export default function ProductCard({ product: p }: { product: Product }) {
  return (
    <Link href={`/katalog/${p.id}`} className="block rounded-2xl border border-slate-200 p-4 transition hover:shadow-md">
      <Image src={p.image} alt="" width={260} height={260} className="aspect-square w-full object-contain" />
      <h3 className="mt-3 font-medium leading-tight line-clamp-2 text-2xl">{p.name}</h3>
      <p className="mt-2 text-xl font-light">{formatRupiah(p.price)}</p>
    </Link>
  );
}
