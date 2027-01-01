"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ArrowRight, FlaskConical, RotateCcw, Star, Tag, Truck } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import {
  DISCOVERY_CREDIT_AMOUNT,
  DISCOVERY_SET_PRICE,
  FREE_SHIPPING_THRESHOLD,
} from "@/data/fragrances";
import { INITIAL_REVIEWS } from "@/data/reviews";
import { RiseHeading } from "@/components/TextMotion";

const AVG_RATING = (
  INITIAL_REVIEWS.reduce((sum, r) => sum + r.rating, 0) / INITIAL_REVIEWS.length
).toFixed(1);

const TRUST_ITEMS = [
  { icon: FlaskConical, label: "Free 2 ml try-first vial", mobileLabel: "Free 2 ml vial" },
  { icon: Tag, label: `$${DISCOVERY_CREDIT_AMOUNT} discovery credit`, mobileLabel: `$${DISCOVERY_CREDIT_AMOUNT} credit` },
  { icon: Truck, label: `Free shipping over $${FREE_SHIPPING_THRESHOLD}`, mobileLabel: `Free ship $${FREE_SHIPPING_THRESHOLD}+` },
  { icon: RotateCcw, label: "30-day free returns", mobileLabel: "30-day returns" },
];

export function MistCinemaHero() {
  const heroRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  return (
    <section className="w-full bg-[#12100E] text-[#FAF8F4]">
      {/* Edge-to-edge full-width hero campaign stage */}
      <div
        ref={heroRef}
        className="relative h-[calc(100svh-76px)] max-h-[860px] min-h-[480px] w-full overflow-hidden lg:h-[calc(100svh-52px)]"
      >
        <motion.div
          style={{ y: bgY, scale: bgScale }}
          className="absolute inset-0 h-full w-full will-change-transform"
        >
          <img
            src="/images/hero-atelier-mist.jpg"
            alt="Sunlit hand holding the octagonal walnut-capped ORRIS perfume bottle spraying a luminous cloud of amber mist against moody dark espresso Parisian paneling"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[70%_center] sm:object-center"
          />
        </motion.div>

        <div className="orris-shell relative z-10 flex h-full flex-col justify-end pb-6 pt-20 sm:pb-9 lg:pb-12">
          <div className="max-w-xl rounded-[10px] border border-white/15 bg-[#12100E]/68 p-5 backdrop-blur-md sm:max-w-2xl sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:backdrop-blur-none">
            {/* Verified social-proof tag */}
            <div className="mb-3.5 inline-flex items-center gap-2 rounded-[4px] border border-white/22 bg-[#12100E]/55 px-3 py-1.5 text-[12px] tracking-[0.02em] text-[#FAF8F4] backdrop-blur-sm sm:mb-4 sm:px-3.5 sm:text-[13px]">
              <span className="flex items-center gap-0.5" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((idx) => (
                  <Star
                    key={idx}
                    className="h-3.5 w-3.5 fill-[#D4AF72] text-[#D4AF72]"
                    strokeWidth={1.35}
                  />
                ))}
              </span>
              <span>{AVG_RATING} out of 5 from verified wearers</span>
            </div>

            <RiseHeading
              as="h1"
              immediate
              text="Perfume,"
              muted="aged in light."
              mutedClassName="block italic text-[#FAF8F4]/92"
              className="font-display text-[40px] font-normal leading-[0.96] tracking-[-0.02em] text-[#FAF8F4] sm:text-[66px] lg:text-[82px] xl:text-[90px]"
            />

            <p className="mt-3 max-w-[42ch] text-[14px] leading-[1.5] text-[#FAF8F4]/88 sm:mt-4 sm:text-[17px]">
              Five small-batch French extraits. Every 50 ml bottle ships with a matching 2 ml spray outside the sealed box.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2.5 sm:mt-6 sm:gap-3">
              <a
                href="#shop-bestsellers"
                className="group inline-flex h-11 items-center gap-2 rounded-[4px] bg-[#D4AF72] px-5 text-[13.5px] font-medium tracking-[0.03em] text-[#12100E] transition-colors duration-200 hover:bg-[#E3C48E] sm:h-12 sm:px-7 sm:text-[14.5px] orris-focus-light"
              >
                <span>Shop Bestsellers</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.35} />
              </a>

              <Link
                href="/discovery"
                className="inline-flex h-11 items-center gap-2 rounded-[4px] border border-white/35 bg-[#12100E]/45 px-5 text-[13.5px] font-normal tracking-[0.03em] text-[#FAF8F4] backdrop-blur-sm transition-colors duration-200 hover:border-[#D4AF72] hover:bg-white/12 sm:h-12 sm:px-7 sm:text-[14.5px] orris-focus-light"
              >
                <span>Try 3 Vials (${DISCOVERY_SET_PRICE})</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Flush 4-point DTC Risk-Reversal Trust Bar */}
      <div className="w-full border-t border-white/12 bg-[#12100E]">
        <div className="orris-shell py-3 pr-14 lg:py-0 lg:pr-36">
          <ul className="grid grid-cols-2 gap-x-3 gap-y-2 lg:flex lg:min-h-[52px] lg:items-center lg:justify-start lg:gap-x-10">
            {TRUST_ITEMS.map(({ icon: Icon, label, mobileLabel }) => (
              <li
                key={label}
                className="flex items-center gap-1.5 text-[11.5px] leading-[1.3] tracking-[0.015em] text-[#FAF8F4]/86 sm:gap-2 sm:text-[12.5px]"
              >
                <Icon className="h-3.5 w-3.5 shrink-0 text-[#D4AF72]" strokeWidth={1.35} aria-hidden="true" />
                <span className="lg:hidden">{mobileLabel}</span>
                <span className="hidden lg:inline">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
