"use client";

import { useState } from "react";
import { primaryButton } from "@/components/auth/fields";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAddresses, type Address } from "@/lib/address-store";
import { findCity, findProvince, provinces } from "@/lib/locations";

type Option = { value: string; label: string };
const input =
  "mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 text-sm font-normal outline-none focus:border-[#12ad3c]";
const label = "block text-xs font-semibold";

function LocationSelect({
  value,
  onChange,
  options,
  placeholder,
  disabled,
}: {
  value: string;
  onChange: (v: string) => void;
  options: Option[];
  placeholder: string;
  disabled?: boolean;
}) {
  return (
    <Select
      value={value || null}
      onValueChange={(v) => onChange(v ?? "")}
      items={options}
      disabled={disabled}
    >
      <SelectTrigger className="mt-2 h-12! w-full rounded-xl border-slate-300 bg-white px-4 text-sm font-normal">
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options.map((o) => (
          <SelectItem key={o.value} value={o.value}>
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

const Step = ({ n, title }: { n: number; title: string }) => (
  <h3 className="flex items-center gap-3 text-xl font-semibold">
    <span className="grid size-8 place-items-center rounded-full bg-slate-100 text-xs font-bold">
      {n}
    </span>
    {title}
  </h3>
);

type Props = {
  ownerEmail: string;
  editing: Address | null;
  isFirst: boolean;
  onClose: () => void;
};

export default function AddressFormDialog({
  ownerEmail,
  editing,
  isFirst,
  onClose,
}: Props) {
  const { add, update } = useAddresses();
  const [f, setF] = useState({
    label: editing?.label ?? "",
    recipient: editing?.recipient ?? "",
    whatsapp: editing?.whatsapp ?? "",
    provinceId: editing?.provinceId ?? "",
    cityId: editing?.cityId ?? "",
    districtId: editing?.districtId ?? "",
    postalCode: editing?.postalCode ?? "",
    street: editing?.street ?? "",
    note: editing?.note ?? "",
    isPrimary: editing?.isPrimary ?? isFirst,
  });
  const set = (patch: Partial<typeof f>) => setF({ ...f, ...patch });
  const text = (
    key: "label" | "recipient" | "whatsapp" | "postalCode" | "street" | "note",
  ) => ({
    value: f[key],
    onChange: (e: { target: { value: string } }) =>
      set({ [key]: e.target.value }),
  });
  const cities = findProvince(f.provinceId)?.cities ?? [];
  const districts = findCity(f.provinceId, f.cityId)?.districts ?? [];
  const toOptions = (list: { id: string; name: string }[]) =>
    list.map((x) => ({ value: x.id, label: x.name }));
  const lockedPrimary = isFirst || !!editing?.isPrimary; // an account always keeps one primary address

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="flex max-h-[92vh] flex-col gap-0 overflow-hidden rounded-3xl p-0 sm:max-w-3xl!">
        <div className="shrink-0 px-8 pt-8 pb-5">
          <DialogTitle className="text-2xl font-bold">
            {editing ? "Ubah Alamat" : "Tambah Alamat"}
          </DialogTitle>
        </div>
        <form
          className="flex min-h-0 flex-1 flex-col"
          onSubmit={(e) => {
            e.preventDefault();
            const data = {
              ...f,
              label: f.label.trim(),
              recipient: f.recipient.trim(),
              street: f.street.trim(),
              note: f.note.trim(),
            };
            if (editing) update(editing.id, data);
            else add(ownerEmail, data);
            onClose();
          }}
        >
          <div className="min-h-0 flex-1 space-y-5 overflow-y-auto px-8 pb-6">
            <label className={label}>
              Label alamat
              <input
                required
                maxLength={30}
                placeholder="Contoh: Rumah, Kantor"
                className={input}
                {...text("label")}
              />
            </label>
            <Step n={1} title="Kontak penerima" />
            <div className="grid gap-4 md:grid-cols-2">
              <label className={label}>
                Nama penerima
                <input
                  required
                  placeholder="Nama lengkap"
                  className={input}
                  {...text("recipient")}
                />
              </label>
              <label className={label}>
                Nomor WhatsApp
                <input
                  required
                  type="tel"
                  placeholder="08…"
                  className={input}
                  {...text("whatsapp")}
                />
              </label>
            </div>
            <div className="pt-4">
              <Step n={2} title="Alamat pengiriman" />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className={label}>
                Provinsi
                <LocationSelect
                  value={f.provinceId}
                  onChange={(v) =>
                    set({ provinceId: v, cityId: "", districtId: "" })
                  }
                  options={toOptions(provinces)}
                  placeholder="Pilih provinsi"
                />
              </div>
              <div className={label}>
                Kota / Kabupaten
                <LocationSelect
                  value={f.cityId}
                  onChange={(v) => set({ cityId: v, districtId: "" })}
                  options={toOptions(cities)}
                  placeholder="Pilih kota"
                  disabled={!f.provinceId}
                />
              </div>
              <div className={label}>
                Kecamatan
                <LocationSelect
                  value={f.districtId}
                  onChange={(v) => set({ districtId: v })}
                  options={toOptions(districts)}
                  placeholder="Pilih kecamatan"
                  disabled={!f.cityId}
                />
              </div>
              <label className={label}>
                Kode pos
                <input
                  required
                  inputMode="numeric"
                  pattern="\d{5}"
                  maxLength={5}
                  placeholder="5 digit"
                  className={input}
                  value={f.postalCode}
                  onChange={(e) =>
                    set({ postalCode: e.target.value.replace(/\D/g, "") })
                  }
                />
              </label>
            </div>
            <label className={label}>
              Alamat lengkap
              <textarea
                required
                rows={3}
                placeholder="Jalan, nomor rumah, RT/RW"
                className={input}
                {...text("street")}
              />
            </label>
            <input
              placeholder="Catatan Untuk Kurir (Opsional)"
              aria-label="Catatan untuk kurir"
              className={input}
              {...text("note")}
            />
          </div>
          <div className="shrink-0 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 px-8 py-5">
            <label
              className={`flex items-center gap-3 text-sm font-semibold ${lockedPrimary ? "opacity-60" : "cursor-pointer"}`}
            >
              <button
                type="button"
                role="switch"
                aria-checked={f.isPrimary}
                disabled={lockedPrimary}
                onClick={() => set({ isPrimary: !f.isPrimary })}
                className={`relative h-6 w-11 rounded-full transition ${f.isPrimary ? "bg-[#12ad3c]" : "bg-slate-200"}`}
              >
                <span
                  className={`absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow transition-transform ${f.isPrimary ? "translate-x-5" : ""}`}
                />
              </button>
              Jadikan alamat utama
            </label>
            <button
              type="submit"
              disabled={!f.provinceId || !f.cityId || !f.districtId}
              className={`${primaryButton} w-auto px-16`}
            >
              Simpan alamat
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
