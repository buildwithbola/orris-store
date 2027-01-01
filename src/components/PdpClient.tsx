"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  FlaskConical,
  Gift,
  Heart,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  Star,
  Truck,
} from "lucide-react";
import {
  PAIRING_DISCOUNT_RATE,
  PRODUCTS,
  type Product,
  getProductBySlug,
} from "@/data/fragrances";
import { getReviewsForSlug, type WearerReview } from "@/data/reviews";
import { useStore } from "@/context/StoreProvider";
import { ProductCard } from "@/components/ProductCard";

export function PdpClient({ product }: { product: Product }) {
  const { addItem, saved, toggleSaved } = useStore();
  const [sizeId, setSizeId] = useState(product.sizes[0].id);
  const [qty, setQty] = useState(1);
  const [openAcc, setOpenAcc] = useState<"harvest" | "allergens" | "care" | null>("harvest");
  const [reviews, setReviews] = useState<WearerReview[]>(() => getReviewsForSlug(product.slug));
  const [revName, setRevName] = useState("");
  const [revCity, setRevCity] = useState("");
  const [revRating, setRevRating] = useState(5);
  const [revTitle, setRevTitle] = useState("");
  const [revBody, setRevBody] = useState("");
  const [revError, setRevError] = useState<string | null>(null);
  const [revSent, setRevSent] = useState(false);

  const activeSize = product.sizes.find((s) => s.id === sizeId) ?? product.sizes[0];
  const isSaved = saved.includes(product.slug);
  const pairProduct = product.pairWithSlug ? getProductBySlug(product.pairWithSlug) : undefined;
  const pairRetail = pairProduct ? activeSize.price + pairProduct.price : 0;
  const pairDiscount = pairProduct
    ? Math.round(Math.min(activeSize.price, pairProduct.price) * PAIRING_DISCOUNT_RATE)
    : 0;

  const crossSells = useMemo(() => {
    return PRODUCTS.filter((p) => p.slug !== product.slug && p.slug !== pairProduct?.slug).slice(0, 4);
  }, [product.slug, pairProduct?.slug]);

  const noteLabels = ["Opening", "Heart", "Base"];

  function handleAddPair() {
    if (!pairProduct) return;
    addItem({ slug: product.slug, sizeId: activeSize.id, quantity: 1, openDrawer: false });
    addItem({ slug: pairProduct.slug, sizeId: pairProduct.sizes[0].id, quantity: 1, openDrawer: true });
  }

  function submitReview(e: React.FormEvent) {
    e.preventDefault();
    if (!revName.trim() || !revTitle.trim() || revBody.trim().length < 10) {
      setRevError("Enter your name, a short title, and at least 10 characters.");
      return;
    }
    setRevError(null);
    const created: WearerReview = {
      id: `local-${Date.now()}`,
      productSlug: product.slug,
      author: revName.trim(),
      city: revCity.trim() || "Verified buyer",
      rating: revRating,
      sizeNote: activeSize.label,
      title: revTitle.trim(),
      body: revBody.trim(),
      date: "Just now",
    };
    setReviews((prev) => [created, ...prev]);
    setRevSent(true);
    setRevName("");
    setRevCity("");
    setRevTitle("");
    setRevBody("");
  }

  return (
    <div className="bg-[#FAF8F4] pb-24 lg:pb-0">
      {/* Band 1: High-Converting Buy Hero */}
      <section className="py-8 md:py-14">
        <div className="orris-shell">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-[13px] text-[#635C54]">
            <Link href="/shop" className="hover:text-[#12100E]">Shop</Link>
            <span>/</span>
            <Link
              href={
                product.category === "Home"
                  ? "/collections/home"
                  : product.category === "Discovery"
                    ? "/discovery"
                    : "/collections/perfume"
              }
              className="hover:text-[#12100E]"
            >
              {product.category}
            </Link>
            <span>/</span>
            <span className="text-[#12100E]">{product.name}</span>
          </nav>

          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-14">
            {/* Left 6 Cols: Bottle Plate + Quick Specs */}
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-[10px] bg-[#EFEAE0]">
                <div className="aspect-[4/5] w-full">
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    className="h-full w-full object-cover"
                  />
                </div>
                {product.badge && (
                  <span className="pointer-events-none absolute left-4 top-4 rounded-[4px] bg-[#12100E] px-3 py-1 text-[11.5px] font-medium tracking-[0.03em] text-[#FAF8F4]">
                    {product.badge}
                  </span>
                )}
              </div>

              <dl className="mt-4 grid grid-cols-3 gap-2.5 rounded-[8px] border border-[#DDD6CA] bg-[#EFEAE0] p-4 text-[12.5px] sm:gap-4 sm:p-5 sm:text-[13px]">
                {product.longevityLabel ? (
                  <>
                    <div>
                      <dt className="text-[#635C54]">Wear time</dt>
                      <dd className="mt-1 font-medium text-[#12100E]">{product.longevityLabel}</dd>
                    </div>
                    <div>
                      <dt className="text-[#635C54]">Trail</dt>
                      <dd className="mt-1 font-medium text-[#12100E]">{product.trailLabel}</dd>
                    </div>
                    <div>
                      <dt className="text-[#635C54]">Best for</dt>
                      <dd className="mt-1 line-clamp-2 font-medium text-[#12100E]">{product.seasonFit}</dd>
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <dt className="text-[#635C54]">Room size</dt>
                      <dd className="mt-1 font-medium text-[#12100E]">{product.roomCoverage ?? "Any room"}</dd>
                    </div>
                    <div>
                      <dt className="text-[#635C54]">Scent life</dt>
                      <dd className="mt-1 font-medium text-[#12100E]">{product.burnLife ?? "Long wear"}</dd>
                    </div>
                    <div>
                      <dt className="text-[#635C54]">Format</dt>
                      <dd className="mt-1 font-medium text-[#12100E]">{product.concentration}</dd>
                    </div>
                  </>
                )}
              </dl>
            </div>

            {/* Right 6 Cols: Sticky Conversion Counter */}
            <div className="lg:col-span-6 lg:sticky lg:top-[88px]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-[13px] font-medium text-[#7A522B]">
                  {product.concentration}
                  {product.family ? `, ${product.family}` : ""}
                </p>

                <a
                  href="#pdp-reviews"
                  className="inline-flex items-center gap-1.5 text-[13px] text-[#12100E] hover:text-[#7A522B]"
                >
                  <span className="flex items-center gap-0.5" aria-hidden="true">
                    {[0, 1, 2, 3, 4].map((idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5 fill-[#D4AF72] text-[#D4AF72]"
                        strokeWidth={1.35}
                      />
                    ))}
                  </span>
                  <span className="font-medium tabular-nums">{product.rating.toFixed(1)}</span>
                  <span className="text-[#635C54] tabular-nums">({reviews.length} reviews)</span>
                </a>
              </div>

              <h1 className="mt-2 font-display text-[clamp(2.4rem,4.4vw,3.8rem)] font-normal leading-[1.0] tracking-[-0.02em] text-[#12100E]">
                {product.name}
              </h1>

              <p className="mt-2.5 text-[24px] font-normal text-[#12100E] tabular-nums">
                ${activeSize.price}
              </p>

              <p className="mt-3.5 max-w-[50ch] text-[15.5px] leading-[1.6] text-[#635C54]">
                {product.summary}
              </p>

              {/* 3-Column Note Breakdown */}
              <dl className="mt-6 grid grid-cols-3 gap-3 border-y border-[#DDD6CA] py-4 text-[13px]">
                {product.moodTags.slice(0, 3).map((tag, idx) => (
                  <div key={tag}>
                    <dt className="text-[11.5px] text-[#635C54]">{noteLabels[idx] ?? "Detail"}</dt>
                    <dd className="mt-0.5 font-medium text-[#12100E]">{tag}</dd>
                  </div>
                ))}
              </dl>

              {/* Size Selector */}
              <div className="mt-6">
                <p className="mb-2.5 text-[13px] font-medium text-[#12100E]">Choose size</p>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {product.sizes.map((size) => {
                    const active = size.id === activeSize.id;
                    return (
                      <button
                        key={size.id}
                        type="button"
                        onClick={() => setSizeId(size.id)}
                        aria-pressed={active}
                        className={`flex min-h-[64px] flex-col justify-center rounded-[4px] border px-4 py-3 text-left transition-colors orris-focus ${
                          active
                            ? "border-[#12100E] bg-[#EFEAE0]"
                            : "border-[#DDD6CA] bg-[#FFFFFF] hover:border-[#12100E]"
                        }`}
                      >
                        <div className="flex w-full items-baseline justify-between gap-2">
                          <span className="text-[14.5px] font-medium text-[#12100E]">{size.label}</span>
                          <span className="text-[14px] font-medium text-[#12100E] tabular-nums">${size.price}</span>
                        </div>
                        <span
                          className={`mt-0.5 text-[12px] ${
                            size.includesSample ? "font-medium text-[#7A522B]" : "text-[#635C54]"
                          }`}
                        >
                          {size.detail}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Try-First Guarantee Callout */}
              {activeSize.includesSample && (
                <div className="mt-5 flex items-start gap-3 rounded-[8px] border border-[#DDD6CA] bg-[#EFEAE0] p-4">
                  <FlaskConical
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#7A522B]"
                    strokeWidth={1.35}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[13.5px] font-medium text-[#12100E]">
                      Try the free 2 ml vial first
                    </p>
                    <p className="mt-0.5 text-[12.5px] leading-[1.45] text-[#635C54]">
                      Wear the sample for 7 days before opening the sealed box. Free 30-day returns if it is not for you.
                    </p>
                  </div>
                </div>
              )}

              {/* Quantity + Buy CTA */}
              <div className="mt-6 flex items-stretch gap-2.5">
                <div className="flex items-center rounded-[4px] border border-[#DDD6CA] bg-[#FFFFFF]">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="inline-flex h-12 w-10 items-center justify-center rounded-l-[4px] hover:bg-[#EFEAE0] orris-focus"
                  >
                    <Minus className="h-4 w-4" strokeWidth={1.35} />
                  </button>
                  <span className="w-8 text-center text-[14px] font-medium tabular-nums">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="inline-flex h-12 w-10 items-center justify-center rounded-r-[4px] hover:bg-[#EFEAE0] orris-focus"
                  >
                    <Plus className="h-4 w-4" strokeWidth={1.35} />
                  </button>
                </div>

                {product.slug === "three-vial-discovery-set" ? (
                  <Link
                    href="/discovery"
                    className="group inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-[4px] bg-[#12100E] px-6 text-[14px] font-medium tracking-[0.03em] text-[#FAF8F4] transition-colors hover:bg-[#7A522B] orris-focus"
                  >
                    <span>Choose your 3 vials (${activeSize.price})</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.35} />
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      addItem({
                        slug: product.slug,
                        sizeId: activeSize.id,
                        quantity: qty,
                        openDrawer: true,
                      })
                    }
                    className="inline-flex h-12 flex-1 items-center justify-center rounded-[4px] bg-[#12100E] px-6 text-[14px] font-medium tracking-[0.03em] text-[#FAF8F4] transition-colors duration-200 hover:bg-[#7A522B] tabular-nums orris-focus"
                  >
                    Add to bag (${activeSize.price * qty})
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => toggleSaved(product.slug)}
                  aria-label={isSaved ? "Remove from saved" : "Save item"}
                  aria-pressed={isSaved}
                  className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[4px] border border-[#DDD6CA] bg-[#FFFFFF] transition-colors hover:border-[#12100E] orris-focus"
                >
                  <Heart
                    className="h-4 w-4"
                    strokeWidth={1.35}
                    fill={isSaved ? "#7A522B" : "none"}
                    color={isSaved ? "#7A522B" : "currentColor"}
                  />
                </button>
              </div>

              {/* 4-Point Conversion Trust Grid */}
              <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-[#DDD6CA] pt-5 text-[12.5px] text-[#635C54]">
                <span className="flex items-center gap-2">
                  <Truck className="h-4 w-4 shrink-0 text-[#7A522B]" strokeWidth={1.35} aria-hidden="true" />
                  <span>Free shipping over $100</span>
                </span>
                <span className="flex items-center gap-2">
                  <RotateCcw className="h-4 w-4 shrink-0 text-[#7A522B]" strokeWidth={1.35} aria-hidden="true" />
                  <span>30-day free returns</span>
                </span>
                <span className="flex items-center gap-2">
                  <Gift className="h-4 w-4 shrink-0 text-[#7A522B]" strokeWidth={1.35} aria-hidden="true" />
                  <span>Free linen gift wrap</span>
                </span>
                <span className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#7A522B]" strokeWidth={1.35} aria-hidden="true" />
                  <span>Allergens listed plainly</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Band 2: Maison Noir Skin Evolution / Room Performance Stage */}
      {product.evolution ? (
        <section className="w-full bg-[#12100E] py-16 text-[#FAF8F4] md:py-24">
          <div className="orris-shell">
            <h2 className="font-display text-[36px] font-normal leading-[1.04] sm:text-[48px]">
              How it wears <span className="italic text-[#D4AF72]">through the day.</span>
            </h2>

            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {product.evolution.map((st) => (
                <div key={st.window} className="border-t border-white/20 pt-5">
                  <p className="text-[12.5px] font-medium text-[#D4AF72] tabular-nums">{st.window}</p>
                  <h3 className="mt-2 font-display text-[26px] font-normal text-[#FAF8F4]">{st.title}</h3>
                  <p className="mt-2 text-[14.5px] font-medium text-[#FAF8F4]">{st.notes}</p>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#FAF8F4]/72">{st.feel}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 grid gap-6 border-t border-white/14 pt-8 sm:grid-cols-3">
              <div>
                <div className="flex justify-between text-[13px] text-[#FAF8F4]/72">
                  <span>Longevity</span>
                  <span className="font-medium text-[#FAF8F4] tabular-nums">{product.longevityLabel}</span>
                </div>
                <div className="mt-2.5 h-[3px] bg-white/15">
                  <div
                    style={{ width: `${product.longevityPct ?? 80}%` }}
                    className="h-full bg-[#D4AF72]"
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[13px] text-[#FAF8F4]/72">
                  <span>Trail</span>
                  <span className="font-medium text-[#FAF8F4]">{product.trailLabel}</span>
                </div>
                <div className="mt-2.5 h-[3px] bg-white/15">
                  <div
                    style={{ width: `${product.trailPct ?? 50}%` }}
                    className="h-full bg-[#D4AF72]"
                  />
                </div>
              </div>
              <div>
                <p className="text-[13px] text-[#FAF8F4]/72">Best worn</p>
                <p className="mt-1 text-[14.5px] font-medium text-[#FAF8F4]">{product.seasonFit}</p>
              </div>
            </div>
          </div>
        </section>
      ) : product.roomCoverage ? (
        <section className="w-full bg-[#12100E] py-16 text-[#FAF8F4] md:py-20">
          <div className="orris-shell grid gap-8 sm:grid-cols-3">
            <div className="border-t border-white/20 pt-5">
              <p className="text-[12.5px] text-[#D4AF72]">Room size fit</p>
              <p className="mt-1.5 font-display text-[28px] text-[#FAF8F4]">{product.roomCoverage}</p>
            </div>
            <div className="border-t border-white/20 pt-5">
              <p className="text-[12.5px] text-[#D4AF72]">Burn or scent life</p>
              <p className="mt-1.5 font-display text-[28px] text-[#FAF8F4] tabular-nums">{product.burnLife}</p>
            </div>
            <div className="border-t border-white/20 pt-5">
              <p className="text-[12.5px] text-[#D4AF72]">Care</p>
              <p className="mt-2 text-[14.5px] leading-[1.55] text-[#FAF8F4]/80">{product.careNote}</p>
            </div>
          </div>
        </section>
      ) : null}

      {/* Band 3: High-AOV 1-Click Room Pairing Card */}
      {pairProduct && (
        <section className="bg-[#FAF8F4] py-14 md:py-20">
          <div className="orris-shell">
            <div className="grid items-center gap-8 rounded-[10px] border border-[#DDD6CA] bg-[#EFEAE0] p-6 sm:p-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-[13px] font-medium text-[#1F352B]">
                  Save ${pairDiscount} (12% off) when paired
                </p>
                <h2 className="mt-2 font-display text-[32px] font-normal leading-tight text-[#12100E] sm:text-[42px]">
                  {product.shortName} and {pairProduct.name}
                </h2>
                <p className="mt-2.5 max-w-[46ch] text-[15px] leading-[1.6] text-[#635C54]">
                  Add both to your bag and 12% comes off automatically. No promo code needed.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={handleAddPair}
                    className="group inline-flex h-12 items-center gap-2 rounded-[4px] bg-[#12100E] px-7 text-[14px] font-medium tracking-[0.03em] text-[#FAF8F4] transition-colors hover:bg-[#7A522B] tabular-nums orris-focus"
                  >
                    <span>Add pair (${pairRetail - pairDiscount})</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.35} />
                  </button>
                  <span className="text-[15px] text-[#635C54] line-through tabular-nums">
                    ${pairRetail}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-[8px] bg-[#FAF8F4] lg:ml-auto lg:max-w-[340px]">
                  <img
                    src={pairProduct.image}
                    alt={pairProduct.imageAlt}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Band 4: Honest Comparison Card + Accordions */}
      <section className="border-t border-[#DDD6CA] bg-[#FAF8F4] py-16 md:py-20">
        <div className="orris-shell grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="rounded-[8px] border border-[#DDD6CA] bg-[#FFFFFF] p-6 sm:p-8 lg:col-span-6">
            <h2 className="font-display text-[30px] font-normal text-[#12100E]">
              Why buy direct <span className="italic text-[#635C54]">from ORRIS.</span>
            </h2>
            <table className="mt-5 w-full border-collapse text-left text-[13.5px] sm:text-[14px]">
              <thead>
                <tr className="border-b border-[#12100E] text-[#635C54]">
                  <th className="py-3 font-medium">Detail</th>
                  <th className="py-3 font-medium text-[#12100E]">ORRIS</th>
                  <th className="py-3 font-medium">Retail counter</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DDD6CA]">
                <tr>
                  <td className="py-3.5 text-[#635C54]">At-home test</td>
                  <td className="py-3.5 font-medium text-[#12100E]">Free 2 ml vial</td>
                  <td className="py-3.5 text-[#635C54]">Paper strip</td>
                </tr>
                <tr>
                  <td className="py-3.5 text-[#635C54]">Ingredients</td>
                  <td className="py-3.5 font-medium text-[#12100E]">Listed plainly</td>
                  <td className="py-3.5 text-[#635C54]">Hidden label</td>
                </tr>
                <tr>
                  <td className="py-3.5 text-[#635C54]">Sample credit</td>
                  <td className="py-3.5 font-medium text-[#12100E]">$38 auto-applied</td>
                  <td className="py-3.5 text-[#635C54]">None</td>
                </tr>
                <tr>
                  <td className="py-3.5 text-[#635C54]">Gift wrap</td>
                  <td className="py-3.5 font-medium text-[#12100E]">Free linen box</td>
                  <td className="py-3.5 text-[#635C54]">Paid add-on</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="divide-y divide-[#DDD6CA] border-y border-[#DDD6CA] lg:col-span-6">
            <div>
              <button
                type="button"
                onClick={() => setOpenAcc(openAcc === "harvest" ? null : "harvest")}
                aria-expanded={openAcc === "harvest"}
                className="flex w-full items-center justify-between py-5 text-left text-[15.5px] font-medium text-[#12100E] orris-focus"
              >
                <span>Ingredients and harvest origins</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${openAcc === "harvest" ? "rotate-180" : ""}`} strokeWidth={1.35} />
              </button>
              {openAcc === "harvest" && (
                <div className="pb-5 text-[14px] text-[#635C54]">
                  <p className="mb-3">{product.harvestNote}</p>
                  <ul className="space-y-2">
                    {product.ingredients.map((ing) => (
                      <li key={ing.name}>
                        <strong className="font-medium text-[#12100E]">{ing.name}</strong> ({ing.origin}): {ing.note}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() => setOpenAcc(openAcc === "allergens" ? null : "allergens")}
                aria-expanded={openAcc === "allergens"}
                className="flex w-full items-center justify-between py-5 text-left text-[15.5px] font-medium text-[#12100E] orris-focus"
              >
                <span>Allergens and skin safety</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${openAcc === "allergens" ? "rotate-180" : ""}`} strokeWidth={1.35} />
              </button>
              {openAcc === "allergens" && (
                <p className="pb-5 text-[14px] leading-[1.6] text-[#635C54]">
                  Naturally occurring IFRA allergens present: {product.allergens.join(", ")}. Free from phthalates and added colorants.
                </p>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() => setOpenAcc(openAcc === "care" ? null : "care")}
                aria-expanded={openAcc === "care"}
                className="flex w-full items-center justify-between py-5 text-left text-[15.5px] font-medium text-[#12100E] orris-focus"
              >
                <span>Care, shipping, and returns</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${openAcc === "care" ? "rotate-180" : ""}`} strokeWidth={1.35} />
              </button>
              {openAcc === "care" && (
                <p className="pb-5 text-[14px] leading-[1.6] text-[#635C54]">
                  {product.careNote} Orders over $100 ship free worldwide.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Band 5: Wearer Reviews + Form */}
      <section id="pdp-reviews" className="scroll-mt-24 bg-[#EFEAE0] py-16 md:py-20">
        <div className="orris-shell grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[34px] font-normal text-[#12100E]">
              Customer reviews <span className="italic text-[#635C54]">({reviews.length})</span>
            </h2>

            <div className="mt-6 space-y-4">
              {reviews.map((rev) => (
                <article
                  key={rev.id}
                  className="rounded-[8px] border border-[#DDD6CA] bg-[#FFFFFF] p-5"
                >
                  <div className="flex items-center justify-between gap-2 text-[12.5px] text-[#635C54]">
                    <div className="flex gap-0.5" aria-label={`${rev.rating} out of 5 stars`}>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          className="h-3.5 w-3.5 text-[#D4AF72]"
                          fill={n <= rev.rating ? "#D4AF72" : "none"}
                          strokeWidth={1.35}
                        />
                      ))}
                    </div>
                    <span>{rev.sizeNote}</span>
                  </div>
                  <h3 className="mt-2.5 font-display text-[20px] font-normal text-[#12100E]">{rev.title}</h3>
                  <p className="mt-1.5 text-[14px] leading-[1.6] text-[#635C54]">{rev.body}</p>
                  <p className="mt-3 text-[12.5px] text-[#12100E]">
                    {rev.author}, {rev.city}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="rounded-[8px] border border-[#DDD6CA] bg-[#FFFFFF] p-6 sm:p-7 lg:col-span-5">
            <h3 className="font-display text-[26px] font-normal text-[#12100E]">
              Write a review
            </h3>
            {revSent ? (
              <p className="mt-4 text-[14.5px] text-[#12100E]">
                Thank you. Your review now appears alongside the others.
              </p>
            ) : (
              <form onSubmit={submitReview} noValidate className="mt-5 space-y-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="orris-rev-name" className="mb-1 block text-[13px] text-[#12100E]">Name</label>
                    <input
                      id="orris-rev-name"
                      type="text"
                      value={revName}
                      onChange={(e) => setRevName(e.target.value)}
                      className="h-11 w-full rounded-[4px] border border-[#DDD6CA] bg-[#FAF8F4] px-3.5 text-[14px] orris-focus"
                    />
                  </div>
                  <div>
                    <label htmlFor="orris-rev-city" className="mb-1 block text-[13px] text-[#12100E]">City</label>
                    <input
                      id="orris-rev-city"
                      type="text"
                      value={revCity}
                      onChange={(e) => setRevCity(e.target.value)}
                      className="h-11 w-full rounded-[4px] border border-[#DDD6CA] bg-[#FAF8F4] px-3.5 text-[14px] orris-focus"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="orris-rev-rating" className="mb-1 block text-[13px] text-[#12100E]">Rating</label>
                  <select
                    id="orris-rev-rating"
                    value={revRating}
                    onChange={(e) => setRevRating(Number(e.target.value))}
                    className="h-11 w-full appearance-none rounded-[4px] border border-[#DDD6CA] bg-[#FAF8F4] px-3.5 text-[14px] orris-focus"
                  >
                    <option value={5}>5 stars</option>
                    <option value={4}>4 stars</option>
                    <option value={3}>3 stars</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="orris-rev-title" className="mb-1 block text-[13px] text-[#12100E]">Short title</label>
                  <input
                    id="orris-rev-title"
                    type="text"
                    value={revTitle}
                    onChange={(e) => setRevTitle(e.target.value)}
                    className="h-11 w-full rounded-[4px] border border-[#DDD6CA] bg-[#FAF8F4] px-3.5 text-[14px] orris-focus"
                  />
                </div>
                <div>
                  <label htmlFor="orris-rev-body" className="mb-1 block text-[13px] text-[#12100E]">How it wore on your skin</label>
                  <textarea
                    id="orris-rev-body"
                    rows={3}
                    value={revBody}
                    onChange={(e) => setRevBody(e.target.value)}
                    className="w-full rounded-[4px] border border-[#DDD6CA] bg-[#FAF8F4] p-3.5 text-[14px] orris-focus"
                  />
                </div>
                {revError && <p role="alert" className="text-[13px] text-[#7A3524]">{revError}</p>}
                <button
                  type="submit"
                  className="inline-flex h-11 w-full items-center justify-center rounded-[4px] bg-[#12100E] text-[13.5px] font-medium tracking-[0.03em] text-[#FAF8F4] transition-colors hover:bg-[#7A522B] orris-focus"
                >
                  Post review
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Band 6: Curated Cross-Sells */}
      <section className="py-16 md:py-20">
        <div className="orris-shell">
          <h2 className="font-display text-[34px] font-normal text-[#12100E]">
            You may also like
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-x-3.5 gap-y-8 sm:gap-x-5 lg:grid-cols-4">
            {crossSells.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Sticky Mobile Buy Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t border-[#DDD6CA] bg-[#FAF8F4]/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <div className="min-w-0">
          <p className="truncate font-display text-[19px] leading-tight text-[#12100E]">
            {product.shortName}
          </p>
          <p className="text-[12px] text-[#635C54] tabular-nums">
            {activeSize.label}, ${activeSize.price}
          </p>
        </div>
        {product.slug === "three-vial-discovery-set" ? (
          <Link
            href="/discovery"
            className="inline-flex h-11 shrink-0 items-center rounded-[4px] bg-[#12100E] px-5 text-[13px] font-medium tracking-[0.03em] text-[#FAF8F4]"
          >
            Choose 3 vials
          </Link>
        ) : (
          <button
            type="button"
            onClick={() =>
              addItem({ slug: product.slug, sizeId: activeSize.id, quantity: 1, openDrawer: true })
            }
            className="inline-flex h-11 shrink-0 items-center rounded-[4px] bg-[#12100E] px-5 text-[13px] font-medium tracking-[0.03em] text-[#FAF8F4] hover:bg-[#7A522B]"
          >
            Add (${activeSize.price})
          </button>
        )}
      </div>
    </div>
  );
}
