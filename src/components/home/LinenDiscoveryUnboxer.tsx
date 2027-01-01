import React from "react";
import Link from "next/link";
import { ArrowRight, Clock, FlaskConical, Tag } from "lucide-react";
import {
  DISCOVERY_CREDIT_AMOUNT,
  DISCOVERY_SET_PRICE,
  getDiscoverySetProduct,
} from "@/data/fragrances";
import { RiseHeading } from "@/components/TextMotion";

const JOURNEY_STEPS = [
  { icon: FlaskConical, label: "Pick 3 vials", detail: "Your own mix" },
  { icon: Clock, label: "Wear 7 days", detail: "On real skin" },
  { icon: Tag, label: `$${DISCOVERY_CREDIT_AMOUNT} off 50 ml`, detail: "Auto-applied" },
];

export function LinenDiscoveryUnboxer() {
  const discoveryProduct = getDiscoverySetProduct();

  return (
    <section
      id="discovery-atelier"
      className="w-full scroll-mt-[68px] bg-[#FAF8F4] py-16 text-[#12100E] md:py-24"
    >
      <div className="orris-shell">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left 6 Cols: Value Story + 3-Step Visual Journey */}
          <div className="lg:col-span-6">
            <RiseHeading
              as="h2"
              text="Try three on skin,"
              muted={`keep $${DISCOVERY_CREDIT_AMOUNT} toward your bottle.`}
              mutedClassName="block italic text-[#635C54]"
              className="font-display text-[34px] font-normal leading-[1.03] tracking-[-0.02em] sm:text-[50px]"
            />

            <p className="mt-4 max-w-[46ch] text-[15px] leading-[1.6] text-[#635C54]">
              Live with three 2 ml sprays for a week before buying a full bottle. Your entire ${DISCOVERY_SET_PRICE} comes off your next 50 ml order.
            </p>

            <div className="mt-7 grid grid-cols-3 gap-2.5 sm:gap-3">
              {JOURNEY_STEPS.map(({ icon: Icon, label, detail }) => (
                <div
                  key={label}
                  className="rounded-[8px] border border-[#DDD6CA] bg-[#EFEAE0] p-3.5 sm:p-4"
                >
                  <Icon
                    className="h-4 w-4 text-[#7A522B]"
                    strokeWidth={1.35}
                    aria-hidden="true"
                  />
                  <p className="mt-3 text-[12.5px] font-medium leading-tight text-[#12100E] sm:text-[14px]">
                    {label}
                  </p>
                  <p className="mt-1 text-[11px] text-[#635C54] sm:text-[12.5px]">
                    {detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link
                href="/discovery"
                className="group inline-flex h-12 items-center gap-2 rounded-[4px] bg-[#12100E] px-7 text-[14px] font-medium tracking-[0.03em] text-[#FAF8F4] transition-colors duration-200 hover:bg-[#7A522B] orris-focus"
              >
                <span>Build your 3-vial set (${DISCOVERY_SET_PRICE})</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.35} />
              </Link>
            </div>

            <p className="mt-4 text-[13px] text-[#635C54]">
              75 sprays total, linen tray and cotton blotters included.
            </p>
          </div>

          {/* Right 6 Cols: Full-Bleed Rounded Photo Plate with Clean Corner Stamp */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[10px] bg-[#EFEAE0]">
              <div className="aspect-[5/4] w-full">
                <img
                  src={discoveryProduct.image}
                  alt={discoveryProduct.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>

              <span className="pointer-events-none absolute bottom-4 left-4 rounded-[4px] bg-[#12100E] px-4 py-2 text-[12px] font-medium tracking-[0.03em] text-[#FAF8F4]">
                ${DISCOVERY_SET_PRICE} set = ${DISCOVERY_CREDIT_AMOUNT} credit
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
