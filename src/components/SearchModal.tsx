"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Search, X } from "lucide-react";
import { PRODUCTS } from "@/data/fragrances";
import { useStore } from "@/context/StoreProvider";

export function SearchModal() {
  const { searchOpen, setSearchOpen } = useStore();
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!searchOpen) {
      setQuery("");
      return;
    }
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setSearchOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [searchOpen, setSearchOpen]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter((p) =>
      `${p.name} ${p.noteLine} ${p.family ?? ""} ${p.category} ${p.summary}`
        .toLowerCase()
        .includes(q)
    );
  }, [query]);

  return (
    <AnimatePresence>
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-20"
          role="dialog"
          aria-modal="true"
          aria-label="Search fragrances"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
            className="absolute inset-0 bg-[#12100E]/50"
          />

          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-[640px] overflow-hidden rounded-[8px] border border-[#DDD6CA] bg-[#FAF8F4] text-[#12100E]"
          >
            <div className="flex items-center gap-3 border-b border-[#DDD6CA] px-5 py-4">
              <Search className="h-4 w-4 shrink-0 text-[#635C54]" strokeWidth={1.35} />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoFocus
                aria-label="Search by scent, note, or room"
                placeholder="Search iris, cedar, candle, vetiver..."
                className="h-9 flex-1 bg-transparent text-[15px] text-[#12100E] placeholder:text-[#635C54] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] hover:bg-[#EFEAE0] orris-focus"
              >
                <X className="h-4 w-4" strokeWidth={1.35} />
              </button>
            </div>

            <div className="max-h-[380px] overflow-y-auto p-5">
              {matches.length === 0 ? (
                <p className="py-6 text-[14.5px] text-[#635C54]">
                  No matches found. Try searching fig, cedar, rain, or candle.
                </p>
              ) : (
                <ul className="divide-y divide-[#DDD6CA]">
                  {matches.map((p) => (
                    <li key={p.slug}>
                      <Link
                        href={`/product/${p.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="-mx-2 flex items-center gap-4 rounded-[6px] px-2 py-3 hover:bg-[#EFEAE0] orris-focus"
                      >
                        <img src={p.image} alt={p.imageAlt} className="h-14 w-12 shrink-0 rounded-[4px] bg-[#EFEAE0] object-cover" />
                        <div className="min-w-0 flex-1">
                          <p className="font-display text-[19px] font-normal leading-tight">{p.name}</p>
                          <p className="mt-0.5 text-[12.5px] font-medium text-[#7A522B]">
                            {p.noteLine}
                          </p>
                        </div>
                        <span className="shrink-0 text-[14px] font-medium tabular-nums">${p.price}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
