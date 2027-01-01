"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus, Trash2, X } from "lucide-react";
import {
  FREE_SHIPPING_THRESHOLD,
  getProductBySlug,
} from "@/data/fragrances";
import { useStore } from "@/context/StoreProvider";
import { GiftBoxIcon, VialIcon } from "./OrrisIcons";

export function BagDrawer() {
  const {
    bagOpen,
    setBagOpen,
    items,
    totals,
    giftWrap,
    setGiftWrap,
    giftNote,
    setGiftNote,
    applyPastCredit,
    setApplyPastCredit,
    updateQty,
    removeItem,
  } = useStore();

  useEffect(() => {
    if (!bagOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setBagOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [bagOpen, setBagOpen]);

  const progressPct = Math.min(100, Math.round((totals.total / FREE_SHIPPING_THRESHOLD) * 100));

  return (
    <AnimatePresence>
      {bagOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping bag">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setBagOpen(false)}
            className="absolute inset-0 bg-[#12100E]/50"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-[440px] flex-col overflow-hidden rounded-l-[10px] border-l border-[#DDD6CA] bg-[#FAF8F4] text-[#12100E]"
          >
            <div className="flex h-[68px] shrink-0 items-center justify-between border-b border-[#DDD6CA] px-6">
              <h2 className="font-display text-[25px] font-normal">Your bag</h2>
              <button
                type="button"
                onClick={() => setBagOpen(false)}
                aria-label="Close bag"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] hover:bg-[#EFEAE0] orris-focus"
              >
                <X className="h-5 w-5" strokeWidth={1.35} />
              </button>
            </div>

            {items.length > 0 && (
              <div className="shrink-0 border-b border-[#DDD6CA] bg-[#EFEAE0] px-6 py-3">
                <p className="text-[13px] text-[#12100E]">
                  {totals.freeShipping
                    ? "Free shipping unlocked on this order."
                    : `Add $${totals.shippingRemaining} more for free shipping.`}
                </p>
                <div className="mt-2 h-[3px] w-full bg-[#DDD6CA]">
                  <div
                    style={{ width: `${progressPct}%` }}
                    className={`h-full transition-all duration-300 ${
                      totals.freeShipping ? "bg-[#1F352B]" : "bg-[#12100E]"
                    }`}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="py-12">
                  <p className="font-display text-[28px] font-normal text-[#12100E]">Your bag is empty.</p>
                  <p className="mt-2 text-[14.5px] text-[#635C54]">
                    Start with a custom 3-vial discovery set and apply the full $38 toward your next 50 ml bottle.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                      href="/discovery"
                      onClick={() => setBagOpen(false)}
                      className="inline-flex h-11 items-center rounded-[4px] bg-[#12100E] px-6 text-[13.5px] font-medium tracking-[0.03em] text-[#FAF8F4] hover:bg-[#7A522B] orris-focus"
                    >
                      Build a 3-vial set
                    </Link>
                    <Link
                      href="/shop"
                      onClick={() => setBagOpen(false)}
                      className="inline-flex h-11 items-center rounded-[4px] border border-[#12100E] px-6 text-[13.5px] font-medium tracking-[0.03em] text-[#12100E] hover:bg-[#EFEAE0] orris-focus"
                    >
                      Shop all
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  <ul className="divide-y divide-[#DDD6CA]">
                    {items.map((line) => {
                      const product = getProductBySlug(line.slug);
                      if (!product) return null;
                      const size = product.sizes.find((s) => s.id === line.sizeId) ?? product.sizes[0];
                      return (
                        <li key={line.key} className="flex gap-4 py-4 first:pt-0">
                          <Link
                            href={`/product/${product.slug}`}
                            onClick={() => setBagOpen(false)}
                            className="h-24 w-[76px] shrink-0 overflow-hidden rounded-[6px] bg-[#EFEAE0] orris-focus"
                          >
                            <img src={product.image} alt={product.imageAlt} className="h-full w-full object-cover" />
                          </Link>

                          <div className="flex min-w-0 flex-1 flex-col justify-between">
                            <div>
                              <div className="flex items-start justify-between gap-2">
                                <Link
                                  href={`/product/${product.slug}`}
                                  onClick={() => setBagOpen(false)}
                                  className="font-display text-[19px] font-normal leading-tight text-[#12100E] hover:text-[#7A522B]"
                                >
                                  {product.name}
                                </Link>
                                <span className="shrink-0 text-[14px] font-medium tabular-nums">
                                  ${size.price * line.quantity}
                                </span>
                              </div>
                              <p className="mt-0.5 text-[12.5px] font-medium text-[#7A522B]">
                                {size.label}
                              </p>
                              {line.vials && line.vials.length > 0 && (
                                <p className="mt-1 text-[12px] leading-[1.45] text-[#635C54]">
                                  {line.vials
                                    .map((slug) => getProductBySlug(slug)?.shortName ?? slug)
                                    .join(", ")}
                                </p>
                              )}
                            </div>

                            <div className="mt-3 flex items-center justify-between">
                              <div className="flex items-center rounded-[4px] border border-[#DDD6CA] bg-[#FFFFFF]">
                                <button
                                  type="button"
                                  onClick={() => updateQty(line.key, -1)}
                                  aria-label={`Decrease quantity of ${product.name}`}
                                  className="inline-flex h-8 w-8 items-center justify-center rounded-l-[4px] hover:bg-[#EFEAE0] orris-focus"
                                >
                                  <Minus className="h-3.5 w-3.5" strokeWidth={1.35} />
                                </button>
                                <span className="w-8 text-center text-[13px] font-medium tabular-nums">
                                  {line.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateQty(line.key, 1)}
                                  aria-label={`Increase quantity of ${product.name}`}
                                  className="inline-flex h-8 w-8 items-center justify-center rounded-r-[4px] hover:bg-[#EFEAE0] orris-focus"
                                >
                                  <Plus className="h-3.5 w-3.5" strokeWidth={1.35} />
                                </button>
                              </div>

                              <button
                                type="button"
                                onClick={() => removeItem(line.key)}
                                aria-label={`Remove ${product.name}`}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-[4px] text-[#635C54] hover:text-[#12100E] orris-focus"
                              >
                                <Trash2 className="h-4 w-4" strokeWidth={1.35} />
                              </button>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  {totals.sampleVialLabels.length > 0 && (
                    <div className="border-t border-[#DDD6CA] pt-4">
                      <div className="flex items-center gap-2 text-[13px] font-medium text-[#12100E]">
                        <VialIcon className="h-4 w-4 text-[#7A522B]" />
                        <span>Included free outside the sealed box</span>
                      </div>
                      <ul className="mt-1.5 space-y-1 pl-6 text-[12.5px] text-[#635C54]">
                        {totals.sampleVialLabels.map((label, idx) => (
                          <li key={`${label}-${idx}`}>{label}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {totals.fullBottleCount > 0 && !totals.hasDiscoverySet && (
                    <label className="flex cursor-pointer items-start gap-3 border-t border-[#DDD6CA] pt-4 text-[13px] text-[#12100E]">
                      <input
                        type="checkbox"
                        checked={applyPastCredit}
                        onChange={(e) => setApplyPastCredit(e.target.checked)}
                        className="mt-0.5 h-4 w-4 accent-[#12100E]"
                      />
                      <span>Apply my $38 credit from a previous Discovery Set</span>
                    </label>
                  )}

                  <div className="border-t border-[#DDD6CA] pt-4">
                    <label className="flex cursor-pointer items-center gap-2.5 text-[13.5px] text-[#12100E]">
                      <input
                        type="checkbox"
                        checked={giftWrap}
                        onChange={(e) => setGiftWrap(e.target.checked)}
                        className="h-4 w-4 accent-[#12100E]"
                      />
                      <GiftBoxIcon className="h-4 w-4 text-[#7A522B]" />
                      <span>Complimentary linen gift box and note card</span>
                    </label>
                    {giftWrap && (
                      <div className="mt-3">
                        <label htmlFor="orris-bag-note" className="mb-1 block text-[12.5px] text-[#635C54]">
                          Card message
                        </label>
                        <textarea
                          id="orris-bag-note"
                          rows={2}
                          value={giftNote}
                          onChange={(e) => setGiftNote(e.target.value.slice(0, 180))}
                          className="w-full rounded-[6px] border border-[#DDD6CA] bg-[#FFFFFF] px-3 py-2 text-[13.5px] text-[#12100E] orris-focus"
                        />
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="shrink-0 border-t border-[#DDD6CA] bg-[#FAF8F4] px-6 py-5">
                <div className="space-y-1.5 text-[14px]">
                  <div className="flex justify-between text-[#635C54]">
                    <span>Subtotal</span>
                    <span className="tabular-nums">${totals.subtotal}</span>
                  </div>
                  {totals.discoveryCreditApplied > 0 && (
                    <div className="flex justify-between font-medium text-[#1F352B]">
                      <span>Discovery Set bottle credit</span>
                      <span className="tabular-nums">-${totals.discoveryCreditApplied}</span>
                    </div>
                  )}
                  {totals.pairingSavings > 0 && (
                    <div className="flex justify-between font-medium text-[#1F352B]">
                      <span>Perfume and home pairing (12%)</span>
                      <span className="tabular-nums">-${totals.pairingSavings}</span>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-[#DDD6CA] pt-2.5 text-[15.5px] font-medium text-[#12100E]">
                    <span>Total</span>
                    <span className="tabular-nums">${totals.total}</span>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  onClick={() => setBagOpen(false)}
                  className="mt-4 inline-flex h-12 w-full items-center justify-center rounded-[4px] bg-[#12100E] text-[14px] font-medium tracking-[0.03em] text-[#FAF8F4] transition-colors hover:bg-[#7A522B] orris-focus"
                >
                  Proceed to checkout
                </Link>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
