import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { JOURNAL_POSTS, getJournalBySlug } from "@/data/journal";
import { DISCOVERY_SET_PRICE, getProductBySlug } from "@/data/fragrances";
import { ProductCard } from "@/components/ProductCard";

export function generateStaticParams() {
  return JOURNAL_POSTS.map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getJournalBySlug(slug);
  if (!post) return { title: "Journal: ORRIS" };
  return {
    title: `${post.title} ${post.mutedTitle}: ORRIS`,
    description: post.summary,
  };
}

export default async function JournalDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getJournalBySlug(slug);
  if (!post) notFound();

  const related = post.relatedSlugs
    .map((s) => getProductBySlug(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const otherGuides = JOURNAL_POSTS.filter((j) => j.slug !== post.slug);

  return (
    <article className="bg-[#FAF8F4] text-[#12100E]">
      {/* Editorial Article Hero */}
      <section className="border-b border-[#DDD6CA] bg-[#EFEAE0] py-12 md:py-16">
        <div className="orris-shell max-w-[1040px]">
          <Link
            href="/journal"
            className="inline-flex h-9 items-center gap-1.5 rounded-[4px] border border-[#12100E]/18 bg-[#FAF8F4] px-4 text-[13px] font-medium text-[#12100E] transition-colors hover:bg-[#12100E] hover:text-[#FAF8F4] orris-focus"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.35} />
            <span>All guides</span>
          </Link>

          <p className="mt-6 text-[13px] font-medium text-[#7A522B]">
            {post.category}, {post.published}, {post.readTime}
          </p>

          <h1 className="mt-2 font-display text-[clamp(2.35rem,4.8vw,4.1rem)] font-normal leading-[1.03] tracking-[-0.02em] text-[#12100E]">
            {post.title} <span className="italic text-[#635C54]">{post.mutedTitle}</span>
          </h1>

          <p className="mt-4 max-w-[60ch] text-[17px] leading-[1.6] text-[#635C54]">
            {post.summary}
          </p>

          <p className="mt-4 text-[13px] text-[#635C54]">By {post.author}</p>
        </div>
      </section>

      {/* Main Long-Form Guide Layout */}
      <section className="py-12 md:py-16">
        <div className="orris-shell max-w-[1040px]">
          <div className="aspect-[16/9] w-full overflow-hidden rounded-[10px] bg-[#EFEAE0]">
            <img src={post.coverImage} alt={post.coverAlt} className="h-full w-full object-cover" />
          </div>

          <div className="mt-10 grid gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-12">
            {/* Desktop Sticky Outline Rail */}
            <aside className="hidden lg:col-span-3 lg:block">
              <div className="sticky top-24 space-y-6">
                <nav aria-label="In this guide">
                  <p className="font-display text-[17px] font-normal text-[#12100E]">
                    In this guide
                  </p>
                  <ul className="mt-3 space-y-2.5 border-l border-[#DDD6CA] pl-4 text-[13px] leading-[1.4]">
                    {post.sections.map((sec) => (
                      <li key={sec.id}>
                        <a
                          href={`#${sec.id}`}
                          className="text-[#635C54] transition-colors hover:text-[#7A522B]"
                        >
                          {sec.heading}
                        </a>
                      </li>
                    ))}
                    <li>
                      <a
                        href="#quick-guide"
                        className="text-[#635C54] transition-colors hover:text-[#7A522B]"
                      >
                        {post.quickGuide.title}
                      </a>
                    </li>
                    <li>
                      <a
                        href="#guide-faq"
                        className="text-[#635C54] transition-colors hover:text-[#7A522B]"
                      >
                        Common questions
                      </a>
                    </li>
                  </ul>
                </nav>

                <div className="rounded-[8px] border border-[#DDD6CA] bg-[#EFEAE0] p-4">
                  <p className="font-display text-[17px] font-normal text-[#12100E]">
                    Try at home
                  </p>
                  <p className="mt-1.5 text-[12.5px] leading-[1.5] text-[#635C54]">
                    Pick any 3 vials for ${DISCOVERY_SET_PRICE}. Full credit applies to a 50 ml bottle.
                  </p>
                  <Link
                    href="/discovery"
                    className="group mt-3 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#7A522B] hover:underline underline-offset-4"
                  >
                    <span>Build your set</span>
                    <ArrowRight
                      className="h-3 w-3 transition-transform group-hover:translate-x-1"
                      strokeWidth={1.35}
                    />
                  </Link>
                </div>
              </div>
            </aside>

            {/* Primary Reading Column */}
            <div className="min-w-0 lg:col-span-9">
              <div className="min-w-0 max-w-[66ch]">
                <p className="text-[18px] leading-[1.68] text-[#12100E]">{post.intro}</p>

                {/* Key Takeaways Box */}
                <div className="mt-8 rounded-[8px] border border-[#DDD6CA] bg-[#EFEAE0] p-5 sm:p-6">
                  <h2 className="font-display text-[22px] font-normal text-[#12100E]">
                    Key takeaways
                  </h2>
                  <ul className="mt-3 space-y-2.5 text-[14.5px] leading-[1.55] text-[#4E4740]">
                    {post.takeaways.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7A522B]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Guide Chapters */}
                <div className="mt-12 space-y-12">
                  {post.sections.map((sec) => (
                    <section key={sec.id} id={sec.id} className="scroll-mt-24">
                      <h2 className="font-display text-[28px] font-normal leading-[1.15] tracking-[-0.015em] text-[#12100E] sm:text-[32px]">
                        {sec.heading}
                      </h2>

                      <div className="mt-4 space-y-4">
                        {sec.paragraphs.map((para, idx) => (
                          <p
                            key={idx}
                            className="text-[16px] leading-[1.75] text-[#4E4740]"
                          >
                            {para}
                          </p>
                        ))}
                      </div>

                      {sec.bullets && sec.bullets.length > 0 && (
                        <ul className="mt-5 space-y-2.5 border-y border-[#DDD6CA] py-4 text-[15px] leading-[1.6] text-[#12100E]">
                          {sec.bullets.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span
                                className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[#7A522B]"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {sec.tip && (
                        <aside className="mt-5 border-l-2 border-[#7A522B] bg-[#EFEAE0]/60 py-3.5 pl-4 pr-4 text-[14.5px] leading-[1.6] text-[#4E4740]">
                          <span className="font-medium text-[#12100E]">Desk note: </span>
                          {sec.tip}
                        </aside>
                      )}
                    </section>
                  ))}
                </div>

                {/* Quick Reference Table */}
                <section id="quick-guide" className="mt-14 scroll-mt-24">
                  <h2 className="font-display text-[26px] font-normal leading-[1.18] text-[#12100E] sm:text-[30px]">
                    {post.quickGuide.title}
                  </h2>

                  <div className="mt-4 max-w-full overflow-x-auto rounded-[8px] border border-[#DDD6CA] bg-[#FFFFFF]">
                    <table className="w-full min-w-[540px] border-collapse text-left text-[13.5px]">
                      <thead>
                        <tr className="border-b border-[#DDD6CA] bg-[#FAF8F4]">
                          {post.quickGuide.columns.map((col) => (
                            <th
                              key={col}
                              className="px-4 py-3 font-medium text-[#12100E]"
                            >
                              {col}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#DDD6CA]">
                        {post.quickGuide.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 py-3 leading-[1.45] ${
                                  cIdx === 0
                                    ? "font-medium text-[#12100E]"
                                    : "text-[#635C54]"
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* Common Questions */}
                <section id="guide-faq" className="mt-14 scroll-mt-24">
                  <h2 className="font-display text-[26px] font-normal leading-[1.18] text-[#12100E] sm:text-[30px]">
                    Common questions
                  </h2>

                  <div className="mt-4 divide-y divide-[#DDD6CA] border-y border-[#DDD6CA]">
                    {post.faqs.map((faq) => (
                      <div key={faq.q} className="py-5">
                        <h3 className="text-[15.5px] font-medium text-[#12100E]">
                          {faq.q}
                        </h3>
                        <p className="mt-2 text-[14.5px] leading-[1.65] text-[#635C54]">
                          {faq.a}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Bottom Guide Conversion Box */}
                <div className="mt-12 rounded-[10px] border border-[#DDD6CA] bg-[#FFFFFF] p-6 sm:p-8">
                  <h2 className="font-display text-[26px] font-normal leading-[1.15] text-[#12100E]">
                    Ready to smell it on your own skin?
                  </h2>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[#635C54]">
                    Build a custom 3-vial tray with automatic ${DISCOVERY_SET_PRICE} bottle credit, or answer three calm questions to find your match.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Link
                      href="/discovery"
                      className="inline-flex h-11 items-center rounded-[4px] bg-[#12100E] px-5 text-[13.5px] font-medium tracking-[0.03em] text-[#FAF8F4] transition-colors hover:bg-[#7A522B] orris-focus"
                    >
                      Try 3 Vials (${DISCOVERY_SET_PRICE})
                    </Link>
                    <Link
                      href="/atlas"
                      className="inline-flex h-11 items-center rounded-[4px] border border-[#12100E]/22 px-5 text-[13.5px] font-medium tracking-[0.02em] text-[#12100E] transition-colors hover:border-[#12100E] orris-focus"
                    >
                      Take the scent quiz
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products + Text-Only More Guides */}
      <section className="border-t border-[#DDD6CA] bg-[#EFEAE0] py-16">
        <div className="orris-shell max-w-[1040px]">
          {related.length > 0 && (
            <div>
              <h2 className="font-display text-[30px] font-normal text-[#12100E]">
                Shop what we mention
              </h2>
              <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-3">
                {related.map((p) => (
                  <ProductCard key={p.slug} product={p} showQuickAdd />
                ))}
              </div>
            </div>
          )}

          {otherGuides.length > 0 && (
            <div className={related.length > 0 ? "mt-14 border-t border-[#DDD6CA] pt-12" : ""}>
              <h2 className="font-display text-[26px] font-normal text-[#12100E]">
                More from the notebook
              </h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {otherGuides.map((guide) => (
                  <Link
                    key={guide.slug}
                    href={`/journal/${guide.slug}`}
                    className="group flex h-full flex-col rounded-[8px] border border-[#DDD6CA] bg-[#FFFFFF] p-5 transition-colors hover:border-[#7A522B]/50 orris-focus"
                  >
                    <span className="text-[12.5px] text-[#7A522B]">
                      {guide.category}, {guide.readTime}
                    </span>
                    <h3 className="mt-1.5 font-display text-[23px] font-normal leading-[1.15] text-[#12100E] group-hover:text-[#7A522B]">
                      {guide.title}{" "}
                      <span className="italic text-[#635C54]">{guide.mutedTitle}</span>
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.55] text-[#635C54]">
                      {guide.summary}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[13px] font-medium text-[#12100E]">
                      <span>Read guide</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                        strokeWidth={1.35}
                      />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </article>
  );
}
