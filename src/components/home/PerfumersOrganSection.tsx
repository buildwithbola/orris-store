"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { BOTANICALS, PERFUMES } from "@/data/fragrances";
import { RiseHeading } from "@/components/TextMotion";

export function PerfumersOrganSection() {
  const [activeId, setActiveId] = useState(BOTANICALS[0].id);
  const [mobileOpenId, setMobileOpenId] = useState<string | null>(BOTANICALS[0].id);
  const active = BOTANICALS.find((b) => b.id === activeId) ?? BOTANICALS[0];

  function getLinkedPerfumes(usedIn: string[]) {
    return PERFUMES.filter((p) => usedIn.some((name) => name === p.name));
  }

  const activeLinked = getLinkedPerfumes(active.usedIn);

  return (
    <section className="w-full bg-[#EFEAE0] py-16 text-[#12100E] md:py-24">
      <div className="orris-shell">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <RiseHeading
            as="h2"
            text="The Grasse organ,"
            muted="six raw harvests."
            mutedClassName="block italic text-[#635C54]"
            className="font-display text-[34px] font-normal leading-[1.03] tracking-[-0.02em] sm:text-[52px]"
          />

          <Link
            href="/provenance"
            className="group inline-flex h-11 w-fit shrink-0 items-center gap-2 rounded-[4px] border border-[#12100E]/22 bg-[#FAF8F4] px-5 text-[13.5px] font-medium tracking-[0.02em] text-[#12100E] transition-colors hover:bg-[#12100E] hover:text-[#FAF8F4] orris-focus"
          >
            <span>See all ingredients</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.35} />
          </Link>
        </div>

        {/* Mobile Dropdown / Accordion (<lg) */}
        <div className="mt-8 divide-y divide-[#12100E]/14 border-y border-[#12100E]/14 lg:hidden">
          {BOTANICALS.map((bot) => {
            const isOpen = mobileOpenId === bot.id;
            const linked = getLinkedPerfumes(bot.usedIn);

            return (
              <div key={bot.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setMobileOpenId(isOpen ? null : bot.id)}
                  className="flex w-full items-center justify-between gap-4 py-4 text-left orris-focus"
                >
                  <div>
                    <p className={`font-display text-[21px] leading-tight ${isOpen ? "text-[#12100E]" : "text-[#12100E]/78"}`}>
                      {bot.name}
                    </p>
                    <p className="mt-0.5 text-[12.5px] text-[#635C54]">
                      {bot.origin}, {bot.harvest}
                    </p>
                  </div>

                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#12100E] transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                    strokeWidth={1.35}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-5">
                        <div className="aspect-[4/3] w-full overflow-hidden rounded-[10px] bg-[#FAF8F4]">
                          <img
                            src={bot.image}
                            alt={bot.imageAlt}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <p className="mt-3 text-[14.5px] leading-[1.55] text-[#12100E]">
                          {bot.role}
                        </p>
                        {linked.length > 0 && (
                          <div className="mt-3 flex flex-wrap items-center gap-2">
                            <span className="text-[12px] text-[#635C54]">Used in</span>
                            {linked.map((p) => (
                              <Link
                                key={p.slug}
                                href={`/product/${p.slug}`}
                                className="rounded-[4px] border border-[#12100E]/18 bg-[#FAF8F4] px-3 py-1 text-[12px] font-medium text-[#12100E] hover:bg-[#12100E] hover:text-[#FAF8F4]"
                              >
                                {p.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Desktop Interactive Essence Index + Macro Plate (lg+) */}
        <div className="mt-12 hidden items-start gap-12 lg:grid lg:grid-cols-12">
          <div className="divide-y divide-[#12100E]/14 border-y border-[#12100E]/14 lg:col-span-6">
            {BOTANICALS.map((bot) => {
              const selected = bot.id === active.id;
              return (
                <button
                  key={bot.id}
                  type="button"
                  onMouseEnter={() => setActiveId(bot.id)}
                  onFocus={() => setActiveId(bot.id)}
                  onClick={() => setActiveId(bot.id)}
                  aria-pressed={selected}
                  className={`group flex w-full items-center justify-between gap-4 px-4 py-5 text-left transition-colors orris-focus ${
                    selected ? "bg-[#FAF8F4]" : "hover:bg-[#FAF8F4]/55"
                  }`}
                >
                  <div>
                    <p
                      className={`font-display text-[24px] leading-tight ${
                        selected ? "text-[#12100E]" : "text-[#12100E]/72"
                      }`}
                    >
                      {bot.name}
                    </p>
                    <p className="mt-0.5 text-[13px] text-[#635C54]">
                      {bot.origin}, {bot.harvest}
                    </p>
                  </div>

                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                      selected ? "translate-x-1 text-[#7A522B]" : "text-[#635C54]/60"
                    }`}
                    strokeWidth={1.35}
                  />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-[10px] bg-[#FAF8F4]">
                  <img
                    src={active.image}
                    alt={active.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="mt-5">
                  <p className="text-[13px] font-medium text-[#7A522B]">
                    {active.origin}, {active.harvest}
                  </p>
                  <p className="mt-2 max-w-[50ch] text-[16px] leading-[1.6] text-[#12100E]">
                    {active.role}
                  </p>

                  {activeLinked.length > 0 && (
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <span className="text-[12.5px] text-[#635C54]">Used in</span>
                      {activeLinked.map((p) => (
                        <Link
                          key={p.slug}
                          href={`/product/${p.slug}`}
                          className="rounded-[4px] border border-[#12100E]/18 bg-[#FAF8F4] px-3.5 py-1 text-[12.5px] font-medium text-[#12100E] transition-colors hover:bg-[#12100E] hover:text-[#FAF8F4] orris-focus"
                        >
                          {p.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
