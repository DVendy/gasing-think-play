import Image from "next/image";
import Catalog from "@/components/catalog/Catalog";
import PageShell from "@/components/layout/PageShell";

export default function CatalogPage() {
  return (
    <PageShell variant="v2">
      <section className="relative overflow-hidden bg-[#f66a08] bg-[radial-gradient(#ff8a2b_3px,transparent_3px)] bg-size-[18px_18px] py-8 text-white">
        <Image
          src="/assets/catalog/header-shapes.svg"
          alt=""
          width={560}
          height={150}
          className="absolute top-0 right-0 hidden h-full w-auto md:block"
        />
        <h1 className="relative mx-auto w-full max-w-[1920px] px-32 text-3xl">
          <span className="block">
            Jelajahi <strong>Produk Edukasi</strong> yang
          </span>
          <Image
            src="/assets/catalog/curvy-title.svg"
            alt="Gampang, Asyik & Menyenangkan"
            width={480}
            height={45}
            className="mt-2 ml-8 h-auto w-[90%] md:w-full max-w-md"
          />
        </h1>
      </section>
      <Catalog />
    </PageShell>
  );
}
