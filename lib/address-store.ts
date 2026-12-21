import { useMemo } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useCurrentUser } from "./auth-store";
import { findCity, findDistrict, findProvince } from "./locations";

export type Address = {
  id: string;
  ownerEmail: string;
  label: string;
  recipient: string;
  whatsapp: string;
  provinceId: string;
  cityId: string;
  districtId: string;
  postalCode: string;
  street: string;
  note: string;
  isPrimary: boolean;
};
export type AddressInput = Omit<Address, "id" | "ownerEmail" | "isPrimary"> & { isPrimary: boolean };

type State = {
  items: Address[];
  add: (ownerEmail: string, data: AddressInput) => void;
  update: (id: string, data: AddressInput) => void;
  remove: (id: string) => void;
  setPrimary: (id: string) => void;
};

// the first address of an account is always primary, and there is never more than one
const normalize = (items: Address[], ownerEmail: string, preferred?: string) => {
  const mine = items.filter((a) => a.ownerEmail === ownerEmail);
  const primary = mine.find((a) => a.id === preferred) ?? mine.find((a) => a.isPrimary) ?? mine[0];
  return items.map((a) => (a.ownerEmail === ownerEmail ? { ...a, isPrimary: a.id === primary?.id } : a));
};

export const useAddresses = create<State>()(
  persist(
    (set, get) => ({
      items: [], // starts empty
      add: (ownerEmail, data) => {
        const id = crypto.randomUUID();
        const next = [...get().items, { ...data, id, ownerEmail }];
        set({ items: normalize(next, ownerEmail, data.isPrimary ? id : undefined) });
      },
      update: (id, data) => {
        const owner = get().items.find((a) => a.id === id)?.ownerEmail;
        if (!owner) return;
        const next = get().items.map((a) => (a.id === id ? { ...a, ...data } : a));
        set({ items: normalize(next, owner, data.isPrimary ? id : undefined) });
      },
      remove: (id) => {
        const owner = get().items.find((a) => a.id === id)?.ownerEmail;
        if (!owner) return;
        set({ items: normalize(get().items.filter((a) => a.id !== id), owner) });
      },
      setPrimary: (id) => {
        const owner = get().items.find((a) => a.id === id)?.ownerEmail;
        if (owner) set({ items: normalize(get().items, owner, id) });
      },
    }),
    { name: "gasing-address" },
  ),
);

/** addresses of the signed-in account only */
export function useMyAddresses() {
  const items = useAddresses((s) => s.items);
  const user = useCurrentUser();
  return useMemo(() => items.filter((a) => a.ownerEmail === user?.email), [items, user]);
}

export function formatAddress(a: Address) {
  const province = findProvince(a.provinceId)?.name;
  const city = findCity(a.provinceId, a.cityId)?.name;
  const district = findDistrict(a.provinceId, a.cityId, a.districtId)?.name;
  return `${a.street}, ${district}, ${city}, ${province} ${a.postalCode}`;
}
