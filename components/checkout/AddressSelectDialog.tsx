"use client";

import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { formatAddress, type Address } from "@/lib/address-store";

type Props = {
  open: boolean;
  addresses: Address[];
  selectedId: string;
  onSelect: (id: string) => void;
  onClose: () => void;
};

export default function AddressSelectDialog({ open, addresses, selectedId, onSelect, onClose }: Props) {
  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="flex max-h-[85vh] flex-col gap-0 overflow-hidden rounded-3xl p-0 sm:max-w-3xl!">
        <div className="shrink-0 px-8 pt-8 pb-5">
          <DialogTitle className="text-2xl font-bold">Pilih Alamat Lain</DialogTitle>
        </div>
        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-8 pb-8">
          {addresses.map((address) => {
            const active = address.id === selectedId;
            return (
              <button
                key={address.id}
                type="button"
                onClick={() => {
                  onSelect(address.id);
                  onClose();
                }}
                className={`w-full rounded-2xl border p-5 text-left transition ${
                  active ? "border-[#12ad3c] bg-white" : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold">{address.label}</span>
                    {address.isPrimary && (
                      <span className="rounded-full bg-[#12ad3c] px-2.5 py-0.5 text-xs font-semibold text-white">
                        Utama
                      </span>
                    )}
                  </div>
                  <span
                    className={`grid size-6 shrink-0 place-items-center rounded-full border-2 ${
                      active ? "border-[#12ad3c] bg-[#12ad3c]" : "border-slate-400"
                    }`}
                  >
                    {active && <span className="size-2.5 rounded-full bg-white" />}
                  </span>
                </div>
                <p className="mt-2 font-bold">{address.recipient}</p>
                <p className="mt-0.5 text-sm text-slate-500">{address.whatsapp}</p>
                <p className="mt-1 text-sm text-slate-600">{formatAddress(address)}</p>
              </button>
            );
          })}
        </div>
      </DialogContent>
    </Dialog>
  );
}
