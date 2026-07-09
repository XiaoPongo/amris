"use client";

import { useNavigation, type ViewKey } from "@/store/navigation";
import { BRAND, phoneHref, whatsappHref } from "@/lib/brand";
import {
  WovenBorderStrip,
  GoldFloralDivider,
  CottonBloom,
  PaisleyMotif,
} from "@/components/luxury/Ornaments";

export default function Footer() {
  const { setView } = useNavigation();
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-16 sm:mt-24 lg:mt-32 silk-texture-soft border-t border-[rgba(212,175,55,0.18)]">
      {/* Woven saree border strip — heritage textile detail */}
      <div className="text-[#d4af37] overflow-hidden">
        <WovenBorderStrip className="w-full h-[22px] block" />
      </div>

      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-16 py-16">
        {/* Top section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-5">
            {/* Official wordmark logo */}
            <img
              src={BRAND.logoWordmark}
              alt="Amri's"
              className="h-14 w-auto mb-5 object-contain"
              style={{ filter: "drop-shadow(0 1px 6px rgba(212,175,55,0.25))" }}
            />
            <p
              className="text-[#c9bfa8] max-w-sm leading-relaxed"
              style={{ fontFamily: "var(--font-inter)", fontSize: "0.9rem" }}
            >
              The creative identity of {BRAND.founderName}. A personal luxury
              house celebrating handpicked heirloom textiles, transformed into
              one-of-a-kind creations — never repeated, never mass produced.
            </p>
            <div className="mt-6 flex items-center gap-3 text-[#d4af37]">
              <CottonBloom className="w-5 h-5" />
              <span
                className="tracking-luxe-sm uppercase text-[0.62rem] text-[#c9bfa8]"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                Handpicked · Handmade · Timeless
              </span>
            </div>
          </div>

          {/* Houses */}
          <div className="md:col-span-3">
            <h4
              className="text-[0.65rem] tracking-luxe-sm uppercase text-[#d4af37] mb-5"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              The Houses
            </h4>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => setView("drupati-vasthra")}
                  data-cursor="link"
                  className="link-luxe text-[#c9bfa8] text-sm"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {BRAND.houseDrupati}
                </button>
              </li>
              <li>
                <button
                  onClick={() => setView("crochet")}
                  data-cursor="link"
                  className="link-luxe text-[#c9bfa8] text-sm"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {BRAND.houseCrochet}
                </button>
              </li>
              <li>
                <button
                  onClick={() => setView("home")}
                  data-cursor="link"
                  className="link-luxe text-[#c9bfa8] text-sm"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  Our Philosophy
                </button>
              </li>
            </ul>
          </div>

          {/* Atelier — Contact */}
          <div className="md:col-span-4">
            <h4
              className="text-[0.65rem] tracking-luxe-sm uppercase text-[#d4af37] mb-5"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              The Atelier
            </h4>
            <p
              className="text-[#c9bfa8] text-sm leading-relaxed mb-5"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              By appointment. Each creation begins with a conversation —
              share your story, and we will shape textiles around it.
            </p>
            <ul className="space-y-3 text-sm" style={{ fontFamily: "var(--font-inter)" }}>
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  data-cursor="link"
                  className="link-luxe text-[#f0e68c] break-all"
                >
                  {BRAND.email}
                </a>
              </li>
              <li>
                <a
                  href={phoneHref}
                  data-cursor="link"
                  className="link-luxe text-[#e8dcc4]"
                >
                  {BRAND.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="link"
                  className="link-luxe text-[#e8dcc4]"
                >
                  WhatsApp · {BRAND.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={BRAND.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="link"
                  className="link-luxe text-[#f0e68c]"
                >
                  Instagram · {BRAND.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="my-12 flex items-center justify-center text-[#d4af37]">
          <GoldFloralDivider className="w-[320px] max-w-full h-[30px]" />
        </div>

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3 text-[#8c8472]">
            <PaisleyMotif className="w-4 h-6 text-[#b8860b]" />
            <span
              className="text-[0.7rem] tracking-luxe-sm uppercase"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              © {year} Amri&apos;s · House of {BRAND.founderName}
            </span>
          </div>
          <div
            className="text-[0.65rem] tracking-luxe-sm uppercase text-[#6f6856]"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            One of One · Woven Stories
          </div>
        </div>
      </div>

      {/* Bottom woven border */}
      <div className="text-[#b8860b] opacity-60 overflow-hidden">
        <WovenBorderStrip className="w-full h-[14px] block" />
      </div>
    </footer>
  );
}
