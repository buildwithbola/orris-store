import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { BOTANICALS, PERFUMES, PRODUCTS } from "@/data/fragrances";
import { RiseHeading } from "@/components/TextMotion";

export const metadata: Metadata = {
  title: "Ingredients and Allergens: ORRIS",
  description: "Full botanical harvest origins and plain-English IFRA allergen disclosure for every ORRIS formula.",
};

export default function ProvenancePage() {
  return (
    <div className="bg-[#FAF8F4]">
      <section className="border-b border-[#DDD6CA] bg-[#EFEAE0] py-14 md:py-20">
        <div className="orris-shell">
          <RiseHeading
            as="h1"
            text="Every harvest,"
            muted="every allergen listed."
            mutedClassName="block italic text-[#635C54] sm:inline"
            className="font-display text-[clamp(2.4rem,4.6vw,4.2rem)] font-normal leading-[1.0] tracking-[-0.02em] text-[#12100E]"
          />
          <p className="mt-4 max-w-[54ch] text-[15.5px] leading-[1.6] text-[#635C54]">
            We list every harvest region, aging time, and allergen in plain English so you know what touches your skin before opening the box.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="orris-shell grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {BOTANICALS.map((bot) => {
            const linked = PERFUMES.filter((p) => bot.usedIn.includes(p.name));
            return (
              <article
                key={bot.id}
                className="flex flex-col overflow-hidden rounded-[10px] border border-[#DDD6CA] bg-[#FFFFFF]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFEAE0]">
                  <img src={bot.image} alt={bot.imageAlt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[12.5px] font-medium text-[#7A522B]">{bot.origin}</p>
                  <h2 className="mt-1 font-display text-[26px] font-normal text-[#12100E]">{bot.name}</h2>
                  <p className="mt-1 text-[13px] text-[#635C54]">{bot.harvest}</p>
                  <p className="mt-2.5 text-[14px] leading-[1.55] text-[#635C54]">{bot.role}</p>

                  {linked.length > 0 && (
                    <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                      {linked.map((p) => (
                        <Link
                          key={p.slug}
                          href={`/product/${p.slug}`}
                          className="rounded-[4px] border border-[#12100E]/12 bg-[#EFEAE0] px-3 py-1 text-[12px] font-medium text-[#12100E] hover:bg-[#12100E] hover:text-[#FAF8F4]"
                        >
                          {p.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-[#EFEAE0] py-16 md:py-20">
        <div className="orris-shell">
          <h2 className="font-display text-[34px] font-normal text-[#12100E]">
            Allergen list <span className="italic text-[#635C54]">by formula</span>
          </h2>
          <div className="mt-8 overflow-x-auto rounded-[8px] border border-[#DDD6CA] bg-[#FFFFFF] p-4 sm:p-6">
            <table className="w-full min-w-[600px] border-collapse text-left text-[14px]">
              <thead>
                <tr className="border-b border-[#12100E] text-[#635C54]">
                  <th className="py-3 pr-4 font-medium">Formula</th>
                  <th className="py-3 pr-4 font-medium">Format</th>
                  <th className="py-3 font-medium">Declared IFRA allergens</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DDD6CA]">
                {PRODUCTS.map((p) => (
                  <tr key={p.slug}>
                    <td className="py-3.5 pr-4 font-display text-[20px] text-[#12100E]">{p.name}</td>
                    <td className="py-3.5 pr-4 text-[#635C54]">{p.concentration}</td>
                    <td className="py-3.5 text-[#635C54]">{p.allergens.join(", ")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
