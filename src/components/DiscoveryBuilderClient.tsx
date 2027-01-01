"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, ChevronDown, Plus, Star, X } from "lucide-react";
import {
  DISCOVERY_PRESETS,
  DISCOVERY_SET_PRICE,
  PERFUMES,
  type ScentFamily,
  getDiscoverySetProduct,
  getProductBySlug,
} from "@/data/fragrances";
import { INITIAL_REVIEWS } from "@/data/reviews";
import { useStore } from "@/context/StoreProvider";
import { RiseHeading } from "@/components/TextMotion";

const FAMILY_FILTERS: ("All 5" | ScentFamily)[] = [
  "All 5",
  "Iris and green",
  "Wood and smoke",
  "Rain and root",
  "Warm resin",
];

const CURATED_PRESETS: {
  id: string;
  name: string;
  slugs: [string, string, string];
}[] = [
  ...DISCOVERY_PRESETS.map((p) => ({ id: p.id, name: p.name, slugs: p.slugs })),
  {
    id: "bestseller-trio",
    name: "Bestseller trio",
    slugs: ["iris-no-1-pallida", "cedre-fume", "figue-verte"],
  },
  {
    id: "fresh-to-warm",
    name: "Fresh to warm",
    slugs: ["figue-verte", "vetiver-pluie", "ambre-resine"],
  },
];

const HOW_STEPS = [
  {
    step: "1",
    title: "Pick three 2 ml vials",
    body: "Build your own mix across our five small-batch extraits or start from a curated trio.",
  },
  {
    step: "2",
    title: "Wear each across a real day",
    body: "Each glass atomizer holds about 25 full sprays so you can test morning openings through evening dry-down.",
  },
  {
    step: "3",
    title: `Redeem your full $${DISCOVERY_SET_PRICE} credit`,
    body: `When you order any 50 ml bottle, your $${DISCOVERY_SET_PRICE} tray price deducts automatically inside your bag.`,
  },
];

const DISCOVERY_FAQS = [
  {
    q: "How many sprays are in each 2 ml vial?",
    a: "Each 2 ml clear glass atomizer delivers roughly 25 sprays, giving you around 75 wears total across the three vials inside the linen tray.",
  },
  {
    q: `How does the $${DISCOVERY_SET_PRICE} bottle credit apply?`,
    a: `Add a 50 ml bottle alongside a Discovery Set (or check the previous-set credit box in your bag) and $${DISCOVERY_SET_PRICE} comes off automatically.`,
  },
  {
    q: "Can I return a 50 ml bottle if I change my mind later?",
    a: "Yes. Every 50 ml perfume ships with its own loose 2 ml vial outside the sealed box, so unopened full boxes qualify for free 30-day returns.",
  },
  {
    q: "What comes inside the box?",
    a: "Three 2 ml glass spray vials resting inside an unbleached linen tray, thick cotton blotter strips, and plain-English ingredient cards.",
  },
];

const PROOF_REVIEW_IDS = ["rev-10", "rev-6", "rev-1"];

function sameTrio(a: string[], b: string[]) {
  if (a.length !== b.length) return false;
  const setA = new Set(a);
  return b.every((s) => setA.has(s));
}

function describeBalance(selectedSlugs: string[]): string {
  if (selectedSlugs.length === 0) return "Pick up to three vials to see your mood profile.";
  const families = selectedSlugs
    .map((s) => getProductBySlug(s)?.family)
    .filter((f): f is ScentFamily => Boolean(f));
  const unique = Array.from(new Set(families));
  if (unique.length === 1) return `Focused entirely on ${unique[0].toLowerCase()}.`;
  if (unique.length === 2) {
    return `Balanced pairing of ${unique[0].toLowerCase()} and ${unique[1].toLowerCase()}.`;
  }
  return "Wide spectrum across three distinct scent families.";
}

