"use client";

import React, { useState } from "react";
import { Check, ChevronDown, Copy } from "lucide-react";
import { RiseHeading } from "@/components/TextMotion";

const TOPICS = ["Scent advice", "Order help", "Allergens", "Stockists"] as const;
type Topic = (typeof TOPICS)[number];

const FAQS = [
  {
    q: "How long do sample vial orders take to arrive?",
    a: "Discovery trays leave Paris and Grasse within one business day. Orders over $100 ship free worldwide.",
  },
  {
    q: "What if I break the seal before deciding?",
    a: "Wear the loose 2 ml try-first vial first. Unopened 50 ml boxes qualify for free 30-day returns.",
  },
  {
    q: "Can I visit the Paris salon in person?",
    a: "Yes. Find us at 14 Rue de Turenne, Tuesday through Sunday from 11:00 to 19:00.",
  },
];

export function ContactClient() {
  const [topic, setTopic] = useState<Topic>("Scent advice");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText("bonjour@orris.parfum");
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = "Enter a valid email address.";
    if (message.trim().length < 10) next.message = "Write at least 10 characters.";
    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }
    setErrors({});
    setSent(true);
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <div className="bg-[#FAF8F4]">
      <section className="border-b border-[#DDD6CA] bg-[#EFEAE0] py-12 md:py-16">
        <div className="orris-shell grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <RiseHeading
              as="h1"
              text="Write to"
              muted="our Paris salon."
              mutedClassName="block italic text-[#635C54]"
              className="font-display text-[clamp(2.4rem,4.6vw,4.2rem)] font-normal leading-[1.0] tracking-[-0.02em] text-[#12100E]"
            />
            <p className="mt-4 max-w-[46ch] text-[15.5px] leading-[1.6] text-[#635C54]">
              Questions about skin chemistry, allergens, room sizes, or a gift? We reply within one business day.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {TOPICS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTopic(t)}
                  aria-pressed={topic === t}
                  className={`h-10 rounded-[4px] border px-4 text-[13.5px] font-medium tracking-[0.02em] transition-colors orris-focus ${
                    topic === t
                      ? "border-[#12100E] bg-[#12100E] text-[#FAF8F4]"
                      : "border-[#DDD6CA] bg-[#FAF8F4] text-[#12100E] hover:border-[#12100E]"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-[10px] bg-[#DDD6CA]">
              <img
                src="/images/contact-paris-salon.jpg"
                alt="Calm Parisian limestone perfume counter with wooden trays, blank blotter strips, and natural morning light"
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="orris-shell grid gap-10 lg:grid-cols-12">
          <div className="rounded-[10px] border border-[#DDD6CA] bg-[#FFFFFF] p-6 sm:p-8 lg:col-span-7">
            <h2 className="font-display text-[30px] font-normal text-[#12100E]">
              Send a note <span className="italic text-[#635C54]">({topic})</span>
            </h2>

            {sent ? (
              <div className="mt-6 rounded-[8px] bg-[#EFEAE0] p-6">
                <p className="font-display text-[24px] text-[#12100E]">Note received</p>
                <p className="mt-2 text-[14.5px] text-[#635C54]">
                  Our salon will reply to your email within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-4 h-10 rounded-[4px] bg-[#12100E] px-5 text-[13.5px] font-medium tracking-[0.03em] text-[#FAF8F4] hover:bg-[#7A522B]"
                >
                  Send another note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="orris-c-name" className="mb-1.5 block text-[13.5px] font-medium text-[#12100E]">Name</label>
                    <input
                      id="orris-c-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="h-11 w-full rounded-[4px] border border-[#DDD6CA] bg-[#FAF8F4] px-4 text-[14.5px] orris-focus"
                    />
                    {errors.name && <p role="alert" className="mt-1 text-[13px] text-[#7A3524]">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="orris-c-email" className="mb-1.5 block text-[13.5px] font-medium text-[#12100E]">Email</label>
                    <input
                      id="orris-c-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-11 w-full rounded-[4px] border border-[#DDD6CA] bg-[#FAF8F4] px-4 text-[14.5px] orris-focus"
                    />
                    {errors.email && <p role="alert" className="mt-1 text-[13px] text-[#7A3524]">{errors.email}</p>}
                  </div>
                </div>
                <div>
                  <label htmlFor="orris-c-msg" className="mb-1.5 block text-[13.5px] font-medium text-[#12100E]">Message</label>
                  <textarea
                    id="orris-c-msg"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full rounded-[4px] border border-[#DDD6CA] bg-[#FAF8F4] p-4 text-[14.5px] orris-focus"
                  />
                  {errors.message && <p role="alert" className="mt-1 text-[13px] text-[#7A3524]">{errors.message}</p>}
                </div>
                <button
                  type="submit"
                  className="inline-flex h-12 items-center rounded-[4px] bg-[#12100E] px-7 text-[14px] font-medium tracking-[0.03em] text-[#FAF8F4] transition-colors hover:bg-[#7A522B] orris-focus"
                >
                  Send message
                </button>
              </form>
            )}
          </div>

          <div className="space-y-8 lg:col-span-5">
            <div className="rounded-[10px] border border-[#DDD6CA] bg-[#EFEAE0] p-6">
              <h2 className="font-display text-[26px] font-normal text-[#12100E]">Direct salon</h2>
              <p className="mt-2 text-[14.5px] text-[#635C54]">14 Rue de Turenne, 75004 Paris</p>
              <p className="mt-1 text-[14.5px] text-[#635C54]">Route de Nice, 06130 Grasse</p>
              <button
                type="button"
                onClick={copyEmail}
                className="mt-4 inline-flex h-11 items-center gap-2 rounded-[4px] border border-[#12100E]/22 bg-[#FAF8F4] px-5 text-[13.5px] font-medium text-[#12100E] hover:border-[#12100E] orris-focus"
              >
                {copied ? <Check className="h-4 w-4 text-[#7A522B]" strokeWidth={1.35} /> : <Copy className="h-4 w-4" strokeWidth={1.35} />}
                <span>{copied ? "Copied email" : "Copy bonjour@orris.parfum"}</span>
              </button>
            </div>

            <div className="divide-y divide-[#DDD6CA] border-y border-[#DDD6CA]">
              {FAQS.map((item, idx) => (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                    aria-expanded={openFaq === idx}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left text-[15px] font-medium text-[#12100E]"
                  >
                    <span>{item.q}</span>
                    <ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${openFaq === idx ? "rotate-180" : ""}`} strokeWidth={1.35} />
                  </button>
                  {openFaq === idx && (
                    <p className="pb-4 text-[14px] leading-[1.55] text-[#635C54]">{item.a}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
