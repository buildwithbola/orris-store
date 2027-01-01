"use client";

import React, { useMemo, useState } from "react";
import { PRODUCTS, type ProductCategory, type ScentFamily } from "@/data/fragrances";
import { ProductCard } from "@/components/ProductCard";
import { RiseHeading } from "@/components/TextMotion";

const CATEGORIES: ("All" | ProductCategory)[] = ["All", "Perfume", "Home", "Discovery"];
const FAMILIES: ("All families" | ScentFamily)[] = [
  "All families",
  "Iris and green",
  "Wood and smoke",
  "Rain and root",
  "Warm resin",
];

export function ShopClient() {
  const [cat, setCat] = useState<"All" | ProductCategory>("All");
  const [family, setFamily] = useState<"All families" | ScentFamily>("All families");
  const [sort, setSort] = useState<"featured" | "price-asc" | "price-desc">("featured");

  const list = useMemo(() => {
    let out = PRODUCTS.slice();
    if (cat !== "All") out = out.filter((p) => p.category === cat);
    if (family !== "All families") out = out.filter((p) => p.family === family);
    if (sort === "price-asc") out.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") out.sort((a, b) => b.price - a.price);
    return out;
  }, [cat, family, sort]);

  return (
    <div className="bg-[#FAF8F4]">
      <section className="border-b border-[#DDD6CA] bg-[#EFEAE0] py-14 md:py-20">
        <div className="orris-shell">
          <RiseHeading
            as="h1"
            text="All fragrances"
            muted="and home objects."
            mutedClassName="block italic text-[#635C54] sm:inline"
            className="font-display text-[clamp(2.4rem,4.6vw,4.2rem)] font-normal leading-[1.0] tracking-[-0.02em] text-[#12100E]"
          />
          <p className="mt-4 max-w-[52ch] text-[15.5px] leading-[1.6] text-[#635C54]">
            Five small-batch perfumes with a free 2 ml vial per 50 ml bottle, four home pieces, and the 3-vial discovery tray.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="orris-shell">
          <div className="flex flex-col gap-5 border-b border-[#DDD6CA] pb-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-5" role="tablist" aria-label="Filter by category">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  role="tab"
                  aria-selected={cat === c}
                  onClick={() => setCat(c)}
                  className={`whitespace-nowrap pb-2 text-[14px] tracking-[0.02em] transition-colors orris-focus ${
                    cat === c
                      ? "border-b-[1.5px] border-[#7A522B] font-medium text-[#12100E]"
                      : "border-b-[1.5px] border-transparent text-[#635C54] hover:text-[#12100E]"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <select
                aria-label="Filter by scent family"
                value={family}
                onChange={(e) => setFamily(e.target.value as "All families" | ScentFamily)}
                className="h-10 appearance-none rounded-[4px] border border-[#DDD6CA] bg-[#FFFFFF] px-4 pr-8 text-[13.5px] text-[#12100E] orris-focus"
              >
                {FAMILIES.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>

              <select
                aria-label="Sort products"
                value={sort}
                onChange={(e) => setSort(e.target.value as "featured" | "price-asc" | "price-desc")}
                className="h-10 appearance-none rounded-[4px] border border-[#DDD6CA] bg-[#FFFFFF] px-4 pr-8 text-[13.5px] text-[#12100E] orris-focus"
              >
                <option value="featured">Featured order</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
              </select>
            </div>
          </div>

          <p className="mt-6 text-[13px] text-[#635C54] tabular-nums">
            Showing {list.length} {list.length === 1 ? "item" : "items"}
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
            {list.map((product) => (
              <ProductCard key={product.slug} product={product} showQuickAdd />
            ))}
          </div>

          {list.length === 0 && (
            <div className="py-16">
              <p className="font-display text-[26px]">No items match this filter.</p>
              <button
                type="button"
                onClick={() => {
                  setCat("All");
                  setFamily("All families");
                }}
                className="mt-4 inline-flex h-11 items-center rounded-[4px] border border-[#12100E] px-6 text-[13.5px] font-medium text-[#12100E] hover:bg-[#12100E] hover:text-[#FAF8F4]"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
