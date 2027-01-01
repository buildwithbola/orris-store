"use client";

import React, { useState } from "react";
import Link from "next/link";
import { OrrisLogo } from "@/components/OrrisLogo";

export function Footer() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setError("Enter a valid email address.");
      setSubmitted(false);
      return;
    }
    setError(null);
    setSubmitted(true);
    setEmail("");
  }

  return (
    <footer className="w-full bg-[#12100E] text-[#FAF8F4]">
      <div className="orris-shell pb-20 pt-16 md:pb-24 md:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Link href="/" aria-label="ORRIS home" className="inline-flex orris-focus-light">
              <OrrisLogo tone="light" size="md" />
            </Link>

            <p className="mt-5 max-w-[36ch] text-[14.5px] leading-[1.6] text-[#FAF8F4]/70">
              Small-batch eau de parfum, 2 ml try-first vials, and stoneware home scent bottled between Paris and Grasse.
            </p>
            <p className="mt-4 text-[13.5px] leading-[1.6] text-[#FAF8F4]/82">
              14 Rue de Turenne, Paris
              <br />
              Tuesday to Sunday, 11:00 to 19:00
            </p>

            {submitted ? (
              <p className="mt-6 inline-flex rounded-[4px] border border-[#D4AF72]/40 bg-white/5 px-4 py-2 text-[13.5px] text-[#D4AF72]">
                You are on the list for seasonal batch notes.
              </p>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 max-w-sm">
                <label htmlFor="orris-footer-email" className="mb-2 block text-[12.5px] text-[#FAF8F4]/65">
                  Seasonal batch notes
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="orris-footer-email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    aria-invalid={Boolean(error)}
                    className="h-11 min-w-0 flex-1 rounded-[4px] border border-white/20 bg-white/5 px-4 text-[14px] text-[#FAF8F4] placeholder:text-[#FAF8F4]/40 focus:border-[#D4AF72] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex h-11 shrink-0 items-center rounded-[4px] bg-[#D4AF72] px-5 text-[13.5px] font-medium tracking-[0.03em] text-[#12100E] transition-colors hover:bg-[#E3C48E] orris-focus-light"
                  >
                    Join
                  </button>
                </div>
                {error && (
                  <p role="alert" className="mt-2 text-[12.5px] text-[#D4AF72]">
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h2 className="text-[13px] font-medium tracking-[0.03em] text-[#FAF8F4]">Perfumes</h2>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#FAF8F4]/68">
                <li><Link href="/shop" className="hover:text-[#D4AF72] orris-focus-light">All fragrances</Link></li>
                <li><Link href="/collections/perfume" className="hover:text-[#D4AF72] orris-focus-light">Eau de parfum</Link></li>
                <li><Link href="/collections/home" className="hover:text-[#D4AF72] orris-focus-light">Home scent</Link></li>
                <li><Link href="/discovery" className="hover:text-[#D4AF72] orris-focus-light">3-vial discovery set</Link></li>
              </ul>
            </div>

            <div>
              <h2 className="text-[13px] font-medium tracking-[0.03em] text-[#FAF8F4]">The House</h2>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#FAF8F4]/68">
                <li><Link href="/atlas" className="hover:text-[#D4AF72] orris-focus-light">Scent Organ</Link></li>
                <li><Link href="/provenance" className="hover:text-[#D4AF72] orris-focus-light">Ingredients and allergens</Link></li>
                <li><Link href="/journal" className="hover:text-[#D4AF72] orris-focus-light">Journal</Link></li>
                <li><Link href="/about" className="hover:text-[#D4AF72] orris-focus-light">Our story</Link></li>
              </ul>
            </div>

            <div>
              <h2 className="text-[13px] font-medium tracking-[0.03em] text-[#FAF8F4]">Salon</h2>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#FAF8F4]/68">
                <li><a href="mailto:bonjour@orris.parfum" className="hover:text-[#D4AF72] orris-focus-light">bonjour@orris.parfum</a></li>
                <li><Link href="/contact" className="hover:text-[#D4AF72] orris-focus-light">Write to our salon</Link></li>
                <li><Link href="/checkout" className="hover:text-[#D4AF72] orris-focus-light">Checkout</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-white/12 pt-6 text-[13px] text-[#FAF8F4]/55 sm:flex-row sm:items-center">
          <p>Copyright 2026 ORRIS Parfums. Free shipping on orders over $100.</p>
          <p>Every 50 ml bottle includes a 2 ml try-first vial</p>
        </div>
      </div>
    </footer>
  );
}
