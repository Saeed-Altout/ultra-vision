"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

type QuoteState = {
  items: string[];
  open: boolean;
  has: (slug: string) => boolean;
  add: (slug: string) => void;
  remove: (slug: string) => void;
  toggle: (slug: string) => boolean;
  clear: () => void;
  setOpen: (open: boolean) => void;
};

/** Persisted "quote list" — the systems a visitor wants priced / demoed. */
export const useQuoteStore = create<QuoteState>()(
  persist(
    (set, get) => ({
      items: [],
      open: false,
      has: (slug) => get().items.includes(slug),
      add: (slug) => set((s) => (s.items.includes(slug) ? s : { items: [...s.items, slug] })),
      remove: (slug) => set((s) => ({ items: s.items.filter((i) => i !== slug) })),
      toggle: (slug) => {
        const exists = get().items.includes(slug);
        if (exists) get().remove(slug);
        else get().add(slug);
        return !exists;
      },
      clear: () => set({ items: [] }),
      setOpen: (open) => set({ open }),
    }),
    {
      name: "uv-quote",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ items: s.items }),
    },
  ),
);
