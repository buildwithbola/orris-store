"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { getProductBySlug } from "@/data/fragrances";
import { type BagLine, type ComputedBag, computeBagTotals } from "@/lib/cartMath";

const STORAGE_KEY = "orris-store-v1";

interface PersistedState {
  items: BagLine[];
  saved: string[];
  giftWrap: boolean;
  giftNote: string;
  applyPastCredit: boolean;
}

const DEFAULT_STATE: PersistedState = {
  items: [],
  saved: [],
  giftWrap: false,
  giftNote: "",
  applyPastCredit: false,
};

function loadState(): PersistedState {
  if (typeof window === "undefined") return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const items = Array.isArray(parsed.items)
      ? parsed.items.filter(
          (i): i is BagLine =>
            typeof i?.key === "string" &&
            typeof i?.slug === "string" &&
            typeof i?.sizeId === "string" &&
            typeof i?.quantity === "number" &&
            i.quantity > 0 &&
            Boolean(getProductBySlug(i.slug))
        )
      : [];
    const saved = Array.isArray(parsed.saved)
      ? parsed.saved.filter((s): s is string => typeof s === "string" && Boolean(getProductBySlug(s)))
      : [];
    return {
      items,
      saved,
      giftWrap: Boolean(parsed.giftWrap),
      giftNote: typeof parsed.giftNote === "string" ? parsed.giftNote.slice(0, 180) : "",
      applyPastCredit: Boolean(parsed.applyPastCredit),
    };
  } catch {
    return DEFAULT_STATE;
  }
}

interface AddItemInput {
  slug: string;
  sizeId?: string;
  quantity?: number;
  vials?: string[];
  openDrawer?: boolean;
}

interface StoreContextValue {
  items: BagLine[];
  saved: string[];
  giftWrap: boolean;
  giftNote: string;
  applyPastCredit: boolean;
  totals: ComputedBag;
  bagCount: number;
  savedCount: number;
  bagOpen: boolean;
  savedOpen: boolean;
  searchOpen: boolean;
  setBagOpen: (v: boolean) => void;
  setSavedOpen: (v: boolean) => void;
  setSearchOpen: (v: boolean) => void;
  addItem: (input: AddItemInput) => void;
  updateQty: (key: string, delta: number) => void;
  removeItem: (key: string) => void;
  clearBag: () => void;
  toggleSaved: (slug: string) => void;
  setGiftWrap: (v: boolean) => void;
  setGiftNote: (v: string) => void;
  setApplyPastCredit: (v: boolean) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [items, setItems] = useState<BagLine[]>([]);
  const [saved, setSaved] = useState<string[]>([]);
  const [giftWrap, setGiftWrap] = useState(false);
  const [giftNote, setGiftNote] = useState("");
  const [applyPastCredit, setApplyPastCredit] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [savedOpen, setSavedOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const initial = loadState();
    setItems(initial.items);
    setSaved(initial.saved);
    setGiftWrap(initial.giftWrap);
    setGiftNote(initial.giftNote);
    setApplyPastCredit(initial.applyPastCredit);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      const payload: PersistedState = {
        items,
        saved,
        giftWrap,
        giftNote,
        applyPastCredit,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {}
  }, [hydrated, items, saved, giftWrap, giftNote, applyPastCredit]);

  const addItem = useCallback(({ slug, sizeId, quantity = 1, vials, openDrawer = true }: AddItemInput) => {
    const product = getProductBySlug(slug);
    if (!product) return;
    const resolvedSize = sizeId && product.sizes.some((s) => s.id === sizeId)
      ? sizeId
      : product.sizes[0].id;
    const vialSignature = vials && vials.length > 0 ? vials.slice().sort().join("-") : "";
    const key = vialSignature ? `${slug}__${resolvedSize}__${vialSignature}` : `${slug}__${resolvedSize}`;

    setItems((prev) => {
      const existing = prev.find((line) => line.key === key);
      if (existing) {
        return prev.map((line) =>
          line.key === key ? { ...line, quantity: line.quantity + quantity } : line
        );
      }
      return [
        ...prev,
        {
          key,
          slug,
          sizeId: resolvedSize,
          quantity,
          vials: vials && vials.length > 0 ? [...vials] : undefined,
        },
      ];
    });
    if (openDrawer) {
      setSavedOpen(false);
      setSearchOpen(false);
      setBagOpen(true);
    }
  }, []);

  const updateQty = useCallback((key: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((line) => (line.key === key ? { ...line, quantity: line.quantity + delta } : line))
        .filter((line) => line.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((line) => line.key !== key));
  }, []);

  const clearBag = useCallback(() => {
    setItems([]);
    setGiftNote("");
  }, []);

  const toggleSaved = useCallback((slug: string) => {
    if (!getProductBySlug(slug)) return;
    setSaved((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  }, []);

  const totals = useMemo(
    () => computeBagTotals(items, applyPastCredit),
    [items, applyPastCredit]
  );

  const bagCount = useMemo(
    () => items.reduce((acc, line) => acc + line.quantity, 0),
    [items]
  );

  const value: StoreContextValue = {
    items,
    saved,
    giftWrap,
    giftNote,
    applyPastCredit,
    totals,
    bagCount,
    savedCount: saved.length,
    bagOpen,
    savedOpen,
    searchOpen,
    setBagOpen,
    setSavedOpen,
    setSearchOpen,
    addItem,
    updateQty,
    removeItem,
    clearBag,
    toggleSaved,
    setGiftWrap,
    setGiftNote,
    setApplyPastCredit,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
