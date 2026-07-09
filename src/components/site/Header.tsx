"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigation, type ViewKey } from "@/store/navigation";
import { BRAND, phoneHref, whatsappHref } from "@/lib/brand";
import {
  WovenBorderStrip,
  GoldFloralDivider,
  CottonBloom,
  AmriMonogram,
  DrupatiMonogram,
} from "@/components/luxury/Ornaments";

const NAV_ITEMS: { key: ViewKey; label: string; sublabel: string; monogram?: "amri" | "drupati" }[] = [
  { key: "home", label: "Amri's", sublabel: "The House of Amritha", monogram: "amri" },
  { key: "drupati-vasthra", label: "Drupati Vasthra", sublabel: "Handcrafted customized sarees", monogram: "drupati" },
  { key: "crochet", label: "House of Crochet", sublabel: "Contemporary crochet wear · Coming soon" },
];

export default function Header() {
  const { view, setView } = useNavigation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNav = (key: ViewKey) => {
    setView(key);
    setMobileOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-700 ease-out ${
          scrolled
            ? "bg-[rgba(15,46,34,0.85)] backdrop-blur-md border-b border-[rgba(212,175,55,0.18)] py-3"
            : "bg-transparent py-4 sm:py-5"
        }`}
      >
        <div className="mx-auto max-w-[1400px] px-5 sm:px-10 lg:px-16 flex items-center justify-between">
          {/* Logo — official Amri's wordmark */}
          <button
            onClick={() => handleNav("home")}
            className="flex items-center gap-3 group min-h-[44px]"
            data-cursor="link"
            aria-label="Amri's — home"
          >
            <img
              src={BRAND.logoWordmark}
              alt="Amri's"
              className="h-8 sm:h-10 w-auto object-contain transition-transform duration-700 group-hover:scale-[1.04]"
              style={{ filter: "drop-shadow(0 1px 6px rgba(212,175,55,0.25))" }}
            />
          </button>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8 lg:gap-10">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.key}
                onClick={() => handleNav(item.key)}
                data-cursor="link"
                className={`link-luxe text-[0.7rem] tracking-luxe-sm uppercase transition-colors min-h-[44px] flex items-center ${
                  view === item.key ? "text-[#f0e68c]" : "text-[#c9bfa8]"
                }`}
                style={{ fontFamily: "var(--font-inter)" }}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Mobile toggle — full-screen luxury menu trigger */}
          <button
            onClick={() => setMobileOpen(true)}
            className="md:hidden flex flex-col gap-[5px] p-3 -mr-3 min-h-[44px] min-w-[44px] justify-center"
            data-cursor="button"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
          >
            <span className="block h-px w-6 bg-[#d4af37]" />
            <span className="block h-px w-4 bg-[#d4af37]" />
            <span className="block h-px w-5 bg-[#d4af37]" />
          </button>
        </div>
      </motion.header>

      {/* ============== FULL-SCREEN LUXURY MOBILE MENU ============== */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[200] md:hidden silk-texture flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label="Main navigation"
          >
            {/* Top bar with logo + close */}
            <div className="flex items-center justify-between px-5 pt-4 pb-3 border-b border-[rgba(212,175,55,0.18)]">
              <img
                src={BRAND.logoWordmark}
                alt="Amri's"
                className="h-8 w-auto object-contain"
                style={{ filter: "drop-shadow(0 1px 6px rgba(212,175,55,0.25))" }}
              />
              <button
                onClick={() => setMobileOpen(false)}
                className="p-3 -mr-3 min-h-[44px] min-w-[44px] flex items-center justify-center"
                data-cursor="button"
                aria-label="Close menu"
              >
                <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="#d4af37" strokeWidth="1">
                  <line x1="4" y1="4" x2="20" y2="20" strokeLinecap="round" />
                  <line x1="20" y1="4" x2="4" y2="20" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            {/* Woven border */}
            <div className="text-[#d4af37]">
              <WovenBorderStrip className="w-full h-[18px] block" />
            </div>

            {/* Nav items — large, touch-friendly, staggered reveal */}
            <nav className="flex-1 flex flex-col justify-center px-6 sm:px-10 py-8 overflow-y-auto">
              <div
                className="text-[0.6rem] tracking-luxe uppercase text-[#d4af37] mb-8 sm:mb-12"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                The Houses of Amri&apos;s
              </div>

              <div className="space-y-2 sm:space-y-3">
                {NAV_ITEMS.map((item, i) => (
                  <motion.button
                    key={item.key}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => handleNav(item.key)}
                    className={`group w-full text-left flex items-center gap-4 sm:gap-6 py-4 sm:py-5 min-h-[60px] border-b border-[rgba(212,175,55,0.15)] transition-colors ${
                      view === item.key ? "text-[#f0e68c]" : "text-[#f5f0e6]"
                    }`}
                  >
                    {/* Monogram or index */}
                    <span className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center">
                      {item.monogram === "amri" && (
                        <AmriMonogram className="w-10 h-10 sm:w-12 sm:h-12 text-[#d4af37] opacity-80 group-hover:opacity-100 transition-opacity" />
                      )}
                      {item.monogram === "drupati" && (
                        <DrupatiMonogram className="w-10 h-10 sm:w-12 sm:h-12 text-[#d4af37] opacity-80 group-hover:opacity-100 transition-opacity" />
                      )}
                      {!item.monogram && (
                        <span
                          className="text-gold-gradient"
                          style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.8rem", fontWeight: 500 }}
                        >
                          03
                        </span>
                      )}
                    </span>

                    {/* Label + sublabel */}
                    <span className="flex-1 min-w-0">
                      <span
                        className="block text-[1.6rem] sm:text-[2rem] leading-[1.1] tracking-[-0.01em]"
                        style={{ fontFamily: "var(--font-cormorant)", fontWeight: 500 }}
                      >
                        {item.label}
                      </span>
                      <span
                        className="block text-[0.65rem] sm:text-[0.7rem] tracking-luxe-sm uppercase text-[#c9bfa8] mt-1.5"
                        style={{ fontFamily: "var(--font-inter)" }}
                      >
                        {item.sublabel}
                      </span>
                    </span>

                    {/* Arrow */}
                    <svg
                      viewBox="0 0 24 24"
                      className="w-5 h-5 text-[#d4af37] flex-shrink-0 transition-transform duration-500 group-hover:translate-x-1"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1"
                    >
                      <line x1="4" y1="12" x2="20" y2="12" strokeLinecap="round" />
                      <polyline points="14 6 20 12 14 18" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </motion.button>
                ))}
              </div>
            </nav>

            {/* Bottom: contact + social */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="px-6 sm:px-10 py-6 border-t border-[rgba(212,175,55,0.18)]"
            >
              <div className="flex items-center justify-center mb-5 text-[#d4af37]">
                <GoldFloralDivider className="w-[260px] max-w-full h-[26px]" />
              </div>
              <div className="flex flex-col items-center gap-3">
                <a
                  href={`mailto:${BRAND.email}`}
                  data-cursor="link"
                  className="link-luxe text-[#f0e68c] text-xs sm:text-sm min-h-[44px] flex items-center"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {BRAND.email}
                </a>
                <a
                  href={phoneHref}
                  data-cursor="link"
                  className="link-luxe text-[#e8dcc4] text-xs sm:text-sm min-h-[44px] flex items-center"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {BRAND.phoneDisplay}
                </a>
                <a
                  href={BRAND.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="link"
                  className="link-luxe text-[#c9bfa8] text-xs sm:text-sm tracking-luxe-sm uppercase min-h-[44px] flex items-center"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  Instagram · {BRAND.instagramHandle}
                </a>
              </div>
              <div className="mt-5 flex items-center justify-center gap-2 text-[#8c8472]">
                <CottonBloom className="w-3 h-3 text-[#b8860b]" />
                <span
                  className="text-[0.55rem] tracking-luxe-sm uppercase"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  One of One · Woven Stories
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
