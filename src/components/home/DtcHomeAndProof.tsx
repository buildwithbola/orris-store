"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import {
  DISCOVERY_SET_PRICE,
  HOME_SCENTS,
  getProductBySlug,
} from "@/data/fragrances";
import { JOURNAL_POSTS } from "@/data/journal";
import { INITIAL_REVIEWS } from "@/data/reviews";
import { useStore } from "@/context/StoreProvider";
import { RiseHeading } from "@/components/TextMotion";

const FEATURED_REVIEW_IDS = ["rev-1", "rev-6", "rev-7", "rev-9"];

export function DtcHomeAndProof() {
  const { addItem } = useStore();
  const featuredReviews = FEATURED_REVIEW_IDS.map((id) =>
    INITIAL_REVIEWS.find((r) => r.id === id)
  ).filter((r): r is NonNullable<typeof r> => Boolean(r));

  return (
    <>
      {/* Part A: Shoppable 4-Piece Home Fragrance Grid (2-col mobile, 4-col desktop) */}
      <section className="w-full bg-[#EFEAE0] py-16 text-[#12100E] md:py-24">
        <div className="orris-shell">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <RiseHeading
                as="h2"
                text="Scent for"
                muted="every room."
                mutedClassName="block italic text-[#635C54]"
                className="font-display text-[34px] font-normal leading-[1.03] tracking-[-0.02em] sm:text-[50px]"
              />
              <p className="mt-2.5 max-w-[44ch] text-[15px] leading-[1.55] text-[#635C54]">
                Candles, brass incense, room mists, and diffusers matched to our five perfumes.
              </p>
            </div>

            <Link
              href="/collections/home"
              className="group inline-flex h-11 w-fit shrink-0 items-center gap-2 rounded-[4px] border border-[#12100E]/22 bg-[#FAF8F4] px-5 text-[13.5px] font-medium tracking-[0.02em] text-[#12100E] transition-colors hover:bg-[#12100E] hover:text-[#FAF8F4] orris-focus"
            >
              <span>Shop all home</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.35} />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3.5 sm:mt-10 sm:gap-5 lg:grid-cols-4">
            {HOME_SCENTS.map((item) => {
              const defaultSize = item.sizes[0];
              return (
                <article
                  key={item.slug}
                  className="flex h-full flex-col overflow-hidden rounded-[10px] border border-[#DDD6CA] bg-[#FFFFFF]"
                >
                  <Link href={`/product/${item.slug}`} className="block aspect-[4/3] overflow-hidden bg-[#FAF8F4]">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col p-3 sm:p-5">
                    <div className="flex items-center justify-between gap-1.5 text-[11px] text-[#635C54] sm:text-[12px]">
                      <span className="truncate">{item.burnLife ?? item.concentration}</span>
                      <span className="flex shrink-0 items-center gap-0.5 text-[#12100E] sm:gap-1">
                        <Star className="h-3 w-3 fill-[#D4AF72] text-[#D4AF72] sm:h-3.5 sm:w-3.5" strokeWidth={1.35} aria-hidden="true" />
                        <span className="font-medium tabular-nums">{item.rating.toFixed(1)}</span>
                      </span>
                    </div>

                    <Link href={`/product/${item.slug}`} className="mt-1.5 group sm:mt-2">
                      <h3 className="font-display text-[17px] font-normal leading-[1.2] text-[#12100E] group-hover:text-[#7A522B] sm:text-[21px]">
                        {item.name}
                      </h3>
                    </Link>

                    <p className="mt-1 min-h-[2.7em] line-clamp-2 text-[12px] leading-[1.35] text-[#635C54] sm:min-h-0 sm:text-[13px]">
                      {item.noteLine}
                    </p>

                    <div className="mt-auto pt-3 sm:pt-4">
                      <button
                        type="button"
                        onClick={() =>
                          addItem({ slug: item.slug, sizeId: defaultSize.id, openDrawer: true })
                        }
                        className="inline-flex h-10 w-full items-center justify-center rounded-[4px] bg-[#12100E] px-3 text-[12.5px] font-medium tracking-[0.03em] text-[#FAF8F4] transition-colors hover:bg-[#7A522B] sm:h-11 sm:px-4 sm:text-[13px] tabular-nums orris-focus"
                      >
                        <span className="sm:hidden">Add (${defaultSize.price})</span>
                        <span className="hidden sm:inline">Add to bag (${defaultSize.price})</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Part B: Wide-Open Verified Buyer Reviews + Honest Try-First Split */}
      <section className="w-full bg-[#FAF8F4] py-16 text-[#12100E] md:py-24">
        <div className="orris-shell">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left 7 Cols: Wide-open 2x2 verified buyer reviews */}
            <div className="lg:col-span-7">
              <RiseHeading
                as="h2"
                text="Loved by people"
                muted="who wear it daily."
                mutedClassName="block italic text-[#635C54]"
                className="font-display text-[34px] font-normal leading-[1.03] tracking-[-0.02em] sm:text-[50px]"
              />

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {featuredReviews.map((review) => {
                  const linked = getProductBySlug(review.productSlug);
                  return (
                    <article
                      key={review.id}
                      className="flex h-full flex-col justify-between rounded-[8px] border border-[#DDD6CA] bg-[#FFFFFF] p-5"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                            {Array.from({ length: review.rating }).map((_, idx) => (
                              <Star
                                key={idx}
                                className="h-3.5 w-3.5 fill-[#D4AF72] text-[#D4AF72]"
                                strokeWidth={1.35}
                                aria-hidden="true"
                              />
                            ))}
                          </span>
                          <span className="text-[12px] text-[#635C54]">Verified buyer</span>
                        </div>

                        <h3 className="mt-3 font-display text-[20px] font-normal leading-[1.2] text-[#12100E]">
                          {review.title}
                        </h3>

                        <p className="mt-2 text-[14px] leading-[1.55] text-[#635C54]">
                          {review.body}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#DDD6CA] pt-3.5 text-[12.5px]">
                        <span className="text-[#12100E]">
                          {review.author}, {review.city}
                        </span>

                        {linked && (
                          <Link
                            href={`/product/${linked.slug}`}
                            className="inline-flex shrink-0 items-center gap-1 font-medium text-[#7A522B] hover:underline underline-offset-4"
                          >
                            <span>Shop {linked.shortName}</span>
                            <ArrowRight className="h-3 w-3" strokeWidth={1.35} />
                          </Link>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            {/* Right 5 Cols: Honest Try-First Proof Card */}
            <div className="lg:col-span-5">
              <article className="overflow-hidden rounded-[10px] border border-[#DDD6CA] bg-[#FFFFFF]">
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFEAE0]">
                  <img
                    src="/images/discovery-wrist-split.jpg"
                    alt="Person misting a small 2 ml glass perfume sample vial onto the inner wrist in calm morning window light"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="p-6">
                  <h3 className="font-display text-[28px] font-normal leading-[1.1] text-[#12100E]">
                    Test first. Decide later.
                  </h3>

                  <p className="mt-2.5 text-[14.5px] leading-[1.55] text-[#635C54]">
                    Every 50 ml perfume ships with a matching 2 ml spray outside the sealed box. Wear it for a full week before deciding.
                  </p>

                  <ul className="mt-4 divide-y divide-[#DDD6CA] border-y border-[#DDD6CA] text-[13.5px] text-[#12100E]">
                    <li className="py-2.5">7-day skin test before opening the bottle</li>
                    <li className="py-2.5">Free 30-day return on unopened 50 ml boxes</li>
                    <li className="py-2.5">${DISCOVERY_SET_PRICE} tray credits back in full</li>
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href="#shop-bestsellers"
                      className="group inline-flex h-11 items-center gap-2 rounded-[4px] bg-[#12100E] px-5 text-[13.5px] font-medium tracking-[0.03em] text-[#FAF8F4] transition-colors hover:bg-[#7A522B] orris-focus"
                    >
                      <span>Shop Bestsellers</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.35} />
                    </a>
                    <Link
                      href="/discovery"
                      className="inline-flex h-11 items-center rounded-[4px] border border-[#12100E]/22 px-5 text-[13.5px] font-medium tracking-[0.02em] text-[#12100E] hover:border-[#12100E] orris-focus"
                    >
                      Try 3 Vials (${DISCOVERY_SET_PRICE})
                    </Link>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function GrasseGuidesStrip() {
  return (
    <section className="w-full border-t border-[#DDD6CA] bg-[#FAF8F4] py-16 text-[#12100E] md:py-24">
      <div className="orris-shell">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <RiseHeading
            as="h2"
            text="Buying guides"
            muted="from Grasse."
            mutedClassName="block italic text-[#635C54]"
            className="font-display text-[34px] font-normal leading-[1.04] tracking-[-0.02em] sm:text-[48px]"
          />

          <Link
            href="/journal"
            className="group inline-flex h-11 w-fit shrink-0 items-center gap-2 rounded-[4px] border border-[#12100E]/22 bg-[#FFFFFF] px-5 text-[13.5px] font-medium tracking-[0.02em] text-[#12100E] transition-colors hover:bg-[#12100E] hover:text-[#FAF8F4] orris-focus"
          >
            <span>Read all guides</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.35} />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {JOURNAL_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/journal/${post.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-[10px] border border-[#DDD6CA] bg-[#FFFFFF]"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#EFEAE0]">
                <img
                  src={post.coverImage}
                  alt={post.coverAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <span className="text-[12.5px] text-[#7A522B]">
                  {post.category}, {post.readTime}
                </span>

                <h3 className="mt-2 font-display text-[24px] font-normal leading-[1.14] text-[#12100E] group-hover:text-[#7A522B]">
                  {post.title}{" "}
                  <span className="italic text-[#635C54]">{post.mutedTitle}</span>
                </h3>

                <p className="mt-2 text-[14px] leading-[1.55] text-[#635C54]">
                  {post.summary}
                </p>

                <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[13px] font-medium text-[#12100E]">
                  <span>Read guide</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" strokeWidth={1.35} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
