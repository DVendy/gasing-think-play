"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import ProfileLayout from "@/components/profile/ProfileLayout";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useAddresses, useMyAddresses, type Address } from "@/lib/address-store";
import AddressCard from "./AddressCard";
import AddressFormDialog from "./AddressFormDialog";

type FormState = { editing: Address | null } | null;

export default function AddressView() {
  const addresses = useMyAddresses();
  const { remove, setPrimary } = useAddresses();
  const [form, setForm] = useState<FormState>(null);
  const [deleting, setDeleting] = useState<Address | null>(null);
  const primary = addresses.find((a) => a.isPrimary);
  const others = addresses.filter((a) => !a.isPrimary);

  const card = (a: Address) => (
    <AddressCard key={a.id} address={a} onEdit={() => setForm({ editing: a })} onDelete={() => setDeleting(a)} onMakePrimary={() => setPrimary(a.id)} />
  );

  return (
    <ProfileLayout
      active="address"
      title="Alamat Utama"
      action={
        <button type="button" onClick={() => setForm({ editing: null })} className="flex items-center gap-2 rounded-full bg-[#12ad3c] px-6 py-3 text-sm font-bold text-white hover:bg-[#0e9433]">
          <Plus className="size-4" /> Tambah alamat baru
        </button>
      }
    >
      {(user) => (
        <div className="border-t border-slate-200 pt-8">
          <h2 className="text-xl">Alamat Saya</h2>
          <ul className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">{primary && card(primary)}</ul>
          {!primary && <p className="mt-6 text-sm text-slate-500">Belum ada alamat. Tambahkan alamat pengirimanmu.</p>}

          {others.length > 0 && (
            <div className="mt-8 border-t border-slate-200 pt-8">
              <h2 className="text-xl">Alamat Lain</h2>
              <ul className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">{others.map(card)}</ul>
            </div>
          )}

          {form && <AddressFormDialog key={form.editing?.id ?? "new"} ownerEmail={user.email} editing={form.editing} isFirst={addresses.length === 0} onClose={() => setForm(null)} />}

          <Dialog open={!!deleting} onOpenChange={(o) => !o && setDeleting(null)}>
            <DialogContent className="rounded-3xl p-8 text-center sm:max-w-md!">
              <DialogTitle className="text-xl font-bold">Hapus alamat ini?</DialogTitle>
              <DialogDescription>Alamat yang sudah dihapus tidak bisa dikembalikan.</DialogDescription>
              <div className="grid grid-cols-2 gap-4">
                <button type="button" onClick={() => setDeleting(null)} className="rounded-full border border-slate-300 py-3 text-sm font-bold">Batal</button>
                <button type="button" onClick={() => { if (deleting) remove(deleting.id); setDeleting(null); }} className="rounded-full bg-orange-500 py-3 text-sm font-bold text-white">Hapus</button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      )}
    </ProfileLayout>
  );
}
