"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Ticket, X } from "lucide-react";
import { initialCartItems } from "@/components/cart/Cart";
import QuantityStepper from "@/components/cart/QuantityStepper";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { formatAddress, useMyAddresses } from "@/lib/address-store";
import { useCurrentUser, useHydrated } from "@/lib/auth/store";
import { dummyVouchers, shippingOptions, vaBanks } from "@/lib/checkout";
import { findCity, findProvince, provinces } from "@/lib/locations";
import { formatRupiah } from "@/lib/products";
import AddressSelectDialog from "./AddressSelectDialog";

const card = "rounded-2xl border border-slate-100 bg-white p-6 shadow-xs";
const input = "mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-normal outline-none focus:border-[#12ad3c]";
const fieldLabel = "block text-xs font-semibold text-slate-800";

function RadioDot({ active }: { active: boolean }) {
  return (
    <span
      className={`grid size-5 shrink-0 place-items-center rounded-full border-2 ${
        active ? "border-[#12ad3c] bg-[#12ad3c]" : "border-slate-300"
      }`}
    >
      {active && <span className="size-2 rounded-full bg-white" />}
    </span>
  );
}

type Option = { value: string; label: string };

function LocationSelect({ value, onChange, options, placeholder, disabled }: { value: string; onChange: (v: string) => void; options: Option[]; placeholder: string; disabled?: boolean }) {
  return (
    <Select value={value || null} onValueChange={(v) => onChange(v ?? "")} items={options} disabled={disabled}>
      <SelectTrigger className="mt-2 h-11! w-full rounded-xl border-slate-200 bg-white px-4 text-sm font-normal cursor-pointer">
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options.map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
      </SelectContent>
    </Select>
  );
}

