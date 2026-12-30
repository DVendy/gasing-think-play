/* eslint-disable @next/next/no-img-element */
import Catalog from "@/components/catalog/Catalog";
import PageShell from "@/components/layout/PageShell";

export default function CatalogPage() {
  return (
    <PageShell>
      <section className="flex items-center justify-center bg-[#f66a08] bg-[radial-gradient(#ff8a2b_3px,transparent_3px)] bg-size-[18px_18px] text-white">
        <div className="relative mx-auto w-full max-w-[1920px] px-32 overflow-hidden">
          <div className="absolute top-0 bottom-0 right-32">
            <img
              src="/assets/header-bg-1.svg"
              alt=""
              className="hidden md:block object-cover h-full scale-[180%]"
            />
          </div>
          <h1 className="relative text-3xl py-8">
            <span className="block">
              Jelajahi <strong>Produk Edukasi</strong> yang
            </span>
            <img
              src="/assets/catalog/curvy-title.svg"
              alt="Gampang, Asyik & Menyenangkan"
              className="mt-4 ml-8 h-[40px]"
            />
          </h1>
        </div>
      </section>
      <Catalog />
    </PageShell>
  );
}
