"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";
import { PERFUMES, type Product } from "@/data/fragrances";
import { useStore } from "@/context/StoreProvider";
import { RiseHeading } from "@/components/TextMotion";

function CounterBottleCard({
  product,
  isLastOddMobile,
}: {
  product: Product;
  isLastOddMobile: boolean;
}) {
  const { addItem, saved, toggleSaved } = useStore();
  const [sizeId, setSizeId] = useState(product.sizes[0].id);
  const activeSize = product.sizes.find((s) => s.id === sizeId) ?? product.sizes[0];
  const isSaved = saved.includes(product.slug);
  const showBestseller = product.slug === "iris-no-1-pallida";

  return (
    <article
      className={`h-full ${
        isLastOddMobile
          ? "col-span-2 grid grid-cols-2 items-center gap-3.5 sm:col-span-1 sm:flex sm:flex-col sm:items-stretch sm:gap-0"
          : "flex flex-col"
      }`}
    >
      {/* Unobstructed portrait bottle frame */}
      <div className="relative overflow-hidden rounded-[8px] bg-[#EFEAE0]">
        <Link
          href={`/product/${product.slug}`}
          className="block aspect-[4/5] w-full overflow-hidden orris-focus"
        >
          <img
            src={product.image}
            alt={product.imageAlt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
          />
        </Link>

        {showBestseller && (
          <span className="pointer-events-none absolute left-2.5 top-2.5 rounded-[4px] bg-[#12100E] px-2.5 py-0.5 text-[11px] font-medium tracking-[0.02em] text-[#FAF8F4]">
            Bestseller
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleSaved(product.slug)}
          aria-pressed={isSaved}
          aria-label={isSaved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
          className="absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-[4px] border border-[#12100E]/10 bg-[#FAF8F4]/92 text-[#12100E] backdrop-blur-sm transition-colors hover:bg-[#FAF8F4] orris-focus"
        >
          <Heart
            className="h-3.5 w-3.5"
            strokeWidth={1.35}
            fill={isSaved ? "#7A522B" : "none"}
            color={isSaved ? "#7A522B" : "currentColor"}
          />
        </button>
      </div>

      {/* Calm open counter details below the bottle */}
      <div
        className={`flex flex-col ${
          isLastOddMobile ? "py-1 sm:flex-1 sm:pb-0 sm:pt-3.5" : "flex-1 pt-3 sm:pt-3.5"
        }`}
      >
        <div className="flex items-start justify-between gap-1.5 sm:gap-2">
          <Link href={`/product/${product.slug}`} className="min-w-0 group orris-focus">
            <h3 className="font-display text-[15.5px] font-normal leading-[1.2] tracking-[-0.01em] text-[#12100E] transition-colors group-hover:text-[#7A522B] sm:text-[18px]">
              {product.name}
            </h3>
          </Link>
          <span className="shrink-0 pt-0.5 text-[13px] font-medium tabular-nums text-[#12100E] sm:text-[13.5px]">
            ${activeSize.price}
          </span>
        </div>

        <p className="mt-1 line-clamp-2 text-[12px] leading-[1.4] text-[#635C54] sm:text-[12.5px]">
          {product.noteLine}
        </p>

        {/* Bottom-pinned size toggle and action button for exact row alignment */}
        <div className="mt-auto pt-3">
          <div className="flex items-center justify-between gap-2 text-[12px]">
            <div
              className="flex items-center gap-3"
              role="group"
              aria-label={`Choose bottle size for ${product.name}`}
            >
              {product.sizes.map((size) => {
                const selected = size.id === activeSize.id;
                return (
                  <button
                    key={size.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setSizeId(size.id)}
                    className={`pb-0.5 tabular-nums transition-colors orris-focus ${
                      selected
                        ? "border-b border-[#7A522B] font-medium text-[#12100E]"
                        : "border-b border-transparent text-[#635C54] hover:text-[#12100E]"
                    }`}
                  >
                    {size.label}
                  </button>
                );
              })}
            </div>

            <span
              className={`shrink-0 ${
                activeSize.includesSample ? "font-medium text-[#7A522B]" : "text-[#635C54]"
              }`}
            >
              {activeSize.includesSample ? "2 ml vial" : "Travel"}
            </span>
          </div>

          <button
            type="button"
            onClick={() =>
              addItem({ slug: product.slug, sizeId: activeSize.id, openDrawer: true })
            }
            className="mt-3 inline-flex h-10 w-full items-center justify-center rounded-[4px] bg-[#12100E] px-3 text-[12.5px] font-medium tracking-[0.03em] text-[#FAF8F4] transition-colors duration-200 hover:bg-[#7A522B] orris-focus"
          >
            Add to bag
          </button>
        </div>
      </div>
    </article>
  );
}

export function BestsellersPerfumeShop() {
  return (
    <section
      id="shop-bestsellers"
      className="w-full scroll-mt-[68px] bg-[#FAF8F4] py-14 text-[#12100E] md:py-24"
    >
      <div className="orris-shell">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <RiseHeading
              as="h2"
              text="The five extraits."
              className="font-display text-[32px] font-normal leading-[1.08] tracking-[-0.02em] sm:text-[46px]"
            />
            <p className="mt-2 text-[14.5px] leading-[1.55] text-[#635C54]">
              Every 50 ml bottle ships with a free 2 ml try-first vial.
            </p>
          </div>

          <Link
            href="/collections/perfume"
            className="group inline-flex w-fit shrink-0 items-center gap-1.5 border-b border-[#12100E]/25 pb-1 text-[13.5px] font-medium tracking-[0.02em] text-[#12100E] transition-colors hover:border-[#7A522B] hover:text-[#7A522B] orris-focus"
          >
            <span>View all perfumes</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
              strokeWidth={1.35}
            />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-x-3.5 gap-y-8 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-5">
          {PERFUMES.map((product, idx) => (
            <CounterBottleCard
              key={product.slug}
              product={product}
              isLastOddMobile={idx === PERFUMES.length - 1 && PERFUMES.length % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