export default function Checkout() {
  const router = useRouter();
  const hydrated = useHydrated();
  const user = useCurrentUser();
  const addresses = useMyAddresses();
  const [selectedAddressId, setSelectedAddressId] = useState("");
  const [addressDialogOpen, setAddressDialogOpen] = useState(false);

  const [contact, setContact] = useState({
    email: "",
    whatsapp: "",
  });

  const [form, setForm] = useState({
    recipient: "",
    street: "",
    note: "",
    provinceId: "",
    cityId: "",
    districtId: "",
    postalCode: "",
  });

  const [shippingId, setShippingId] = useState(shippingOptions[0].id);
  const [paymentMethod, setPaymentMethod] = useState<"qris" | "va">("va");
  const [bankId, setBankId] = useState(vaBanks[0].id);
  const [items, setItems] = useState(() => initialCartItems.filter((i) => i.selected));

  const [voucherInput, setVoucherInput] = useState("");
  const [appliedVouchers, setAppliedVouchers] = useState(dummyVouchers);

  const activeAddress = addresses.find((a) => a.id === selectedAddressId) ?? addresses.find((a) => a.isPrimary) ?? addresses[0];
  const cities = findProvince(form.provinceId)?.cities ?? [];
  const districts = findCity(form.provinceId, form.cityId)?.districts ?? [];
  const toOptions = (list: { id: string; name: string }[]) => list.map((x) => ({ value: x.id, label: x.name }));

  const subtotalProducts = items.reduce((n, i) => n + i.price * i.qty, 0);
  const selectedShipping = shippingOptions.find((s) => s.id === shippingId) ?? shippingOptions[0];
  const subtotalShipping = selectedShipping.price;
  const shippingDiscount = appliedVouchers.filter((v) => v.type === "shipping").reduce((n, v) => n + v.amount, 0);
  const productDiscount = appliedVouchers.filter((v) => v.type === "product").reduce((n, v) => n + v.amount, 0);
  const rawTotal = subtotalProducts + subtotalShipping;
  const finalTotal = Math.max(0, rawTotal - shippingDiscount - productDiscount);

  const applyVoucher = () => {
    const code = voucherInput.trim();
    if (!code || appliedVouchers.some((v) => v.code.toLowerCase() === code.toLowerCase())) return;
    const match = dummyVouchers.find((v) => v.code.toLowerCase() === code.toLowerCase());
    setAppliedVouchers([...appliedVouchers, match ?? { code, type: "product", amount: 10000 }]);
    setVoucherInput("");
  };

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_22rem]">
      <div className="space-y-6">
        {hydrated && !user && (
          <section className={card}>
            <h2 className="mb-4 text-lg font-bold">Kontak</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className={fieldLabel}>
                Email
                <input
                  type="email"
                  placeholder="nama@email.com"
                  className={input}
                  value={contact.email}
                  onChange={(e) => setContact({ ...contact, email: e.target.value })}
                />
              </label>
              <label className={fieldLabel}>
                Nomor WhatsApp
                <input
                  type="tel"
                  placeholder="08..."
                  className={input}
                  value={contact.whatsapp}
                  onChange={(e) => setContact({ ...contact, whatsapp: e.target.value })}
                />
              </label>
            </div>
          </section>
        )}

        <section className={card}>
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 className="text-lg font-bold">Alamat Pengiriman</h2>
            {activeAddress && (
              <button
                type="button"
                onClick={() => setAddressDialogOpen(true)}
                className="text-sm font-semibold hover:underline"
              >
                Pilih Alamat Lain
              </button>
            )}
          </div>

          {activeAddress ? (
            <div className="rounded-xl border border-slate-200 p-4">
              <div className="flex items-center gap-2">
                <span className="font-bold">{activeAddress.label}</span>
                {activeAddress.isPrimary && (
                  <span className="rounded-full bg-[#12ad3c] px-2.5 py-0.5 text-xs font-semibold text-white">
                    Utama
                  </span>
                )}
              </div>
              <p className="mt-2 font-semibold">{activeAddress.recipient}</p>
              <p className="text-sm text-slate-500">{activeAddress.whatsapp}</p>
              <p className="mt-1 text-sm text-slate-600">{formatAddress(activeAddress)}</p>
            </div>
          ) : (
            <div className="space-y-4">
              <label className={fieldLabel}>
                Nama Penerima
                <input
                  placeholder="Nama lengkap"
                  className={input}
                  value={form.recipient}
                  onChange={(e) => setForm({ ...form, recipient: e.target.value })}
                />
              </label>
              <div>
                <label className={fieldLabel}>
                  Alamat Lengkap
                  <input
                    placeholder="Jalan, nomor rumah, RT/RW"
                    className={input}
                    value={form.street}
                    onChange={(e) => setForm({ ...form, street: e.target.value })}
                  />
                </label>
                <input
                  placeholder="Catatan untuk kurir (opsional)"
                  aria-label="Catatan untuk kurir"
                  className={`${input} mt-3`}
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className={fieldLabel}>
                  Provinsi
                  <LocationSelect
                    value={form.provinceId}
                    onChange={(v) => setForm({ ...form, provinceId: v, cityId: "", districtId: "" })}
                    options={toOptions(provinces)}
                    placeholder="Pilih"
                  />
                </div>
                <div className={fieldLabel}>
                  Kota / Kabupaten
                  <LocationSelect
                    value={form.cityId}
                    onChange={(v) => setForm({ ...form, cityId: v, districtId: "" })}
                    options={toOptions(cities)}
                    placeholder="Pilih"
                    disabled={!form.provinceId}
                  />
                </div>
                <div className={fieldLabel}>
                  Kecamatan
                  <LocationSelect
                    value={form.districtId}
                    onChange={(v) => setForm({ ...form, districtId: v })}
                    options={toOptions(districts)}
                    placeholder="Pilih"
                    disabled={!form.cityId}
                  />
                </div>
                <label className={fieldLabel}>
                  Kode Pos
                  <input
                    inputMode="numeric"
                    maxLength={5}
                    placeholder="5 digit"
                    className={input}
                    value={form.postalCode}
                    onChange={(e) => setForm({ ...form, postalCode: e.target.value.replace(/\D/g, "") })}
                  />
                </label>
              </div>
            </div>
          )}
        </section>

        <section className={card}>
          <h2 className="mb-4 text-lg font-bold">Pengiriman</h2>
          <div className="space-y-3">
            {shippingOptions.map((option) => {
              const active = option.id === shippingId;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setShippingId(option.id)}
                  className={`flex w-full items-center justify-between gap-4 rounded-xl border px-4 py-4 text-left transition-all ${
                    active ? "border-[#12ad3c] bg-[#f4fbf6]" : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <RadioDot active={active} />
                    <div>
                      <p className="text-sm font-bold">{option.name}</p>
                      <p className="text-xs text-slate-500">{option.estimate}</p>
                    </div>
                  </div>
                  <span className="text-sm font-bold">{formatRupiah(option.price)}</span>
                </button>
              );
            })}
          </div>
        </section>

        <section className={card}>
          <h2 className="mb-4 text-lg font-bold">Pembayaran</h2>
          <div className="space-y-3">
            <button
              type="button"
              onClick={() => setPaymentMethod("qris")}
              className={`flex w-full items-center gap-3 rounded-xl border px-4 py-4 text-left transition-all ${
                paymentMethod === "qris" ? "border-[#12ad3c] bg-[#f4fbf6]" : "border-slate-200 hover:border-slate-300"
              }`}
            >
              <RadioDot active={paymentMethod === "qris"} />
              <div>
                <p className="text-sm font-bold">QRIS</p>
                <p className="text-xs text-slate-500">Scan dengan aplikasi bank atau e-wallet</p>
              </div>
            </button>

            <div
              className={`rounded-xl border px-4 py-4 transition ${
                paymentMethod === "va" ? "border-[#12ad3c] bg-[#f4fbf6]" : "border-slate-200"
              }`}
            >
              <button
                type="button"
                onClick={() => setPaymentMethod("va")}
                className="flex w-full items-center gap-3 text-left"
              >
                <RadioDot active={paymentMethod === "va"} />
                <div>
                  <p className="text-sm font-bold">Virtual Account</p>
                  <p className="text-xs text-slate-500">Transfer ke nomor rekening khusus</p>
                </div>
              </button>

              {paymentMethod === "va" && (
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {vaBanks.map((bank) => {
                    const active = bank.id === bankId;
                    return (
                      <button
                        key={bank.id}
                        type="button"
                        onClick={() => setBankId(bank.id)}
                        className={`flex min-w-0 items-center gap-2 overflow-hidden rounded-xl border bg-white px-3 py-3 transition-all ${
                          active ? "border-[#12ad3c] ring-1 ring-[#12ad3c]" : "border-slate-200 hover:border-slate-300"
                        }`}
                      >
                        <RadioDot active={active} />
                        <Image
                          src={bank.image}
                          alt={bank.name}
                          width={80}
                          height={28}
                          className="h-7 min-w-0 flex-1 object-contain object-left"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </section>

        <section className={card}>
          <h2 className="mb-4 text-lg font-bold">Ringkasan Barang</h2>
          <ul className="divide-y divide-slate-100">
            {items.map((item) => (
              <li key={item.id} className="flex flex-wrap items-center gap-4 py-4 first:pt-0 last:pb-0">
                <Image src={item.image} alt={item.name} width={72} height={54} className="rounded-lg object-cover" />
                <div className="min-w-40 flex-1">
                  <p className="text-sm font-semibold leading-snug">{item.name}</p>
                </div>
                <QuantityStepper
                  value={item.qty}
                  onChange={(qty) => setItems(items.map((i) => (i.id === item.id ? { ...i, qty: Math.max(1, qty) } : i)))}
                />
                <span className="w-28 text-right text-sm font-bold">{formatRupiah(item.price * item.qty)}</span>
              </li>
            ))}
            {!items.length && <li className="py-8 text-center text-sm text-slate-500">Tidak ada barang dipilih.</li>}
          </ul>
        </section>
      </div>

      <aside className={`${card} lg:sticky lg:top-20`}>
        <h2 className="mb-4 text-lg font-bold">Ringkasan Pesanan</h2>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Ticket className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" />
            <input
              value={voucherInput}
              onChange={(e) => setVoucherInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && applyVoucher()}
              placeholder="Masukkan kode voucher"
              className="w-full rounded-full border border-slate-200 py-2 pr-3 pl-9 text-xs outline-none focus:border-[#12ad3c]"
            />
          </div>
          <button
            type="button"
            onClick={applyVoucher}
            className="rounded-full border border-[#12ad3c] px-4 py-2 text-xs font-bold text-[#12ad3c] hover:bg-[#f4fbf6]"
          >
            Pakai
          </button>
        </div>

        {appliedVouchers.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {appliedVouchers.map((v) => (
              <span
                key={v.code}
                className="inline-flex items-center gap-1 rounded-full bg-[#e6f7ea] px-2.5 py-1 text-xs font-medium text-[#0e8a2f]"
              >
                {v.code}
                <button
                  type="button"
                  aria-label={`Hapus voucher ${v.code}`}
                  onClick={() => setAppliedVouchers(appliedVouchers.filter((x) => x.code !== v.code))}
                >
                  <X className="size-3" />
                </button>
              </span>
            ))}
          </div>
        )}

        <div className="my-5 space-y-2.5 border-y border-slate-100 py-4 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-500">Subtotal Produk</span>
            <span className="font-semibold">{formatRupiah(subtotalProducts)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Subtotal Pengiriman</span>
            <span className="font-semibold">{formatRupiah(subtotalShipping)}</span>
          </div>
          {shippingDiscount > 0 && (
            <div className="flex justify-between text-orange-500">
              <span>Subtotal Diskon Pengiriman</span>
              <span className="font-semibold">-{formatRupiah(shippingDiscount)}</span>
            </div>
          )}
          {productDiscount > 0 && (
            <div className="flex justify-between text-orange-500">
              <span>Voucher yang digunakan</span>
              <span className="font-semibold">-{formatRupiah(productDiscount)}</span>
            </div>
          )}
        </div>

        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-sm font-bold">Total Pesanan</span>
          <div className="flex items-baseline gap-2">
            {rawTotal > finalTotal && (
              <span className="text-xs text-orange-400 line-through">{formatRupiah(rawTotal)}</span>
            )}
            <span className="text-lg font-bold">{formatRupiah(finalTotal)}</span>
          </div>
        </div>

        <button
          type="button"
          disabled={!items.length}
          onClick={() =>
            router.push(
              paymentMethod === "qris"
                ? "/payment?method=qris"
                : `/payment?method=va&bank=${bankId}`,
            )
          }
          className="w-full rounded-full bg-[#12ad3c] py-3 text-sm font-bold text-white disabled:opacity-40 hover:bg-[#0e9433] transition-all"
        >
          Bayar Sekarang
        </button>

        <p className="mt-3 text-center text-xs text-slate-400">
          Dengan melanjutkan, kamu menyetujui{" "}
          <Link href="/syarat-layanan" className="underline">Syarat Layanan</Link> dan{" "}
          <Link href="/kebijakan-privasi" className="underline">Kebijakan Privasi</Link>.
        </p>
      </aside>

      {activeAddress && (
        <AddressSelectDialog
          open={addressDialogOpen}
          addresses={addresses}
          selectedId={activeAddress.id}
          onSelect={setSelectedAddressId}
          onClose={() => setAddressDialogOpen(false)}
        />
      )}
    </div>
  );
}
