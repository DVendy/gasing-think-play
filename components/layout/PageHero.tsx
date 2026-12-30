import Image from "next/image";
import RichText from "@/components/common/RichText";
import type { Hero, HeroTone } from "@/lib/content";

const tones: Record<HeroTone, string> = {
  orange: "bg-[#f66a08] bg-[radial-gradient(#ff8a2b_3px,transparent_3px)]",
  navy: "bg-[#141834] bg-[radial-gradient(#1f2548_3px,transparent_3px)]",
  green: "bg-[#13892f] bg-[radial-gradient(#1b9a3b_3px,transparent_3px)]",
};

/** Coloured banner used by the info pages (FAQ, privacy, terms) */
export default function PageHero({ tone, lines }: Hero) {
  return (
    <section className={`${tones[tone]} relative overflow-hidden bg-size-[18px_18px] py-10 text-white`}>
      <Image src="/assets/catalog/header-shapes.svg" alt="" width={560} height={150} className="absolute top-0 right-0 hidden h-full w-auto md:block" />
      <h1 className="relative mx-auto w-full max-w-[1920px] px-32 text-3xl leading-snug md:text-4xl">
        {lines.map((line) => (
          <span key={line} className="block"><RichText text={line} /></span>
        ))}
      </h1>
    </section>
  );
}
