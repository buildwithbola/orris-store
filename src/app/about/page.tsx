import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { RiseHeading } from "@/components/TextMotion";

export const metadata: Metadata = {
  title: "Our Story: ORRIS",
  description: "How ORRIS composes quiet, transparent fragrances and home scent between Paris and Grasse.",
};

const STATS = [
  { value: "3 years", label: "Iris root aging before pressing" },
  { value: "2 ml", label: "Free vial with every 50 ml bottle" },
  { value: "$38", label: "Auto discovery set credit" },
  { value: "0%", label: "Phthalates or added dye" },
];

const STANDARDS = [
  {
    title: "Wear it before opening",
    body: "Perfume smells different after four hours on skin than on paper. Every 50 ml bottle includes a loose 2 ml vial to test first.",
  },
  {
    title: "List what goes inside",
    body: "We name every harvest region and allergen in plain English. Nothing is hidden behind vague label wording.",
  },
  {
    title: "Made for real rooms",
    body: "Candles, incense, and diffusers are poured for everyday rooms with honest burn times and reusable stoneware vessels.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#FAF8F4]">
      <section className="py-14 md:py-22">
        <div className="orris-shell">
          <RiseHeading
            as="h1"
            text="Quiet scent,"
            muted="made to live with."
            mutedClassName="block italic text-[#635C54] sm:inline"
            className="font-display text-[clamp(2.6rem,5.2vw,4.6rem)] font-normal leading-[0.98] tracking-[-0.02em] text-[#12100E]"
          />
          <p className="mt-5 max-w-[52ch] text-[16.5px] leading-[1.65] text-[#635C54]">
            ORRIS makes five small-batch perfumes and four home scent pieces between a blending bench in Grasse and a limestone salon in Paris.
          </p>

          <div className="mt-10 aspect-[16/9] w-full overflow-hidden rounded-[10px] bg-[#EFEAE0]">
            <img
              src="/images/about-paris-atelier.jpg"
              alt="Sunlit Parisian fragrance studio table holding glass apothecary bottles, cotton blotter strips, and raw stone trays"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#EFEAE0] py-16 md:py-24">
        <div className="orris-shell grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="aspect-[16/11] w-full overflow-hidden rounded-[10px] bg-[#DDD6CA]">
              <img
                src="/images/about-perfumer-hands.jpg"
                alt="Perfumer hands carefully weighing botanical oil with a glass pipette inside a calm daylight studio"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <RiseHeading
              text="Why we skipped"
              muted="loud perfume counters."
              mutedClassName="block italic text-[#635C54]"
              className="font-display text-[clamp(2rem,3.6vw,3.2rem)] font-normal leading-[1.04] text-[#12100E]"
            />
            <p className="mt-5 max-w-[48ch] text-[16px] leading-[1.7] text-[#635C54]">
              Buying perfume after thirty seconds under store lights leaves half-used bottles on bathroom shelves. We built a slower, simpler way to choose scent online.
            </p>
            <p className="mt-4 max-w-[48ch] text-[16px] leading-[1.7] text-[#635C54]">
              Every formula keeps raw ingredients clear: Florentine iris root, green fig leaf, Haitian vetiver, and dry Atlas cedar, without heavy sugar.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#12100E] py-16 text-[#FAF8F4] md:py-20">
        <div className="orris-shell grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="border-t border-white/20 pt-5">
              <p className="font-display text-[clamp(2.3rem,3.8vw,3.5rem)] font-normal leading-none text-[#D4AF72] tabular-nums">
                {s.value}
              </p>
              <p className="mt-2.5 text-[14px] text-[#FAF8F4]/76">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="orris-shell">
          <RiseHeading
            text="Paris salon."
            muted="Grasse harvests."
            mutedClassName="block italic text-[#635C54] sm:inline"
            className="font-display text-[clamp(2rem,3.6vw,3.2rem)] font-normal leading-[1.04] text-[#12100E]"
          />

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <figure>
              <div className="aspect-[16/10] w-full overflow-hidden rounded-[10px] bg-[#EFEAE0]">
                <img
                  src="/images/about-grasse-harvest.jpg"
                  alt="Morning sunlight across pale stone terraces and botanical fields in southern France near Grasse"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-4">
                <h2 className="font-display text-[26px] font-normal text-[#12100E]">
                  Slow aging in Grasse
                </h2>
                <p className="mt-1.5 max-w-[46ch] text-[14.5px] leading-[1.6] text-[#635C54]">
                  Each batch rests for eight weeks before cold filtering and bottling in thick French glass.
                </p>
              </figcaption>
            </figure>

            <figure>
              <div className="aspect-[16/10] w-full overflow-hidden rounded-[10px] bg-[#EFEAE0]">
                <img
                  src="/images/provenance-botanicals.jpg"
                  alt="Overhead study of dried Florentine orris iris roots, fresh fig leaves, Haitian vetiver roots, and golden benzoin resin on slate"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-4">
                <h2 className="font-display text-[26px] font-normal text-[#12100E]">
                  Raw botanicals left clear
                </h2>
                <p className="mt-1.5 max-w-[46ch] text-[14.5px] leading-[1.6] text-[#635C54]">
                  Grower regions and allergen lists appear plainly beside every fragrance.
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="bg-[#EFEAE0] py-16 md:py-24">
        <div className="orris-shell">
          <RiseHeading
            text="Three promises"
            muted="on every bottle."
            mutedClassName="block italic text-[#635C54] sm:inline"
            className="font-display text-[clamp(2rem,3.6vw,3.2rem)] font-normal leading-[1.04] text-[#12100E]"
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {STANDARDS.map((item) => (
              <div
                key={item.title}
                className="rounded-[8px] border border-[#DDD6CA] bg-[#FFFFFF] p-6"
              >
                <h3 className="font-display text-[25px] font-normal text-[#12100E]">{item.title}</h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#635C54]">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="orris-shell">
          <RiseHeading
            text="Start with"
            muted="three vials at home."
            mutedClassName="block italic text-[#635C54] sm:inline"
            className="font-display text-[clamp(2.2rem,4vw,3.5rem)] font-normal leading-[1.02] text-[#12100E]"
          />
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/discovery"
              className="group inline-flex h-12 items-center gap-2 rounded-[4px] bg-[#12100E] px-7 text-[14px] font-medium tracking-[0.03em] text-[#FAF8F4] transition-colors hover:bg-[#7A522B] orris-focus"
            >
              <span>Build your 3-vial set</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.35} />
            </Link>
            <Link
              href="/atlas"
              className="inline-flex h-12 items-center rounded-[4px] border border-[#12100E]/25 px-7 text-[14px] font-medium tracking-[0.02em] text-[#12100E] hover:border-[#12100E] orris-focus"
            >
              Take the scent quiz
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
