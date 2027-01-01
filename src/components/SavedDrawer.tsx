"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { getProductBySlug } from "@/data/fragrances";
import { useStore } from "@/context/StoreProvider";

export function SavedDrawer() {
  const { savedOpen, setSavedOpen, saved, toggleSaved, addItem } = useStore();

  useEffect(() => {
    if (!savedOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setSavedOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [savedOpen, setSavedOpen]);

  return (
    <AnimatePresence>
      {savedOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Saved scents">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSavedOpen(false)}
            className="absolute inset-0 bg-[#12100E]/50"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-[400px] flex-col overflow-hidden rounded-l-[10px] border-l border-[#DDD6CA] bg-[#FAF8F4] text-[#12100E]"
          >
            <div className="flex h-[68px] shrink-0 items-center justify-between border-b border-[#DDD6CA] px-6">
              <h2 className="font-display text-[25px] font-normal">Saved list</h2>
              <button
                type="button"
                onClick={() => setSavedOpen(false)}
                aria-label="Close saved list"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] hover:bg-[#EFEAE0] orris-focus"
              >
                <X className="h-5 w-5" strokeWidth={1.35} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {saved.length === 0 ? (
                <div className="py-12">
                  <p className="font-display text-[26px] font-normal">Nothing saved yet.</p>
                  <p className="mt-2 text-[14.5px] text-[#635C54]">
                    Tap the heart on any fragrance or home piece to compare them later.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-[#DDD6CA]">
                  {saved.map((slug) => {
                    const product = getProductBySlug(slug);
                    if (!product) return null;
                    return (
                      <li key={slug} className="flex gap-4 py-4 first:pt-0">
                        <Link
                          href={`/product/${product.slug}`}
                          onClick={() => setSavedOpen(false)}
                          className="h-24 w-[76px] shrink-0 overflow-hidden rounded-[6px] bg-[#EFEAE0]"
                        >
                          <img src={product.image} alt={product.imageAlt} className="h-full w-full object-cover" />
                        </Link>
                        <div className="flex flex-1 flex-col justify-between">
                          <div>
                            <Link
                              href={`/product/${product.slug}`}
                              onClick={() => setSavedOpen(false)}
                              className="font-display text-[19px] font-normal leading-tight hover:text-[#7A522B]"
                            >
                              {product.name}
                            </Link>
                            <p className="mt-0.5 text-[13px] text-[#635C54] tabular-nums">
                              ${product.price}
                            </p>
                          </div>
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => addItem({ slug: product.slug, openDrawer: true })}
                              className="rounded-[4px] bg-[#12100E] px-3.5 py-1.5 text-[12.5px] font-medium tracking-[0.02em] text-[#FAF8F4] hover:bg-[#7A522B] orris-focus"
                            >
                              Add to bag
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleSaved(product.slug)}
                              className="text-[12.5px] text-[#635C54] underline underline-offset-4 hover:text-[#12100E] orris-focus"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
