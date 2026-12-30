"use client";

import { vaBanks } from "@/lib/checkout";
import { formatRupiah } from "@/lib/products";
import { Check, Copy } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

const AMOUNT = 1005200;
const VA_NUMBER = "8077 7081 2883 4099 3";
const DEADLINE = "09 Des 2026, 14:30 WIB";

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

function CountdownBox({ initialSeconds }: { initialSeconds: number }) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);

  useEffect(() => {
    const id = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");
  const hours = pad(Math.floor(secondsLeft / 3600));
  const minutes = pad(Math.floor((secondsLeft % 3600) / 60));
  const seconds = pad(secondsLeft % 60);

  return (
    <div className="mx-auto mt-3 mb-8 inline-flex items-center gap-3 rounded-2xl bg-[#ff6b00] px-6 py-3 text-white">
      <div className="text-center">
        <p className="text-2xl leading-none font-bold">{hours}</p>
        <p className="mt-1 text-[10px]">Jam</p>
      </div>
      <span className="pb-3 text-xl font-bold">:</span>
      <div className="text-center">
        <p className="text-2xl leading-none font-bold">{minutes}</p>
        <p className="mt-1 text-[10px]">Menit</p>
      </div>
      <span className="pb-3 text-xl font-bold">:</span>
      <div className="text-center">
        <p className="text-2xl leading-none font-bold">{seconds}</p>
        <p className="mt-1 text-[10px]">Detik</p>
      </div>
    </div>
  );
}

export default function PaymentView() {
  const params = useSearchParams();
  const method = params.get("method") === "qris" ? "qris" : "va";
  const bankId = params.get("bank");
  const bank = vaBanks.find((b) => b.id === bankId) ?? vaBanks[0];
  const [copied, setCopied] = useState(false);

  const copyAccount = async () => {
    await navigator.clipboard?.writeText(VA_NUMBER.replace(/\s+/g, ""));
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="relative">
      <Image
        src="/assets/shapes/vector-1.svg"
        alt=""
        width={1920}
        height={900}
        className="pointer-events-none absolute inset-0 -z-10 hidden h-full w-full md:block"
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
        className="pointer-events-none absolute -bottom-24 md:-bottom-80 left-1/2 -z-10 w-225 max-w-full -translate-x-1/2"
      />
      <div className="mx-auto max-w-xl px-6 pt-12 pb-24 text-center">
        <h1 className="mb-10 text-center text-4xl font-semibold md:text-5xl">
          Pembayaran
        </h1>
        <p className="text-sm text-slate-600">
          Bayar sebelum <strong className="text-slate-900">{DEADLINE}</strong>
        </p>
        <CountdownBox
          key={method}
          initialSeconds={method === "qris" ? 30 * 60 - 1 : 24 * 3600 - 1}
        />
        <div
          className="rounded-xl bg-white p-8 flex flex-col"
          style={{
            border: "1px solid var(--Stroke-Light-Grey, #DCDDE6)",
          }}
        >
          {method === "qris" ? (
            <div className="flex flex-col items-center gap-2">
              <Image
                src={"/assets/banks/qris.png"}
                alt="qris"
                width={100}
                height={50}
                className="h-9"
              />
              <p className="mx-auto mt-2 max-w-xs text-xs text-slate-500">
                Scan dengan aplikasi mobile banking atau e-wallet yang mendukung
                QRIS.
              </p>
              <div className="mx-auto mt-4 grid size-52 place-items-center rounded-2xl border border-slate-200 bg-white p-3">
                <Image
                  src={"/assets/banks/qris-placeholder.jpg"}
                  alt="qr"
                  width={512}
                  height={512}
                />
              </div>
            </div>
          ) : (
            <div className="pt-2">
              <Image
                src={bank.image}
                alt={bank.name}
                width={100}
                height={36}
                className="mx-auto h-8 w-auto object-contain"
              />
              <p className="mt-5 text-xs font-semibold text-slate-700">
                Nomor {bank.name} Virtual Account:
              </p>
              <div className="mt-2 flex items-center justify-center gap-3">
                <p className="text-xl font-bold tracking-wide text-slate-900 sm:text-2xl">
                  {VA_NUMBER}
                </p>
                <button
                  type="button"
                  onClick={copyAccount}
                  aria-label="Salin nomor rekening"
                  className="grid size-8 shrink-0 place-items-center rounded-full border border-[#12ad3c]/30 text-[#12ad3c] hover:bg-[#f4fbf6]"
                >
                  {copied ? (
                    <Check className="size-4" />
                  ) : (
                    <Copy className="size-4" />
                  )}
                </button>
              </div>
              <p className="mx-auto mt-3 text-xs text-slate-500">
                Transfer hanya bisa dari {bank.name}. Pesananmu diproses setelah
                pembayaran terverifikasi.
              </p>
            </div>
          )}

          <div className="my-6 border-t border-dashed border-slate-200" />

          <div className="mb-5 flex items-center justify-between text-sm">
            <span className="text-slate-500">Total Tagihan</span>
            <span className="text-lg font-bold text-slate-900">
              {formatRupiah(AMOUNT)}
            </span>
          </div>

          <Link
            href="/profile/orders"
            prefetch={false}
            className="w-full rounded-full bg-[#12ad3c] py-3 text-sm font-bold text-white hover:bg-[#0e9433]"
          >
            Cek Status Order
          </Link>
        </div>
      </div>
    </div>
  );
}
