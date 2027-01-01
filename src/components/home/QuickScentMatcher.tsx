import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { RiseHeading } from "@/components/TextMotion";

export function QuickScentMatcher() {
  return (
    <section
      id="scent-matcher"
      className="w-full scroll-mt-[68px] bg-[#12100E] py-16 text-[#FAF8F4] md:py-24"
    >
      <div className="orris-shell">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 6 Cols: Clean Scent Quiz Teaser */}
          <div className="lg:col-span-6">
            <RiseHeading
              as="h2"
              text="Not sure which bottle fits?"
              muted="Take the scent finder."
              mutedClassName="block italic text-[#D4AF72]"
              className="font-display text-[36px] font-normal leading-[1.02] tracking-[-0.02em] sm:text-[52px]"
            />

            <p className="mt-4 max-w-[46ch] text-[15.5px] leading-[1.6] text-[#FAF8F4]/76">
              Answer a few quick questions about mood, season, and trail to get a matched bottle in under a minute.
            </p>

            <ul className="mt-7 divide-y divide-white/12 border-y border-white/12 text-[14.5px] text-[#FAF8F4]/88">
              <li className="py-3.5">Matches skin scent or room trail</li>
              <li className="py-3.5">Shows how notes evolve over 8 hours</li>
              <li className="py-3.5">Pairs directly with a home scent</li>
            </ul>

            <div className="mt-8">
              <Link
                href="/atlas"
                className="group inline-flex h-12 items-center gap-2 rounded-[4px] bg-[#D4AF72] px-7 text-[14.5px] font-medium tracking-[0.03em] text-[#12100E] transition-colors duration-200 hover:bg-[#E3C48E] orris-focus-light"
              >
                <span>Take the scent quiz</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.35} />
              </Link>
            </div>
          </div>

          {/* Right 6 Cols: Editorial Bottle Plate */}
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[10px] bg-[#211C18]">
              <img
                src="/images/stages-iris-bottle.jpg"
                alt="ORRIS Iris No. 1 Pallida octagonal glass bottle resting in shifting studio daylight showing natural pale gold oil"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
