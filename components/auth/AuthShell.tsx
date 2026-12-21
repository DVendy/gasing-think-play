import Image from "next/image";
import PageShell from "@/components/layout/PageShell";

export default function AuthShell({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <PageShell>
      <div className="relative">
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 -z-10 h-80 rounded-b-[50%_6rem] bg-[#fdf9f2]"
        />
        <Image
          src="/assets/shapes/vector-1.svg"
          alt=""
          width={1920}
          height={900}
          className="pointer-events-none absolute inset-0 -z-10 hidden h-full w-full md:block"
        />
        <Image
          src="/assets/mascots.png"
          alt=""
          width={900}
          height={420}
          className="pointer-events-none absolute bottom-[-50vh] left-1/2 -z-10 w-225 max-w-full -translate-x-1/2"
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
