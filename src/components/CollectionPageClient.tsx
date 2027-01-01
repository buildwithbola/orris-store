"use client";

import React, { useMemo, useState } from "react";
import { PRODUCTS, type ScentFamily } from "@/data/fragrances";
import { type CollectionSpec } from "@/data/collections";
import { ProductCard } from "@/components/ProductCard";
import { RiseHeading } from "@/components/TextMotion";

const FAMILY_FILTERS: ("All" | ScentFamily)[] = [
  "All",
  "Iris and green",
  "Wood and smoke",
  "Rain and root",
  "Warm resin",
];

export function CollectionPageClient({ collection }: { collection: CollectionSpec }) {
  const [family, setFamily] = useState<"All" | ScentFamily>("All");
  const [sort, setSort] = useState<"featured" | "price-asc" | "price-desc">("featured");

  const items = useMemo(() => {
    let pool = PRODUCTS.filter((p) => collection.categories.includes(p.category));
    if (family !== "All") pool = pool.filter((p) => p.family === family);
    if (sort === "price-asc") pool.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") pool.sort((a, b) => b.price - a.price);
    return pool;
  }, [collection.categories, family, sort]);

  return (
    <div className="bg-[#FAF8F4]">
      <section className="border-b border-[#DDD6CA] bg-[#EFEAE0] py-12 md:py-16">
        <div className="orris-shell grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="min-w-0 lg:col-span-6">
            <RiseHeading
              as="h1"
              text={collection.title}
              muted={collection.mutedTitle}
              mutedClassName="block italic text-[#635C54]"
              className="font-display text-[clamp(2.4rem,4.6vw,4.2rem)] font-normal leading-[1.0] tracking-[-0.02em] text-[#12100E]"
            />
            <p className="mt-4 max-w-[46ch] text-[15.5px] leading-[1.6] text-[#635C54]">
              {collection.description}
            </p>
          </div>
          <div className="min-w-0 lg:col-span-6">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-[10px] bg-[#DDD6CA]">
              <img
                src={collection.heroImage}
                alt={collection.heroAlt}
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="orris-shell">
          <div className="flex flex-col gap-4 border-b border-[#DDD6CA] pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="no-scrollbar flex items-center gap-5 overflow-x-auto">
              {FAMILY_FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFamily(f)}
                  className={`shrink-0 whitespace-nowrap pb-2 text-[14px] tracking-[0.02em] orris-focus ${
                    family === f
                      ? "border-b-[1.5px] border-[#7A522B] font-medium text-[#12100E]"
                      : "border-b-[1.5px] border-transparent text-[#635C54] hover:text-[#12100E]"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            <select
              aria-label="Sort collection"
              value={sort}
              onChange={(e) => setSort(e.target.value as "featured" | "price-asc" | "price-desc")}
              className="h-10 appearance-none rounded-[4px] border border-[#DDD6CA] bg-[#FFFFFF] px-4 pr-8 text-[13.5px] text-[#12100E] orris-focus"
            >
              <option value="featured">Featured order</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
            </select>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
            {items.map((product) => (
              <ProductCard key={product.slug} product={product} showQuickAdd />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
