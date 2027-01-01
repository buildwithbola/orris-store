"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Heart, Plus, Star } from "lucide-react";
import { type Product } from "@/data/fragrances";
import { useStore } from "@/context/StoreProvider";

interface ProductCardProps {
  product: Product;
  showQuickAdd?: boolean;
  showSizeToggle?: boolean;
  aspectClass?: string;
}

export function ProductCard({
  product,
  showQuickAdd = false,
  showSizeToggle = false,
  aspectClass = "aspect-[4/5]",
}: ProductCardProps) {
  const { saved, toggleSaved, addItem } = useStore();
  const [sizeId, setSizeId] = useState(product.sizes[0].id);
  const activeSize = product.sizes.find((s) => s.id === sizeId) ?? product.sizes[0];
  const isSaved = saved.includes(product.slug);

  return (
    <article className="group flex h-full flex-col rounded-[10px] border border-[#DDD6CA] bg-[#FFFFFF] p-2.5 transition-transform duration-300 hover:-translate-y-0.5 sm:p-3">
      <div className={`relative w-full overflow-hidden rounded-[6px] bg-[#EFEAE0] ${aspectClass}`}>
        <Link href={`/product/${product.slug}`} className="block h-full w-full orris-focus">
          <img
            src={product.image}
            alt={product.imageAlt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        </Link>

        {product.badge && (
          <span className="pointer-events-none absolute left-2 top-2 rounded-[4px] bg-[#12100E] px-2.5 py-0.5 text-[10.5px] font-medium tracking-[0.03em] text-[#FAF8F4] sm:left-3 sm:top-3 sm:px-3 sm:py-1 sm:text-[11px]">
            {product.badge}
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleSaved(product.slug)}
          aria-label={isSaved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
          aria-pressed={isSaved}
          className="absolute right-2 top-2 inline-flex h-8 w-8 items-center justify-center rounded-[4px] border border-[#12100E]/12 bg-[#FAF8F4]/92 text-[#12100E] backdrop-blur-sm transition-colors hover:bg-[#FFFFFF] sm:right-2.5 sm:top-2.5 sm:h-9 sm:w-9 orris-focus"
        >
          <Heart
            className="h-3.5 w-3.5 sm:h-4 sm:w-4"
            strokeWidth={1.35}
            fill={isSaved ? "#7A522B" : "none"}
            color={isSaved ? "#7A522B" : "currentColor"}
          />
        </button>
      </div>

      <div className="mt-3 flex flex-1 flex-col gap-1.5 px-0.5 sm:mt-3.5 sm:gap-2">
        <div className="flex items-start justify-between gap-2">
          <Link
            href={`/product/${product.slug}`}
            className="min-w-0 truncate font-display text-[16px] font-normal leading-snug text-[#12100E] hover:text-[#7A522B] sm:text-[20px] orris-focus"
          >
            {product.name}
          </Link>
          <span className="shrink-0 pt-0.5 text-[13.5px] font-medium text-[#12100E] tabular-nums sm:text-[14.5px]">
            ${activeSize.price}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2 text-[11.5px] text-[#635C54] sm:text-[12.5px]">
          <span className="truncate">
            {product.roomCoverage ? product.burnLife : product.concentration}
          </span>
          <span className="flex shrink-0 items-center gap-0.5 text-[#12100E]">
            <Star className="h-3 w-3 fill-[#D4AF72] text-[#D4AF72]" strokeWidth={1.35} aria-hidden="true" />
            <span className="font-medium tabular-nums">{product.rating.toFixed(1)}</span>
          </span>
        </div>

        <p className="line-clamp-1 text-[11.5px] text-[#635C54] sm:text-[12.5px]">
          {product.noteLine}
        </p>

        {showSizeToggle && product.sizes.length > 1 && (
          <div className="mt-1 inline-flex w-fit rounded-[4px] border border-[#DDD6CA] bg-[#EFEAE0] p-0.5">
            {product.sizes.map((s) => {
              const selected = s.id === activeSize.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSizeId(s.id)}
                  aria-pressed={selected}
                  className={`rounded-[3px] px-2.5 py-1 text-[11.5px] font-medium transition-colors orris-focus ${
                    selected
                      ? "bg-[#12100E] text-[#FAF8F4]"
                      : "text-[#635C54] hover:text-[#12100E]"
                  }`}
                >
                  {s.label}
                </button>
              );
            })}
          </div>
        )}

        {showQuickAdd && (
          <button
            type="button"
            onClick={() =>
              addItem({
                slug: product.slug,
                sizeId: activeSize.id,
                openDrawer: true,
              })
            }
            className="mt-auto inline-flex h-10 w-full items-center justify-center gap-1 rounded-[4px] bg-[#12100E] px-3 text-[12.5px] font-medium tracking-[0.03em] text-[#FAF8F4] transition-colors hover:bg-[#7A522B] sm:text-[13px] orris-focus"
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={1.35} />
            <span className="sm:hidden">Add (${activeSize.price})</span>
            <span className="hidden sm:inline">Add to bag (${activeSize.price})</span>
          </button>
        )}
      </div>
    </article>
  );
}
