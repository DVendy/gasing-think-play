import Image from "next/image";
import Link from "next/link";

const socials = [
  {
    name: "Instagram",
    icon: "ig",
    href: "https://www.instagram.com/gasingthinkandplay/",
  },
  { name: "WhatsApp", icon: "wa", href: "https://wa.me/62881024328164" },
  {
    name: "YouTube",
    icon: "yt",
    href: "https://www.youtube.com/@gasingacademy",
  },
];
const partners = [
  { name: "Gasing Academy Press", file: "press.svg" },
  { name: "Gasing", file: "gasing-3d.png" },
  { name: "Gasing Academy", file: "academy.svg" },
];
const legal = [
  { label: "FAQ", href: "/faq" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms-of-service" },
];

export default function Footer({ dark = false }: { dark?: boolean }) {
  const assetSuffix = dark ? "-dark" : "";

  return (
    <footer
      className={`relative z-10 -mt-16 pt-40 pb-6 md:-mt-75 ${dark ? "text-white" : "text-slate-700"}`}
      style={{
        backgroundImage: `url(/assets/footer/bg${assetSuffix}.png)`,
        backgroundSize: "cover",
        backgroundPosition: "0% 40%",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="relative px-6 pt-0 pb-20 md:pb-0">
        <div className="relative flex flex-col items-center gap-6">
          <div className="flex items-center gap-5 opacity-80">
            {socials.map((s) => (
              <a key={s.name} href={s.href} aria-label={s.name} target="_blank">
                <Image
                  src={`/assets/footer/${s.icon}${assetSuffix}.png`}
                  alt=""
                  width={22}
                  height={22}
                />
              </a>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-10">
            {partners.map((p) => (
              <Image
                key={p.file}
                src={`/assets/footer/${p.file.replace(".", `${assetSuffix}.`)}`}
                alt={p.name}
                width={110}
                height={52}
                className="h-13 w-auto"
              />
            ))}
          </div>
          <div className={`flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs ${dark ? "text-white" : "text-slate-600"}`}>
            <p>© 2026 Gasing Think &amp; Play. All Rights Reserved.</p>
            {legal.map((l) => (
              <Link key={l.label} href={l.href} className="hover:underline">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
