import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { JOURNAL_POSTS } from "@/data/journal";
import { RiseHeading } from "@/components/TextMotion";

export const metadata: Metadata = {
  title: "Journal: ORRIS",
  description:
    "In-depth plain-English guides on skin-testing perfume, choosing home scent by room size, and aging Florentine iris root.",
};

export default function JournalPage() {
  return (
    <div className="bg-[#FAF8F4]">
      <section className="border-b border-[#DDD6CA] bg-[#EFEAE0] py-14 md:py-20">
        <div className="orris-shell">
          <RiseHeading
            as="h1"
            text="The Grasse notebook."
            muted="Practical scent guides."
            mutedClassName="block italic text-[#635C54]"
            className="font-display text-[clamp(2.4rem,4.6vw,4.2rem)] font-normal leading-[1.03] tracking-[-0.02em] text-[#12100E]"
          />
          <p className="mt-4 max-w-[54ch] text-[15.5px] leading-[1.6] text-[#635C54]">
            In-depth guides on testing perfume on skin, matching home scent to room size, and aging Florentine iris root.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="orris-shell grid gap-6 md:grid-cols-3">
          {JOURNAL_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/journal/${post.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-[10px] border border-[#DDD6CA] bg-[#FFFFFF] orris-focus"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#EFEAE0]">
                <img
                  src={post.coverImage}
                  alt={post.coverAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-[12.5px] text-[#7A522B]">
                  {post.category}, {post.readTime}, {post.sections.length} chapters
                </p>
                <h2 className="mt-1.5 font-display text-[26px] font-normal leading-[1.12] text-[#12100E] group-hover:text-[#7A522B]">
                  {post.title} <span className="italic text-[#635C54]">{post.mutedTitle}</span>
                </h2>
                <p className="mt-2.5 text-[14px] leading-[1.6] text-[#635C54]">{post.summary}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[13px] font-medium text-[#12100E]">
                  <span>Read full guide</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" strokeWidth={1.35} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
