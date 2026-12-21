"use client";

import { TriangleAlert } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useAuth } from "@/lib/auth-store";

export default function DeleteAccountDialog({ open, onClose, email }: { open: boolean; onClose: () => void; email: string }) {
  const router = useRouter();
  const deleteAccount = useAuth((s) => s.deleteAccount);
  const [typed, setTyped] = useState("");
  const close = () => { setTyped(""); onClose(); };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && close()}>
      <DialogContent showCloseButton={false} className="rounded-3xl p-8 text-center sm:max-w-lg!">
        <TriangleAlert className="mx-auto size-12 text-red-600" />
        <DialogTitle className="text-2xl font-bold">Apakah kamu yakin?</DialogTitle>
        <DialogDescription className="text-sm leading-relaxed text-slate-500">
          Tindakan ini akan menghapus seluruh data kamu di Gasing Think &amp; Play, termasuk data diri, alamat tersimpan, dan riwayat pesanan. Kamu akan keluar dari akun, dan data yang sudah dihapus tidak bisa dikembalikan.
        </DialogDescription>
        <label className="block text-left text-sm text-slate-600">
          Ketik email kamu <strong className="text-black">{email}</strong> untuk konfirmasi:
          <input value={typed} onChange={(e) => setTyped(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3.5 outline-none focus:border-orange-500" />
        </label>
        <div className="grid grid-cols-2 gap-4">
          <button type="button" onClick={close} className="rounded-full border border-slate-300 py-3 text-sm font-bold">Batal</button>
          <button type="button" disabled={typed !== email} onClick={() => { deleteAccount(); router.push("/"); }} className="rounded-full bg-orange-500 py-3 text-sm font-bold text-white disabled:opacity-40">Hapus Akun</button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
