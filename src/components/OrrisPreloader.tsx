"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { markSplashDone } from "@/lib/splashSync";
import { OrrisMark } from "@/components/OrrisLogo";

const LETTERS = ["O", "R", "R", "I", "S"];
const SPLASH_KEY = "orris_splash_seen";

export function OrrisPreloader() {
  const [visible, setVisible] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [instant, setInstant] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(SPLASH_KEY) === "1") {
        markSplashDone();
        setInstant(true);
        setVisible(false);
        return;
      }
      window.sessionStorage.setItem(SPLASH_KEY, "1");
    } catch {}

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduced(prefersReduced);

    const readyMs = prefersReduced ? 60 : 320;
    const hideMs = prefersReduced ? 100 : 480;

    const t1 = window.setTimeout(() => {
      markSplashDone();
    }, readyMs);

    const t2 = window.setTimeout(() => {
      setVisible(false);
    }, hideMs);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  useEffect(() => {
    if (!visible) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [visible]);

  if (instant) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="orris-noir-veil"
          data-orris-preloader="true"
          initial={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{
            duration: reduced ? 0.1 : 0.28,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#12100E] px-6 text-[#FAF8F4]"
          aria-hidden="true"
        >
          <div className="flex flex-col items-center gap-5">
            <div className="orris-splash-crest">
              <OrrisMark tone="gold" className="h-[58px] w-[48px] sm:h-[68px] sm:w-[56px]" />
            </div>

            <div
              className="flex items-baseline gap-[0.22em] font-display text-[48px] font-normal leading-none tracking-[0.06em] text-[#FAF8F4] sm:text-[74px]"
              style={{ marginRight: "-0.22em" }}
            >
              {LETTERS.map((letter, idx) => (
                <span key={`${letter}-${idx}`} className="inline-block overflow-hidden py-1">
                  <span
                    className="orris-splash-letter"
                    style={{ animationDelay: `${idx * 28 + 40}ms` }}
                  >
                    {letter}
                  </span>
                </span>
              ))}
            </div>

            <span className="orris-splash-rule block h-px w-20 bg-[#D4AF72]" />

            <div className="orris-splash-origin flex items-center gap-7 font-sans text-[12.5px] font-normal tracking-[0.08em] text-[#FAF8F4]/72">
              <span>Eau de Parfum</span>
              <span>Paris, Grasse</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