export function DiscoveryBuilderClient() {
  const { addItem } = useStore();
  const discoveryProduct = getDiscoverySetProduct();
  const [selected, setSelected] = useState<string[]>([
    "iris-no-1-pallida",
    "figue-verte",
    "vetiver-pluie",
  ]);
  const [familyFilter, setFamilyFilter] = useState<"All 5" | ScentFamily>("All 5");
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    try {
      const raw = new URLSearchParams(window.location.search).get("vials");
      if (!raw) return;
      const validSlugs = Array.from(
        new Set(
          raw
            .split(",")
            .map((s) => s.trim())
            .filter((s) => PERFUMES.some((p) => p.slug === s))
        )
      ).slice(0, 3);
      if (validSlugs.length > 0) {
        setSelected(validSlugs);
      }
    } catch {}
  }, []);

  const visiblePerfumes = useMemo(() => {
    if (familyFilter === "All 5") return PERFUMES;
    return PERFUMES.filter((p) => p.family === familyFilter);
  }, [familyFilter]);

  const proofReviews = useMemo(
    () =>
      PROOF_REVIEW_IDS.map((id) => INITIAL_REVIEWS.find((r) => r.id === id)).filter(
        (r): r is NonNullable<typeof r> => Boolean(r)
      ),
    []
  );

  function toggle(slug: string) {
    setSelected((prev) => {
      if (prev.includes(slug)) return prev.filter((s) => s !== slug);
      if (prev.length >= 3) return prev;
      return [...prev, slug];
    });
  }

  function autoFillRemaining() {
    setSelected((prev) => {
      if (prev.length >= 3) return prev;
      const missing = PERFUMES.map((p) => p.slug).filter((s) => !prev.includes(s));
      return [...prev, ...missing.slice(0, 3 - prev.length)];
    });
  }

  function handleAdd() {
    if (selected.length !== 3) return;
    addItem({
      slug: "three-vial-discovery-set",
      sizeId: "set-3",
      quantity: 1,
      vials: selected,
      openDrawer: true,
    });
  }

  return (
    <div className="bg-[#FAF8F4] pb-20 text-[#12100E] lg:pb-0">
      {/* Split Editorial Hero */}
      <section className="border-b border-[#DDD6CA] bg-[#EFEAE0] py-12 md:py-16">
        <div className="orris-shell grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-7">
            <RiseHeading
              as="h1"
              immediate
              text="Build your"
              muted="3-vial discovery tray."
              mutedClassName="block italic text-[#635C54] sm:inline"
              className="font-display text-[clamp(2.35rem,4.6vw,4.1rem)] font-normal leading-[1.02] tracking-[-0.02em] text-[#12100E]"
            />
            <p className="mt-4 max-w-[54ch] text-[15.5px] leading-[1.6] text-[#635C54]">
              Choose any three 2 ml glass atomizers to wear at home for a full week before committing to a full bottle.
            </p>

            <ul className="mt-5 space-y-2 text-[14px] text-[#12100E]">
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 shrink-0 text-[#7A522B]" strokeWidth={1.5} />
                <span>3 x 2 ml sprays (roughly 75 wears total)</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 shrink-0 text-[#7A522B]" strokeWidth={1.5} />
                <span>Unbleached linen tray and cotton blotters</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 shrink-0 text-[#7A522B]" strokeWidth={1.5} />
                <span>Full ${DISCOVERY_SET_PRICE} credit on any 50 ml bottle</span>
              </li>
            </ul>

            <div className="mt-7 flex flex-wrap gap-2.5">
              {CURATED_PRESETS.map((preset) => {
                const isPresetActive = sameTrio(selected, preset.slugs);
                return (
                  <button
                    key={preset.id}
                    type="button"
                    aria-pressed={isPresetActive}
                    onClick={() => setSelected([...preset.slugs])}
                    className={`inline-flex h-10 items-center gap-1.5 rounded-[4px] border px-4 text-[13px] transition-colors orris-focus ${
                      isPresetActive
                        ? "border-[#7A522B] bg-[#12100E] font-medium text-[#FAF8F4]"
                        : "border-[#12100E]/22 bg-[#FAF8F4] text-[#12100E] hover:border-[#12100E]"
                    }`}
                  >
                    <span>{preset.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <div className="overflow-hidden rounded-[10px] border border-[#DDD6CA] bg-[#FFFFFF]">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFEAE0]">
                <img
                  src={discoveryProduct.image}
                  alt={discoveryProduct.imageAlt}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex items-center justify-between px-4 py-3 text-[13px]">
                <span className="text-[#635C54]">3 x 2 ml atomizers</span>
                <span className="font-medium text-[#7A522B]">
                  ${DISCOVERY_SET_PRICE} credit included
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Builder Stage */}
      <section className="py-12 md:py-20">
        <div className="orris-shell grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left 8 Cols: Family Filter + Cards */}
          <div className="min-w-0 lg:col-span-8">
            <div
              className="no-scrollbar mb-7 flex items-center gap-5 overflow-x-auto border-b border-[#DDD6CA]"
              role="tablist"
              aria-label="Filter discovery vials by scent family"
            >
              {FAMILY_FILTERS.map((fam) => {
                const active = familyFilter === fam;
                return (
                  <button
                    key={fam}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFamilyFilter(fam)}
                    className={`relative shrink-0 whitespace-nowrap pb-3 text-[13.5px] transition-colors orris-focus ${
                      active
                        ? "font-medium text-[#12100E]"
                        : "text-[#635C54] hover:text-[#12100E]"
                    }`}
                  >
                    <span>{fam}</span>
                    {active && (
                      <span
                        className="absolute bottom-[-1px] left-0 right-0 h-[1.5px] bg-[#7A522B]"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {visiblePerfumes.map((p) => {
                const slotIndex = selected.indexOf(p.slug);
                const active = slotIndex !== -1;
                const full = selected.length >= 3 && !active;
                const isExpanded = expandedSlug === p.slug;

                return (
                  <article
                    key={p.slug}
                    className={`flex flex-col overflow-hidden rounded-[10px] border transition-colors ${
                      active
                        ? "border-[#7A522B] bg-[#EFEAE0]"
                        : "border-[#DDD6CA] bg-[#FFFFFF]"
                    }`}
                  >
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#EFEAE0]">
                      <img
                        src={p.image}
                        alt={p.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                      {active && (
                        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-[4px] bg-[#7A522B] px-2.5 py-1 text-[11.5px] font-medium text-[#FAF8F4]">
                          <Check className="h-3 w-3" strokeWidth={1.7} />
                          <span>Vial {slotIndex + 1}</span>
                        </span>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-start justify-between gap-2">
                        <h2 className="font-display text-[24px] font-normal leading-[1.15] text-[#12100E]">
                          {p.name}
                        </h2>
                        <span className="flex shrink-0 items-center gap-1 pt-1 text-[12.5px] text-[#12100E]">
                          <Star className="h-3.5 w-3.5 fill-[#D4AF72] text-[#D4AF72]" strokeWidth={1.35} />
                          <span className="font-medium tabular-nums">{p.rating.toFixed(1)}</span>
                        </span>
                      </div>

                      <p className="mt-1 text-[13px] font-medium text-[#7A522B]">{p.noteLine}</p>
                      <p className="mt-2 text-[13.5px] leading-[1.52] text-[#635C54]">{p.summary}</p>

                      {/* Compact Longevity / Trail Strip */}
                      <dl className="mt-4 grid grid-cols-2 gap-3 border-y border-[#12100E]/10 py-2.5 text-[12px]">
                        <div>
                          <dt className="text-[#635C54]">Longevity</dt>
                          <dd className="mt-0.5 font-medium text-[#12100E]">{p.longevityLabel}</dd>
                        </div>
                        <div>
                          <dt className="text-[#635C54]">Trail</dt>
                          <dd className="mt-0.5 font-medium text-[#12100E]">{p.trailLabel}</dd>
                        </div>
                      </dl>

                      {/* Expandable 3-Stage Notes */}
                      <button
                        type="button"
                        onClick={() => setExpandedSlug(isExpanded ? null : p.slug)}
                        aria-expanded={isExpanded}
                        className="mt-3 flex w-full items-center justify-between text-left text-[12.5px] font-medium text-[#12100E] hover:text-[#7A522B] orris-focus"
                      >
                        <span>{isExpanded ? "Hide 3-stage notes" : "See 3-stage notes"}</span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                          strokeWidth={1.35}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.18 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-2.5 space-y-2 border-t border-[#12100E]/10 pt-2.5 text-[12px] leading-[1.45]">
                              {(p.evolution ?? []).map((stage) => (
                                <div key={stage.window}>
                                  <span className="font-medium text-[#7A522B]">{stage.window}: </span>
                                  <span className="text-[#4E4740]">{stage.notes}</span>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div className="mt-auto pt-4">
                        <button
                          type="button"
                          onClick={() => toggle(p.slug)}
                          disabled={full}
                          className={`inline-flex h-11 w-full items-center justify-center gap-2 rounded-[4px] text-[13.5px] font-medium tracking-[0.03em] transition-colors orris-focus ${
                            active
                              ? "bg-[#7A522B] text-[#FAF8F4] hover:bg-[#5E3D1E]"
                              : "border border-[#12100E]/25 bg-[#FAF8F4] text-[#12100E] hover:bg-[#12100E] hover:text-[#FAF8F4] disabled:opacity-40"
                          }`}
                        >
                          {active ? (
                            <>
                              <Check className="h-4 w-4" strokeWidth={1.5} />
                              <span>Selected in tray</span>
                            </>
                          ) : (
                            <>
                              <Plus className="h-4 w-4" strokeWidth={1.35} />
                              <span>{full ? "Tray full (3 of 3)" : "Add 2 ml vial"}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Right 4 Cols: Sticky Linen Tray Sidebar */}
          <aside className="rounded-[10px] border border-[#DDD6CA] bg-[#FFFFFF] p-6 lg:col-span-4 lg:sticky lg:top-[92px]">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="font-display text-[28px] font-normal leading-tight text-[#12100E]">
                  Your linen tray
                </h2>
                <p className="mt-1 text-[13px] text-[#635C54] tabular-nums">
                  {selected.length} of 3 vials selected
                </p>
              </div>
              {selected.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelected([])}
                  className="pt-1.5 text-[12.5px] text-[#635C54] underline underline-offset-4 hover:text-[#12100E] orris-focus"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="mt-5 space-y-2.5">
              {[0, 1, 2].map((slot) => {
                const slug = selected[slot];
                const product = slug ? getProductBySlug(slug) : undefined;
                return (
                  <div
                    key={slot}
                    className={`flex h-[68px] items-center justify-between rounded-[6px] border px-4 ${
                      product
                        ? "border-[#DDD6CA] bg-[#FAF8F4]"
                        : "border-dashed border-[#DDD6CA] bg-[#FAF8F4]/60"
                    }`}
                  >
                    {product ? (
                      <>
                        <div className="min-w-0">
                          <p className="truncate font-display text-[19px] leading-tight text-[#12100E]">
                            {product.name}
                          </p>
                          <p className="text-[12px] text-[#635C54]">{product.family}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggle(product.slug)}
                          aria-label={`Remove ${product.name}`}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] text-[#635C54] hover:bg-[#EFEAE0] hover:text-[#12100E] orris-focus"
                        >
                          <X className="h-4 w-4" strokeWidth={1.35} />
                        </button>
                      </>
                    ) : (
                      <span className="text-[13px] text-[#635C54]">Empty slot {slot + 1}</span>
                    )}
                  </div>
                );
              })}
            </div>

            {selected.length > 0 && selected.length < 3 && (
              <button
                type="button"
                onClick={autoFillRemaining}
                className="mt-3 w-full rounded-[4px] border border-[#DDD6CA] py-2 text-[12.5px] font-medium text-[#7A522B] transition-colors hover:border-[#7A522B] orris-focus"
              >
                Auto-fill remaining {3 - selected.length}
              </button>
            )}

            <p className="mt-4 text-[12.5px] leading-[1.5] text-[#635C54]">
              {describeBalance(selected)}
            </p>

            {/* Transparent Credit Math */}
            <div className="mt-5 space-y-2 rounded-[6px] border border-[#DDD6CA] bg-[#FAF8F4] p-3.5 text-[13px]">
              <div className="flex justify-between">
                <span className="text-[#635C54]">3-Vial Discovery Tray</span>
                <span className="tabular-nums text-[#12100E]">${DISCOVERY_SET_PRICE}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#635C54]">Automatic 50 ml bottle credit</span>
                <span className="tabular-nums text-[#7A522B]">-${DISCOVERY_SET_PRICE}</span>
              </div>
              <div className="flex justify-between border-t border-[#DDD6CA] pt-2 font-medium">
                <span className="text-[#12100E]">Net cost when you buy a bottle</span>
                <span className="tabular-nums text-[#7A522B]">$0</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              disabled={selected.length !== 3}
              className="group mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-[4px] bg-[#12100E] text-[14px] font-medium tracking-[0.03em] text-[#FAF8F4] transition-colors hover:bg-[#7A522B] disabled:opacity-40 orris-focus"
            >
              <span>
                {selected.length === 3
                  ? `Add tray to bag ($${DISCOVERY_SET_PRICE})`
                  : `Pick ${3 - selected.length} more`}
              </span>
              {selected.length === 3 && (
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.35}
                />
              )}
            </button>

            <Link
              href="/atlas"
              className="mt-4 block text-center text-[13px] text-[#635C54] underline underline-offset-4 hover:text-[#12100E]"
            >
              Take the 5-question scent quiz
            </Link>
          </aside>
        </div>
      </section>

      {/* How the $38 Discovery System Works */}
      <section className="border-y border-[#DDD6CA] bg-[#EFEAE0] py-14 md:py-20">
        <div className="orris-shell">
          <h2 className="font-display text-[32px] font-normal leading-[1.08] text-[#12100E] sm:text-[42px]">
            How the ${DISCOVERY_SET_PRICE} credit works
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {HOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-[8px] border border-[#DDD6CA] bg-[#FFFFFF] p-6"
              >
                <span className="font-display text-[34px] font-normal leading-none text-[#7A522B] tabular-nums">
                  {item.step}
                </span>
                <h3 className="mt-3 font-display text-[23px] font-normal leading-[1.2] text-[#12100E]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#635C54]">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Discovery Proof & FAQs */}
      <section className="bg-[#FAF8F4] py-14 md:py-20">
        <div className="orris-shell">
          <h2 className="font-display text-[32px] font-normal leading-[1.08] text-[#12100E] sm:text-[42px]">
            Tried at home first
          </h2>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {proofReviews.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between rounded-[8px] border border-[#DDD6CA] bg-[#FFFFFF] p-5"
              >
                <div>
                  <span className="flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5 fill-[#D4AF72] text-[#D4AF72]"
                        strokeWidth={1.35}
                      />
                    ))}
                  </span>
                  <h3 className="mt-3 font-display text-[20px] font-normal leading-[1.2] text-[#12100E]">
                    {review.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.55] text-[#635C54]">{review.body}</p>
                </div>
                <p className="mt-4 border-t border-[#DDD6CA] pt-3 text-[12.5px] text-[#12100E]">
                  {review.author}, {review.city}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-14 max-w-[760px]">
            <h2 className="font-display text-[30px] font-normal text-[#12100E]">
              Common questions
            </h2>
            <div className="mt-4 divide-y divide-[#DDD6CA] border-y border-[#DDD6CA]">
              {DISCOVERY_FAQS.map((item, idx) => (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                    aria-expanded={openFaq === idx}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left text-[15px] font-medium text-[#12100E] orris-focus"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                        openFaq === idx ? "rotate-180" : ""
                      }`}
                      strokeWidth={1.35}
                    />
                  </button>
                  {openFaq === idx && (
                    <p className="pb-4 text-[14px] leading-[1.6] text-[#635C54]">{item.a}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Mobile Tray Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-[#DDD6CA] bg-[#FAF8F4]/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[13px] font-medium text-[#12100E] tabular-nums">
              {selected.length} of 3 vials
            </p>
            <p className="text-[11.5px] text-[#7A522B]">${DISCOVERY_SET_PRICE} credit included</p>
          </div>
          <button
            type="button"
            onClick={handleAdd}
            disabled={selected.length !== 3}
            className="inline-flex h-11 shrink-0 items-center justify-center rounded-[4px] bg-[#12100E] px-5 text-[13px] font-medium tracking-[0.03em] text-[#FAF8F4] transition-colors hover:bg-[#7A522B] disabled:opacity-40 orris-focus"
          >
            {selected.length === 3
              ? `Add tray ($${DISCOVERY_SET_PRICE})`
              : `Pick ${3 - selected.length} more`}
          </button>
        </div>
      </div>
    </div>
  );
}
