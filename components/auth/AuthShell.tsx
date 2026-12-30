import PageShell from "@/components/layout/PageShell";
import Image from "next/image";

// Positions are measured from the centre of the page (the card is centred too),
// so the shapes keep their distance from the card on every screen width.
// Full class names are written out so Tailwind can detect them.
const shapes = [
  {
    src: "/assets/shapes/cloud-blue.svg",
    position: "top-[295px] -ml-[545px] w-[135px]",
  },
  {
    src: "/assets/shapes/heart-green.svg",
    position: "top-[181px] ml-[323px] w-[90px]",
  },
  {
    src: "/assets/shapes/diamond-yellow.svg",
    position: "top-[514px] -ml-[412px] w-[60px]",
  },
  {
    src: "/assets/shapes/flower-orange.svg",
    position: "top-[619px] ml-[380px] w-[76px]",
  },
];

export default function AuthShell({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <PageShell>
      <div className="relative flex-1">
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 -z-10 h-80 rounded-b-[50%_6rem] bg-[#fdf9f2]"
        />
        <Image
          src="/assets/shapes/vector-1.svg"
          alt=""
          width={1920}
          height={900}
          className="pointer-events-none absolute inset-y-0 left-1/2 -z-10 hidden h-full w-full max-w-[1920px] -translate-x-1/2 md:block"
        />
        {shapes.map(({ src, position }) => (
          <Image
            key={src}
            src={src}
            alt=""
            width={140}
            height={140}
            className={`pointer-events-none absolute left-1/2 -z-10 hidden h-auto md:block ${position}`}
          />
        ))}
        <Image
          src="/assets/mascots.png"
          alt=""
          width={900}
          height={420}
          className="pointer-events-none absolute bottom-[-300px] left-1/2 -z-10 w-225 max-w-full -translate-x-1/2"
        />
        <div className="mx-auto max-w-lg px-6 pt-12 pb-24">
          <h1 className="mb-10 text-center text-4xl font-semibold md:text-5xl">
            {title}
          </h1>
          <div className="rounded-3xl bg-white/95 p-8 shadow-xl">
            {children}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
