"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigation, type ViewKey } from "@/store/navigation";
import { AmriMonogram } from "@/components/luxury/Ornaments";

const NAV_ITEMS: { key: ViewKey; label: string }[] = [
  { key: "home", label: "Amri's" },
  { key: "drupathi-vastra", label: "Drupathi Vastra" },
  { key: "crochet", label: "House of Crochet" },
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
            : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-16 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNav("home")}
            className="flex items-center gap-3 group"
            data-cursor="link"
            aria-label="Amri's — home"
          >
            <AmriMonogram className="w-9 h-9 text-[#d4af37] transition-transform duration-700 group-hover:rotate-[8deg]" />
            <span
              className="text-gold-gradient hidden sm:block"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "1.5rem",
                fontWeight: 500,
                letterSpacing: "0.16em",
                lineHeight: 1,
              }}
            >
              Amri&apos;s
            </span>
          </button>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-10">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.key}
                onClick={() => handleNav(item.key)}
                data-cursor="link"
                className={`link-luxe text-[0.7rem] tracking-luxe-sm uppercase transition-colors ${
                  view === item.key ? "text-[#f0e68c]" : "text-[#c9bfa8]"
                }`}
                style={{ fontFamily: "var(--font-inter)" }}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden flex flex-col gap-[5px] p-2"
            data-cursor="button"
            aria-label="Toggle menu"
          >
            <span
              className={`block h-px bg-[#d4af37] transition-all duration-500 ${
                mobileOpen ? "w-6 rotate-45 translate-y-[6px]" : "w-6"
              }`}
            />
            <span
              className={`block h-px bg-[#d4af37] transition-all duration-300 ${
                mobileOpen ? "opacity-0" : "w-4"
              }`}
            />
            <span
              className={`block h-px bg-[#d4af37] transition-all duration-500 ${
                mobileOpen ? "w-6 -rotate-45 -translate-y-[6px]" : "w-5"
              }`}
            />
          </button>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-[64px] left-0 right-0 z-[99] md:hidden bg-[rgba(12,38,28,0.97)] backdrop-blur-lg border-b border-[rgba(212,175,55,0.22)]"
          >
            <nav className="flex flex-col py-6 px-8 gap-6">
              {NAV_ITEMS.map((item, i) => (
                <motion.button
                  key={item.key}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.08, duration: 0.6 }}
                  onClick={() => handleNav(item.key)}
                  className={`text-left text-sm tracking-luxe-sm uppercase transition-colors ${
                    view === item.key ? "text-[#f0e68c]" : "text-[#c9bfa8]"
                  }`}
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {item.label}
                </motion.button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
