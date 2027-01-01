"use client";

import React, { useState } from "react";
import Link from "next/link";
import { getProductBySlug } from "@/data/fragrances";
import { useStore } from "@/context/StoreProvider";
import { GiftBoxIcon, VialIcon } from "@/components/OrrisIcons";
import { RiseHeading } from "@/components/TextMotion";

export function CheckoutClient() {
  const { items, totals, giftWrap, setGiftWrap, giftNote, setGiftNote, clearBag } = useStore();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [placed, setPlaced] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !address.trim() || !city.trim()) {
      setError("Please fill in your name, valid email, street address, and city.");
      return;
    }
    setError(null);
    clearBag();
    setPlaced(true);
  }

  if (placed) {
    return (
      <section className="bg-[#FAF8F4] py-24">
        <div className="orris-shell max-w-[620px]">
          <RiseHeading
            as="h1"
            text="Order confirmed"
            muted="preparing in Paris."
            mutedClassName="block italic text-[#635C54]"
            className="font-display text-[clamp(2.4rem,4.6vw,3.9rem)] font-normal leading-[1.0] text-[#12100E]"
          />
          <p className="mt-5 text-[15.5px] leading-[1.65] text-[#635C54]">
            This is a demo storefront checkout. No card was charged. Your selected fragrances, free 2 ml try-first vials, and gift note details would ship from our studio within one business day.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex h-12 items-center rounded-[4px] bg-[#12100E] px-7 text-[14px] font-medium tracking-[0.03em] text-[#FAF8F4] hover:bg-[#7A522B]"
          >
            Return home
          </Link>
        </div>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="bg-[#FAF8F4] py-24">
        <div className="orris-shell max-w-[600px]">
          <h1 className="font-display text-[40px] font-normal text-[#12100E]">
            Your bag is empty
          </h1>
          <p className="mt-3 text-[15.5px] text-[#635C54]">
            Add a perfume, home scent, or 3-vial discovery tray before checking out.
          </p>
          <Link
            href="/discovery"
            className="mt-7 inline-flex h-12 items-center rounded-[4px] bg-[#12100E] px-7 text-[14px] font-medium tracking-[0.03em] text-[#FAF8F4] hover:bg-[#7A522B]"
          >
            Build your 3-vial set
          </Link>
        </div>
      </section>
    );
  }

  return (
    <div className="bg-[#FAF8F4] py-12 md:py-20">
      <div className="orris-shell grid gap-10 lg:grid-cols-12 lg:items-start">
        <form onSubmit={submit} noValidate className="space-y-5 lg:col-span-7">
          <h1 className="font-display text-[42px] font-normal text-[#12100E]">Checkout</h1>

          <div>
            <label htmlFor="orris-ck-name" className="mb-1.5 block text-[13.5px] font-medium">Full name</label>
            <input
              id="orris-ck-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-11 w-full rounded-[4px] border border-[#DDD6CA] bg-[#FFFFFF] px-4 text-[14.5px] orris-focus"
            />
          </div>
          <div>
            <label htmlFor="orris-ck-email" className="mb-1.5 block text-[13.5px] font-medium">Email</label>
            <input
              id="orris-ck-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-11 w-full rounded-[4px] border border-[#DDD6CA] bg-[#FFFFFF] px-4 text-[14.5px] orris-focus"
            />
          </div>
          <div>
            <label htmlFor="orris-ck-addr" className="mb-1.5 block text-[13.5px] font-medium">Street address</label>
            <input
              id="orris-ck-addr"
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="h-11 w-full rounded-[4px] border border-[#DDD6CA] bg-[#FFFFFF] px-4 text-[14.5px] orris-focus"
            />
          </div>
          <div>
            <label htmlFor="orris-ck-city" className="mb-1.5 block text-[13.5px] font-medium">City and postal code</label>
            <input
              id="orris-ck-city"
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="h-11 w-full rounded-[4px] border border-[#DDD6CA] bg-[#FFFFFF] px-4 text-[14.5px] orris-focus"
            />
          </div>

          <div className="border-t border-[#DDD6CA] pt-5">
            <label className="flex cursor-pointer items-center gap-2.5 text-[14px]">
              <input
                type="checkbox"
                checked={giftWrap}
                onChange={(e) => setGiftWrap(e.target.checked)}
                className="h-4 w-4 accent-[#12100E]"
              />
              <GiftBoxIcon className="h-4 w-4 text-[#7A522B]" />
              <span>Include free linen gift box and card</span>
            </label>
            {giftWrap && (
              <div className="mt-3">
                <label htmlFor="orris-ck-note" className="mb-1 block text-[13px] text-[#635C54]">Card message</label>
                <textarea
                  id="orris-ck-note"
                  rows={2}
                  value={giftNote}
                  onChange={(e) => setGiftNote(e.target.value.slice(0, 180))}
                  className="w-full rounded-[4px] border border-[#DDD6CA] bg-[#FFFFFF] p-3 text-[14px] orris-focus"
                />
              </div>
            )}
          </div>

          {error && <p role="alert" className="text-[13.5px] text-[#7A3524]">{error}</p>}

          <button
            type="submit"
            className="inline-flex h-12 w-full items-center justify-center rounded-[4px] bg-[#12100E] px-8 text-[14px] font-medium tracking-[0.03em] text-[#FAF8F4] transition-colors hover:bg-[#7A522B] sm:w-auto orris-focus"
          >
            Place demo order (${totals.freeShipping ? totals.total : totals.total + 12})
          </button>
        </form>

        <aside className="rounded-[10px] border border-[#DDD6CA] bg-[#FFFFFF] p-6 lg:col-span-5">
          <h2 className="font-display text-[28px] font-normal text-[#12100E]">Order summary</h2>

          <ul className="mt-5 divide-y divide-[#DDD6CA]">
            {items.map((line) => {
              const p = getProductBySlug(line.slug);
              if (!p) return null;
              const size = p.sizes.find((s) => s.id === line.sizeId) ?? p.sizes[0];
              return (
                <li key={line.key} className="flex justify-between gap-4 py-3 text-[14px]">
                  <div>
                    <p className="font-medium text-[#12100E]">
                      {p.name} x {line.quantity}
                    </p>
                    <p className="text-[12.5px] text-[#635C54]">{size.label}</p>
                    {line.vials && (
                      <p className="text-[12px] text-[#635C54]">
                        {line.vials.map((v) => getProductBySlug(v)?.shortName ?? v).join(", ")}
                      </p>
                    )}
                  </div>
                  <span className="shrink-0 tabular-nums">${size.price * line.quantity}</span>
                </li>
              );
            })}
          </ul>

          {totals.sampleVialLabels.length > 0 && (
            <div className="mt-4 border-t border-[#DDD6CA] pt-4 text-[13px] text-[#12100E]">
              <p className="flex items-center gap-2 font-medium">
                <VialIcon className="h-4 w-4 text-[#7A522B]" />
                <span>Free 2 ml try-first vials included</span>
              </p>
              <ul className="mt-1 space-y-0.5 pl-6 text-[#635C54]">
                {totals.sampleVialLabels.map((l, i) => (
                  <li key={`${l}-${i}`}>{l}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-5 space-y-1.5 border-t border-[#DDD6CA] pt-4 text-[14px]">
            <div className="flex justify-between text-[#635C54]">
              <span>Subtotal</span>
              <span className="tabular-nums">${totals.subtotal}</span>
            </div>
            {totals.discoveryCreditApplied > 0 && (
              <div className="flex justify-between font-medium text-[#1F352B]">
                <span>Discovery Set credit</span>
                <span className="tabular-nums">-${totals.discoveryCreditApplied}</span>
              </div>
            )}
            {totals.pairingSavings > 0 && (
              <div className="flex justify-between font-medium text-[#1F352B]">
                <span>Pairing discount (12%)</span>
                <span className="tabular-nums">-${totals.pairingSavings}</span>
              </div>
            )}
            <div className="flex justify-between text-[#635C54]">
              <span>Shipping</span>
              <span>{totals.freeShipping ? "Free" : "$12"}</span>
            </div>
            <div className="flex justify-between border-t border-[#DDD6CA] pt-3 text-[16px] font-medium text-[#12100E]">
              <span>Total</span>
              <span className="tabular-nums">${totals.freeShipping ? totals.total : totals.total + 12}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
