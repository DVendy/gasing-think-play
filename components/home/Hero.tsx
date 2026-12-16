import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative bg-[#fdf9f2]">
      <div className="mx-auto grid max-w-[1184px] px-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="pt-16">
          <figure className="relative">
            <span aria-hidden className="font-serif absolute -top-14 -left-8 text-[14rem] leading-none text-slate-200/70">“</span>
            <blockquote className="relative text-3xl leading-tight md:text-[2.5rem]">
              Tidak ada anak yang bodoh, yang ada hanya mereka yang belum mendapat kesempatan belajar dari{" "}
              <em className="font-serif text-[#12ad3c]">guru dan metode yang baik.</em>
            </blockquote>
            <figcaption className="mt-4 text-lg">— Prof. Yohanes Surya, Ph.D.</figcaption>
          </figure>
          <Image src="/assets/hero-icon-trail.png" alt="" width={780} height={210} className="mt-12 h-auto w-full lg:-ml-24" />
        </div>
        <Image src="/assets/hero-prof-yohanes.png" alt="Prof. Yohanes Surya" width={510} height={600} priority className="h-auto w-full max-w-lg self-end justify-self-center" />
      </div>
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="absolute bottom-0 block h-12 w-full fill-white md:h-20" aria-hidden>
        <path d="M0 0C420 100 1020 100 1440 20V90H0Z" />
      </svg>
    </section>
  );
}
