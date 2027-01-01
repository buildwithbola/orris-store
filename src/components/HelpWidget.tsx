"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, RotateCcw, Send, X } from "lucide-react";
import { useStore } from "@/context/StoreProvider";
import { getProductBySlug } from "@/data/fragrances";
import {
  QUICK_PROMPTS,
  type ConciergeLink,
  type ConciergeRecommendation,
  getConciergeReply,
} from "@/lib/concierge";
import { OrrisMark } from "@/components/OrrisLogo";

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
  recommendations?: ConciergeRecommendation[];
  link?: ConciergeLink;
}

const WELCOME_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  text: "Bonjour. Ask me for a perfume match by mood, home scent advice, or how our 2 ml try-first vial and $38 credit work.",
};

export function HelpWidget() {
  const pathname = usePathname();
  const { addItem, bagOpen, savedOpen, searchOpen } = useStore();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  const listRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const el = listRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [open, messages, typing]);

  if (bagOpen || savedOpen || searchOpen) return null;
  const shiftForStickyBar = pathname.startsWith("/product/") || pathname === "/discovery";

  const sendMessage = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    timerRef.current = window.setTimeout(() => {
      const reply = getConciergeReply(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          text: reply.text,
          recommendations: reply.recommendations,
          link: reply.link,
        },
      ]);
      setTyping(false);
      timerRef.current = null;
    }, 260);
  };

  const resetChat = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setTyping(false);
    setInput("");
    setMessages([WELCOME_MESSAGE]);
    inputRef.current?.focus();
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendMessage(input);
  };

  return (
    <div
      className={`fixed right-4 z-40 md:bottom-5 md:right-5 ${
        shiftForStickyBar ? "bottom-24" : "bottom-4"
      }`}
    >
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-label="ORRIS Scent Concierge"
            className="mb-3 flex w-[360px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-[8px] border border-[#DDD6CA] bg-[#FAF8F4] text-[#12100E] shadow-[0_20px_48px_rgba(18,16,14,0.16)]"
          >
            {/* Dark Maison Noir Header */}
            <div className="flex items-center justify-between gap-2 bg-[#12100E] px-4 py-3 text-[#FAF8F4]">
              <div className="flex items-center gap-2.5">
                <OrrisMark tone="gold" className="h-[22px] w-[18px] shrink-0" />
                <div className="min-w-0">
                  <p className="font-display text-[18px] font-normal leading-none tracking-[0.02em] text-[#FAF8F4]">
                    ORRIS Concierge
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-[11px] text-[#FAF8F4]/72">
                    <span
                      className="inline-block h-1.5 w-1.5 rounded-full bg-[#D4AF72]"
                      aria-hidden="true"
                    />
                    <span>Grasse scent desk</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={resetChat}
                  aria-label="Reset conversation"
                  title="Reset conversation"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-[4px] text-[#FAF8F4]/75 transition-colors hover:bg-white/10 hover:text-[#FAF8F4] orris-focus-light"
                >
                  <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.35} />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close concierge"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-[4px] text-[#FAF8F4]/80 transition-colors hover:bg-white/10 hover:text-[#FAF8F4] orris-focus-light"
                >
                  <X className="h-4 w-4" strokeWidth={1.35} />
                </button>
              </div>
            </div>

            {/* Scrollable Message Stream */}
            <div
              ref={listRef}
              aria-live="polite"
              className="max-h-[290px] space-y-3 overflow-y-auto overscroll-contain px-4 py-4 sm:max-h-[330px]"
            >
              {messages.map((msg) => {
                const isUser = msg.role === "user";
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
                  >
                    <div
                      className={`max-w-[88%] rounded-[8px] px-3.5 py-2.5 text-[13px] leading-[1.52] ${
                        isUser
                          ? "bg-[#12100E] text-[#FAF8F4]"
                          : "border border-[#DDD6CA] bg-[#FFFFFF] text-[#12100E]"
                      }`}
                    >
                      <p>{msg.text}</p>

                      {msg.link && (
                        <Link
                          href={msg.link.href}
                          onClick={() => setOpen(false)}
                          className="mt-2 inline-flex items-center gap-1 text-[12px] font-medium text-[#7A522B] hover:underline underline-offset-4"
                        >
                          <span>{msg.link.label}</span>
                          <ArrowRight className="h-3 w-3" strokeWidth={1.35} />
                        </Link>
                      )}
                    </div>

                    {/* Zero-image typographic product action cards */}
                    {msg.recommendations && msg.recommendations.length > 0 && (
                      <div className="mt-2 w-full max-w-[88%] space-y-2">
                        {msg.recommendations.map((item) => {
                          const product = getProductBySlug(item.slug);
                          if (!product) return null;
                          const sizeObj =
                            product.sizes.find((s) => s.id === item.sizeId) ??
                            product.sizes[0];

                          return (
                            <div
                              key={`${msg.id}-${item.slug}-${sizeObj.id}`}
                              className="rounded-[8px] border border-[#DDD6CA] bg-[#FFFFFF] p-3"
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div className="min-w-0">
                                  <p className="font-display text-[17px] font-normal leading-[1.15] text-[#12100E]">
                                    {product.name}
                                  </p>
                                  <p className="mt-0.5 text-[11.5px] leading-[1.4] text-[#635C54]">
                                    {item.reason}
                                  </p>
                                </div>
                                <span className="shrink-0 text-[12.5px] font-medium tabular-nums text-[#12100E]">
                                  ${sizeObj.price}
                                </span>
                              </div>

                              <div className="mt-2.5 flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => {
                                    addItem({
                                      slug: product.slug,
                                      sizeId: sizeObj.id,
                                      openDrawer: true,
                                    });
                                    setOpen(false);
                                  }}
                                  className="inline-flex h-8 flex-1 items-center justify-center rounded-[4px] bg-[#12100E] px-3 text-[11.5px] font-medium tracking-[0.02em] text-[#FAF8F4] transition-colors hover:bg-[#7A522B] orris-focus"
                                >
                                  Add to bag ({sizeObj.label})
                                </button>
                                <Link
                                  href={`/product/${product.slug}`}
                                  onClick={() => setOpen(false)}
                                  className="inline-flex h-8 items-center justify-center rounded-[4px] border border-[#DDD6CA] px-3 text-[11.5px] font-medium text-[#12100E] transition-colors hover:border-[#12100E] orris-focus"
                                >
                                  View
                                </Link>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}

              {typing && (
                <div className="flex items-start">
                  <div className="inline-flex items-center gap-1 rounded-[8px] border border-[#DDD6CA] bg-[#FFFFFF] px-3.5 py-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#7A522B]/60" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[#7A522B]/40" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[#7A522B]/25" />
                  </div>
                </div>
              )}
            </div>

            {/* One-Click Starter Prompts */}
            <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto border-t border-[#DDD6CA] bg-[#EFEAE0]/60 px-3 py-2">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="shrink-0 whitespace-nowrap rounded-[4px] border border-[#DDD6CA] bg-[#FFFFFF] px-2.5 py-1 text-[11.5px] text-[#12100E] transition-colors hover:border-[#7A522B] hover:text-[#7A522B] orris-focus"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Working Chat Input Form */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-[#DDD6CA] bg-[#FFFFFF] px-3 py-2.5"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about scents, vials, or shipping..."
                aria-label="Message ORRIS Concierge"
                className="h-9 min-w-0 flex-1 rounded-[4px] border border-[#DDD6CA] bg-[#FAF8F4] px-3 text-[13px] text-[#12100E] placeholder:text-[#635C54]/75 focus:border-[#7A522B] focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                aria-label="Send message"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] bg-[#12100E] text-[#FAF8F4] transition-colors hover:bg-[#7A522B] disabled:cursor-not-allowed disabled:opacity-40 orris-focus"
              >
                <Send className="h-3.5 w-3.5" strokeWidth={1.35} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Closed Floating Trigger */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? "Close concierge" : "Open ORRIS Concierge"}
          className="inline-flex h-11 w-11 items-center justify-center gap-2 rounded-[4px] border border-[#D4AF72]/35 bg-[#12100E] text-[13px] font-medium tracking-[0.03em] text-[#FAF8F4] transition-colors hover:bg-[#241F1B] md:h-10 md:w-auto md:px-4 orris-focus-light"
        >
          {open ? (
            <X className="h-4 w-4" strokeWidth={1.35} />
          ) : (
            <OrrisMark tone="gold" className="h-[18px] w-[15px] shrink-0" />
          )}
          <span className="hidden md:inline">{open ? "Close" : "Concierge"}</span>
        </button>
      </div>
    </div>
  );
}
