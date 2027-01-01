"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { COLLECTIONS } from "@/data/collections";
import { useStore } from "@/context/StoreProvider";
import { OrrisLogo } from "@/components/OrrisLogo";

const ORRIS_EASE = [0.22, 1, 0.36, 1] as const;

const NAV_LINKS = [
  { href: "/discovery", label: "Discovery" },
  { href: "/atlas", label: "Scent Organ" },
  { href: "/provenance", label: "Ingredients" },
  { href: "/journal", label: "Journal" },
];

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { bagCount, savedCount, setBagOpen, setSavedOpen, setSearchOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileShopOpen, setMobileShopOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setShopOpen(false);
    setMobileOpen(false);
    setMobileShopOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    if (!shopOpen && !mobileOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setShopOpen(false);
        setMobileOpen(false);
      }
    }
    function onDown(e: MouseEvent) {
      if (shopOpen && menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setShopOpen(false);
      }
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [shopOpen, mobileOpen]);

  const overHero = isHome && !scrolled && !mobileOpen;
  const shopActive = shopOpen || pathname === "/shop" || pathname.startsWith("/collections/");

  const headerCls = isHome
    ? overHero
      ? "fixed left-0 right-0 top-0 z-50 border-b border-white/12 bg-[#12100E]/34 text-[#FAF8F4] backdrop-blur-sm transition-colors duration-300"
      : "fixed left-0 right-0 top-0 z-50 border-b border-[#DDD6CA] bg-[#FAF8F4]/94 text-[#12100E] backdrop-blur-md transition-colors duration-300"
    : "sticky top-0 z-50 border-b border-[#DDD6CA] bg-[#FAF8F4]/95 text-[#12100E] backdrop-blur-md";

  const linkIdle = overHero ? "text-[#FAF8F4]/80 hover:text-[#FAF8F4]" : "text-[#635C54] hover:text-[#12100E]";
  const linkActive = overHero ? "text-[#FAF8F4] font-medium" : "text-[#12100E] font-medium";
  const focusCls = overHero ? "orris-focus-light" : "orris-focus";
  const iconHover = overHero ? "hover:bg-white/12" : "hover:bg-[#12100E]/[0.05]";
  const bagCls = overHero
    ? "border border-[#FAF8F4]/40 bg-[#FAF8F4] text-[#12100E] hover:border-[#D4AF72] hover:bg-[#D4AF72]"
    : "border border-[#12100E] bg-[#12100E] text-[#FAF8F4] hover:border-[#7A522B] hover:bg-[#7A522B]";

  return (
    <header className={headerCls}>
      <div className="orris-shell flex h-[66px] items-center justify-between gap-4 sm:h-[70px]">
        {/* Left: Octagonal Flacon Crest + Bodoni Moda Wordmark */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-[4px] lg:hidden ${iconHover} ${focusCls}`}
          >
            {mobileOpen ? <X className="h-[18px] w-[18px]" strokeWidth={1.35} /> : <Menu className="h-[18px] w-[18px]" strokeWidth={1.35} />}
          </button>

          <Link href="/" aria-label="ORRIS home" className={focusCls}>
            <OrrisLogo tone={overHero ? "light" : "dark"} size="sm" />
          </Link>
        </div>

        {/* Center Desktop Links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-8 lg:flex">
          <div
            ref={menuRef}
            className="relative"
            onMouseEnter={() => setShopOpen(true)}
            onMouseLeave={() => setShopOpen(false)}
          >
            <button
              type="button"
              onClick={() => setShopOpen((p) => !p)}
              aria-expanded={shopOpen}
              aria-haspopup="menu"
              aria-controls="orris-perfume-menu"
              className={`inline-flex h-10 items-center gap-1 text-[14px] tracking-[0.02em] transition-colors ${focusCls} ${
                shopActive ? linkActive : linkIdle
              }`}
            >
              <span>Perfumes</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${shopOpen ? "rotate-180" : ""}`}
                strokeWidth={1.35}
              />
            </button>

            <AnimatePresence>
              {shopOpen && (
                <motion.div
                  id="orris-perfume-menu"
                  role="menu"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.16, ease: ORRIS_EASE }}
                  className="absolute left-0 top-full z-50 pt-2"
                >
                  <div className="w-[236px] rounded-[8px] border border-[#DDD6CA] bg-[#FAF8F4] p-1.5 text-[#12100E] shadow-[0_18px_40px_rgba(18,16,14,0.12)]">
                    <Link
                      href="/shop"
                      role="menuitem"
                      onClick={() => setShopOpen(false)}
                      className={`flex min-h-[40px] items-center rounded-[4px] px-3 text-[13.5px] transition-colors orris-focus ${
                        pathname === "/shop"
                          ? "bg-[#EFEAE0] font-medium text-[#12100E]"
                          : "text-[#635C54] hover:bg-[#EFEAE0]/70 hover:text-[#12100E]"
                      }`}
                    >
                      All fragrances and home
                    </Link>
                    <div className="my-1 border-t border-[#DDD6CA]" />
                    {COLLECTIONS.map((col) => (
                      <Link
                        key={col.slug}
                        href={`/collections/${col.slug}`}
                        role="menuitem"
                        onClick={() => setShopOpen(false)}
                        className={`flex min-h-[40px] items-center rounded-[4px] px-3 text-[13.5px] transition-colors orris-focus ${
                          pathname === `/collections/${col.slug}`
                            ? "bg-[#EFEAE0] font-medium text-[#12100E]"
                            : "text-[#635C54] hover:bg-[#EFEAE0]/70 hover:text-[#12100E]"
                        }`}
                      >
                        {col.navLabel}
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {NAV_LINKS.map((link) => {
            const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`inline-flex h-10 items-center text-[14px] tracking-[0.02em] transition-colors ${focusCls} ${
                  active ? linkActive : linkIdle
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search perfumes"
            className={`inline-flex h-9 w-9 items-center justify-center rounded-[4px] ${iconHover} ${linkIdle} ${focusCls}`}
          >
            <Search className="h-[16px] w-[16px]" strokeWidth={1.35} />
          </button>

          <button
            type="button"
            onClick={() => setSavedOpen(true)}
            aria-label={`Saved perfumes (${savedCount})`}
            className={`relative inline-flex h-9 w-9 items-center justify-center rounded-[4px] ${iconHover} ${linkIdle} ${focusCls}`}
          >
            <Heart
              className="h-[16px] w-[16px]"
              strokeWidth={1.35}
              fill={savedCount > 0 ? "#7A522B" : "none"}
              color={savedCount > 0 ? "#7A522B" : "currentColor"}
            />
            {savedCount > 0 && (
              <span className="absolute right-0.5 top-0.5 inline-flex min-w-[14px] items-center justify-center rounded-[4px] bg-[#7A522B] px-1 text-[9.5px] font-medium leading-[14px] text-[#FAF8F4] tabular-nums">
                {savedCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setBagOpen(true)}
            aria-label={`Open bag (${bagCount} items)`}
            className={`ml-1.5 inline-flex h-9 items-center gap-1.5 rounded-[4px] px-3.5 text-[13px] font-medium tracking-[0.03em] transition-colors duration-200 ${bagCls} ${focusCls}`}
          >
            <ShoppingBag className="h-[14px] w-[14px]" strokeWidth={1.35} />
            <span className="hidden sm:inline">Bag</span>
            <span className="tabular-nums">{bagCount}</span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            key="orris-mobile-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: ORRIS_EASE }}
            className="overflow-hidden border-t border-[#DDD6CA] bg-[#FAF8F4] text-[#12100E] lg:hidden"
          >
            <div className="px-5 py-3">
              <div className="border-b border-[#DDD6CA]">
                <button
                  type="button"
                  onClick={() => setMobileShopOpen((p) => !p)}
                  aria-expanded={mobileShopOpen}
                  className="flex h-12 w-full items-center justify-between text-left text-[15px] font-medium"
                >
                  <span>Perfumes</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${mobileShopOpen ? "rotate-180" : ""}`}
                    strokeWidth={1.35}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {mobileShopOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.18, ease: ORRIS_EASE }}
                      className="overflow-hidden pb-2"
                    >
                      <div className="flex flex-col pl-3">
                        <Link href="/shop" className="flex min-h-[42px] items-center text-[14.5px] text-[#635C54]">
                          All fragrances and home
                        </Link>
                        {COLLECTIONS.map((col) => (
                          <Link
                            key={col.slug}
                            href={`/collections/${col.slug}`}
                            className="flex min-h-[42px] items-center text-[14.5px] text-[#635C54]"
                          >
                            {col.navLabel}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex h-12 items-center border-b border-[#DDD6CA] text-[15px] ${
                    pathname === link.href ? "font-medium text-[#12100E]" : "text-[#635C54]"
                  }`}
                >
                  {link.label}
                </Link>
              ))}

              <Link href="/contact" className="flex h-12 items-center text-[15px] text-[#635C54]">
                Paris Salon and Contact
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
