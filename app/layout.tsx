import type { Metadata } from "next";
import { Bricolage_Grotesque, Playfair_Display, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import AuthProvider from "@/components/auth/AuthProvider";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
});
const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "Gasing Think & Play",
  description:
    "Belajar matematika dengan Metode GASING: Gampang, Asyik, dan Menyenangkan.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="id"
      className={cn("scheme-light", bricolage.variable, playfair.variable, "font-sans", geist.variable)}
    >
      <body className="bg-white font-sans text-[#141834] antialiased">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
