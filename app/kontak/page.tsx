/* eslint-disable @next/next/no-img-element */
import ContactForm from "@/components/contact/ContactForm";
import PageShell from "@/components/layout/PageShell";
import Image from "next/image";

export default function ContactPage() {
  return (
    <PageShell>
      <div className="mx-auto w-full max-w-[1000px] px-6 pt-10">
        <h1 className="mb-8 text-center text-3xl font-semibold md:text-4xl">
          Mari mengobrol dengan kami!
        </h1>
        <div className="relative">
          <Image
            src="/assets/shapes/cloud-blue.svg"
            alt=""
            width={130}
            height={130}
            className="absolute top-20 -left-20 -z-10"
          />
          <Image
            src="/assets/shapes/heart-green.svg"
            alt=""
            width={56}
            height={56}
            className="absolute -top-7 -right-6"
          />
          <Image
            src="/assets/shapes/diamond-yellow.svg"
            alt=""
            width={48}
            height={56}
            className="absolute -right-14 bottom-20 hidden md:block"
          />
          <ContactForm />
        </div>
        <section className="relative mt-8 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-[#141834] p-8 text-white">
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
            <img
              src="/assets/shapes/cloud-blue.svg"
              alt=""
              className="absolute -bottom-12 left-0 w-24"
            />
            <img
              src="/assets/contact/line.svg"
              alt=""
              className="absolute right-0 bottom-0 h-full w-auto max-w-none"
            />
            <img
              src="/assets/shapes/heart-red.svg"
              alt=""
              className="absolute right-60 bottom-2 w-12"
            />
          </div>
          <img
            src="/assets/shapes/flower-orange.svg"
            alt=""
            className="pointer-events-none absolute -top-7 -left-5 w-16"
          />
          <h2 className="relative max-w-md text-2xl font-bold">
            Dapatkan{" "}
            <span className="font-normal text-cyan-300">harga spesial</span>{" "}
            untuk pembelian dalam jumlah besar
          </h2>
          {/* TODO: replace with the real WhatsApp number */}
          <a
            href="https://wa.me/6280000000000"
            target="_blank"
            rel="noreferrer"
            className="relative rounded-full border border-[#12ad3c] bg-white px-6 py-3 font-bold text-[#12ad3c] flex items-center gap-2"
          >
            Minta Penawaran
            <img src={"/assets/contact/wa.svg"} alt="" />
          </a>
        </section>
      </div>
    </PageShell>
  );
}
