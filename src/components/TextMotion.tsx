"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useInView } from "motion/react";
import { isSplashDone, onSplashReady } from "@/lib/splashSync";

interface RiseHeadingProps {
  as?: "h1" | "h2";
  text: string;
  muted?: string;
  mutedClassName?: string;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

function splitWords(segment: string): string[] {
  return segment.trim().split(/\s+/).filter(Boolean);
}

export function RiseHeading({
  as = "h2",
  text,
  muted,
  mutedClassName = "block italic text-[#635C54]",
  className = "",
  delay = 0,
  immediate = false,
}: RiseHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const [splashReady, setSplashReady] = useState(() => isSplashDone());

  useEffect(() => {
    if (splashReady) return;
    return onSplashReady(() => setSplashReady(true));
  }, [splashReady]);

  const ready = immediate ? splashReady : splashReady && inView;

  const { fullText, segments } = useMemo(() => {
    const rawParts = [
      { value: text, isMuted: false },
      ...(muted ? [{ value: muted, isMuted: true }] : []),
    ];
    const joined = rawParts
      .map((p) => p.value.trim())
      .filter(Boolean)
      .join(" ");

    let runningWord = 0;
    const built = rawParts.map((part) => {
      const words = splitWords(part.value).map((word) => ({
        word,
        idx: runningWord++,
      }));
      return { isMuted: part.isMuted, words };
    });

    return { fullText: joined, segments: built };
  }, [text, muted]);

  const Tag = as;

  return (
    <Tag
      ref={ref}
      data-rise-heading="true"
      aria-label={fullText}
      className={`${className} ${ready ? "orris-rise-ready" : ""}`.trim()}
    >
      {segments.map((seg, segIdx) => {
        const wordNodes = seg.words.map((w, wIdx) => (
          <React.Fragment key={`${segIdx}-${w.idx}-${w.word}`}>
            <span className="orris-rise-mask">
              <span
                className="orris-rise-word whitespace-nowrap"
                style={{ animationDelay: `${delay + w.idx * 55}ms` }}
              >
                {w.word}
              </span>
            </span>
            {wIdx < seg.words.length - 1 ? " " : null}
          </React.Fragment>
        ));

        return (
          <React.Fragment key={segIdx}>
            {segIdx > 0 ? " " : null}
            {seg.isMuted ? (
              <span aria-hidden="true" className={mutedClassName}>
                {wordNodes}
              </span>
            ) : (
              <span aria-hidden="true">{wordNodes}</span>
            )}
          </React.Fragment>
        );
      })}
    </Tag>
  );
}

export function OrrisTextChoreographer() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let observer: IntersectionObserver | null = null;
    let cancelSplash: (() => void) | null = null;
    const rafId = window.requestAnimationFrame(() => {
      const main = document.querySelector("main");
      if (!main) return;

      const proseEls = Array.from(main.querySelectorAll<HTMLElement>("p, blockquote")).filter(
        (el) => {
          if (el.closest("button, a, table, [role='alert'], [data-no-rise], .sr-only")) {
            return false;
          }
          const txt = (el.textContent ?? "").trim();
          return txt.length >= 24;
        }
      );

      for (const el of proseEls) {
        el.classList.remove("orris-prose-in");
        el.style.animationDelay = "";
        el.classList.add("orris-prose-init");
      }

      const start = () => {
        const vh = window.innerHeight || 900;
        let heroIdx = 0;
        const belowFold: HTMLElement[] = [];

        for (const el of proseEls) {
          const rect = el.getBoundingClientRect();
          if (rect.top < vh * 0.96) {
            el.style.animationDelay = `${Math.min(heroIdx, 4) * 45 + 60}ms`;
            el.classList.add("orris-prose-in");
            heroIdx++;
          } else {
            belowFold.push(el);
          }
        }

        if (belowFold.length === 0) return;

        observer = new IntersectionObserver(
          (entries) => {
            let batchIdx = 0;
            for (const entry of entries) {
              if (!entry.isIntersecting) continue;
              const el = entry.target as HTMLElement;
              el.style.animationDelay = `${Math.min(batchIdx * 24, 96)}ms`;
              batchIdx++;
              el.classList.add("orris-prose-in");
              observer?.unobserve(el);
            }
          },
          { rootMargin: "0px 0px -2% 0px", threshold: 0.01 }
        );

        for (const el of belowFold) observer.observe(el);
      };

      cancelSplash = onSplashReady(start);
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      cancelSplash?.();
      observer?.disconnect();
    };
  }, [pathname]);

  return null;
}
