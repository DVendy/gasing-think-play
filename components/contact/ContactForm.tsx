"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const topics = ["Produk", "Pelatihan", "Kerja Sama", "Lainnya"];
const field =
  "mt-2 w-full rounded-xl border border-slate-200 bg-slate-100 px-4 py-3 text-sm font-normal user-invalid:border-orange-500 user-invalid:bg-orange-50";
const empty = { name: "", email: "", topic: "", message: "" };

export default function ContactForm() {
  const [data, setData] = useState(empty);
  const [sent, setSent] = useState(false);
  const ready = Object.values(data).every((v) => v.trim());
  const bind = (key: keyof typeof empty) => ({
    name: key,
    required: true,
    value: data[key],
    className: field,
    onChange: (e: { target: { value: string } }) => {
      setData({ ...data, [key]: e.target.value });
      setSent(false);
    },
  });

  return (
    <div className="rounded-2xl bg-[repeating-linear-gradient(135deg,#ff9b8a_0_18px,white_18px_30px,#b4c0ff_30px_48px,white_48px_60px)] p-2 shadow-lg">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setData(empty);
          setSent(true);
        }}
        className="space-y-4 rounded-xl bg-white p-6 text-sm font-semibold"
      >
        <label className="block">
          Nama
          <input {...bind("name")} placeholder="Nama lengkap" />
        </label>
        <label className="block">
          Email
          <input {...bind("email")} type="email" placeholder="saya@email.com" />
        </label>
        <div className="block">
          <label htmlFor="contact-topic">Topik</label>
          <Select
            name="topic"
            required
            value={data.topic || null}
            onValueChange={(value) => {
              setData({ ...data, topic: value ?? "" });
              setSent(false);
            }}
            items={topics.map((t) => ({ value: t, label: t }))}
          >
            <SelectTrigger
              id="contact-topic"
              className={`h-10! w-full cursor-pointer`}
            >
              <SelectValue placeholder="Pilih" />
            </SelectTrigger>
            <SelectContent className="p-1">
              {topics.map((t) => (
                <SelectItem key={t} value={t} className="cursor-pointer hover:bg-[#F3FAF5]!">
                  {t}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <label className="block">
          Pesan
          <textarea {...bind("message")} rows={6} />
        </label>
        <div className="flex items-center justify-between gap-4">
          <Image
            src="/assets/contact/mail.png"
            alt=""
            width={300}
            height={80}
            className="h-auto w-1/2 max-w-80"
          />
          <button
            type="submit"
            disabled={!ready}
            className="rounded-full bg-[#12ad3c] px-16 py-3 font-bold text-white disabled:opacity-35"
          >
            Kirim
          </button>
        </div>
        <p role="status" className="text-[#12ad3c]">
          {sent && "Pesan terkirim (dummy)."}
        </p>
      </form>
    </div>
  );
}
