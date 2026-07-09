"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useNavigation } from "@/store/navigation";
import { Reveal, HeadlineReveal, StaggerGroup, StaggerItem } from "@/components/luxury/Reveal";
import LuxuryImage from "@/components/luxury/LuxuryImage";
import {
  WovenBorderStrip,
  GoldFloralDivider,
  CottonBloom,
  PaisleyMotif,
  LotusOrnament,
  MandalaRing,
  AmriMonogram,
  DrupatiMonogram,
} from "@/components/luxury/Ornaments";
import { BRAND } from "@/lib/brand";

export default function HomeView() {
  const { setView } = useNavigation();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroImageY = useTransform(heroProgress, [0, 1], ["0%", "20%"]);
  const heroTextY = useTransform(heroProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(heroProgress, [0, 0.8], [1, 0]);

  return (
    <div className="relative">
      {/* ============================ HERO ============================ */}
      <section
        ref={heroRef}
        className="relative min-h-[100svh] flex items-center justify-center overflow-hidden"
      >
        {/* Background image with parallax */}
        <motion.div
          style={{ y: heroImageY }}
          className="absolute inset-0 -z-10"
        >
          <LuxuryImage
            src="/images/hero-silk.jpg"
            alt="Draped emerald silk with antique gold zari embroidery"
            palette="emerald"
            pattern="weave"
            ratio="wide"
            parallax
            priority
            className="absolute inset-0 w-full h-full !aspect-auto"
          />
        </motion.div>

        {/* Dark overlay for legibility */}
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "linear-gradient(180deg, rgba(15,46,34,0.55) 0%, rgba(15,46,34,0.35) 40%, rgba(15,46,34,0.75) 100%)",
          }}
        />

        {/* Floating mandala decoration */}
        <motion.div
          initial={{ opacity: 0, rotate: -20 }}
          animate={{ opacity: 0.12, rotate: 0 }}
          transition={{ duration: 3, ease: [0.22, 1, 0.36, 1] }}
          className="absolute right-[-180px] top-[10%] text-[#d4af37] hidden lg:block"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 240, repeat: Infinity, ease: "linear" }}
          >
            <MandalaRing className="w-[520px] h-[520px]" />
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: heroTextY, opacity: heroOpacity }}
          className="relative z-10 max-w-[1100px] mx-auto px-5 sm:px-10 lg:px-16 text-center pt-20"
        >
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center gap-3 sm:gap-4 mb-6 sm:mb-8"
          >
            <span className="h-px w-8 sm:w-12 bg-gradient-to-r from-transparent to-[#d4af37]" />
            <span
              className="text-[#d4af37] tracking-luxe uppercase text-[0.55rem] sm:text-[0.62rem]"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              The House of {BRAND.founderName}
            </span>
            <span className="h-px w-8 sm:w-12 bg-gradient-to-l from-transparent to-[#d4af37]" />
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6, duration: 1.4 }}
            className="text-[#f5f0e6] leading-[0.95] tracking-[-0.02em]"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(3.2rem, 9vw, 8rem)",
              fontWeight: 400,
            }}
          >
            Every Thread
            <br />
            <span className="text-gold-shimmer italic" style={{ fontWeight: 400 }}>
              Has A Story
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.2, duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 mx-auto max-w-2xl text-[#e8dcc4] leading-relaxed"
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: "clamp(0.95rem, 1.4vw, 1.1rem)",
              fontWeight: 300,
              letterSpacing: "0.02em",
            }}
          >
            Handpicked heirloom textiles transformed into one-of-a-kind
            creations, crafted exclusively for you — never repeated, never
            mass produced.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.6, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-5"
          >
            <button
              onClick={() => setView("drupati-vasthra")}
              data-cursor="button"
              className="btn-gold"
            >
              Explore {BRAND.houseDrupati}
            </button>
            <button
              onClick={() => {
                const el = document.getElementById("philosophy");
                el?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              data-cursor="button"
              className="btn-outline-gold"
            >
              Discover Our Philosophy
            </button>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.4, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        >
          <span
            className="text-[#c9bfa8] tracking-luxe uppercase text-[0.55rem]"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-10 bg-gradient-to-b from-[#d4af37] to-transparent"
          />
        </motion.div>
      </section>

      {/* ===================== WOVEN BORDER DIVIDER ===================== */}
      <div className="text-[#d4af37] relative">
        <WovenBorderStrip className="w-full h-[22px] block" />
      </div>

      {/* ===================== WHO IS AMRI'S ===================== */}
      <section id="philosophy" className="relative py-20 sm:py-32 lg:py-48 overflow-hidden">
        {/* Faint paisley decoration */}
        <div className="absolute left-[-40px] top-1/3 text-[#d4af37] opacity-[0.08] pointer-events-none">
          <PaisleyMotif className="w-32 h-48" />
        </div>

        <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            {/* Image column */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <Reveal y={40}>
                <div className="relative">
                  <LuxuryImage
                    src="/images/atelier-portrait.jpg"
                    alt="Amritha examining a handpicked heirloom textile in her atelier"
                    palette="emerald"
                    pattern="floral"
                    ratio="portrait"
                    className="border border-[rgba(212,175,55,0.22)]"
                  />
                  {/* Floating cotton bloom accent */}
                  <div className="absolute -top-6 -right-6 text-[#d4af37] animate-float-silk">
                    <CottonBloom className="w-16 h-16" />
                  </div>
                  {/* Caption */}
                  <div
                    className="mt-5 text-[0.7rem] tracking-luxe-sm uppercase text-[#c9bfa8]"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    Amritha · Founder & Curator
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Text column */}
            <div className="lg:col-span-7 order-1 lg:order-2">
              <Reveal>
                <div className="flex items-center gap-3 mb-6">
                  <CottonBloom className="w-4 h-4 text-[#d4af37]" />
                  <span className="eyebrow">Who is Amri&apos;s?</span>
                </div>
              </Reveal>

              <HeadlineReveal
                as="h2"
                text="She does not simply sell sarees. She travels India in search of extraordinary textiles."
                className="text-[#f5f0e6] leading-[1.1] tracking-[-0.01em]"
                delay={0.1}
              />

              <div className="mt-10 space-y-6">
                <Reveal delay={0.4}>
                  <p
                    className="text-[#e8dcc4] leading-[1.9] text-[1.05rem]"
                    style={{ fontFamily: "var(--font-inter)", fontWeight: 300 }}
                  >
                    Amri&apos;s is the creative identity of Amritha — a personal
                    luxury house built around a single belief: that a textile
                    is not a product, but a living archive of hands, regions,
                    and centuries of craft. Each season, Amritha travels
                    through the weaving towns of India, walking the same
                    streets her grandmother&apos;s generation once did, sitting
                    beside master artisans whose families have practiced a
                    single weave for ten, twelve, sometimes fifteen generations.
                  </p>
                </Reveal>

                <Reveal delay={0.55}>
                  <p
                    className="text-[#e8dcc4] leading-[1.9] text-[1.05rem]"
                    style={{ fontFamily: "var(--font-inter)", fontWeight: 300 }}
                  >
                    She visits the looms of Kanchipuram and Banaras, the
                    ikat yards of Pochampally, the cotton villages of Kerala,
                    the chikankari workshops of Lucknow. She listens. She
                    learns the lineage of a weave before she ever lifts a
                    saree from its folds. And when she chooses, she chooses
                    one — only ever one — because the work of a master
                    weaver should never be repeated, only honoured.
                  </p>
                </Reveal>

                <Reveal delay={0.7}>
                  <p
                    className="text-[#e8dcc4] leading-[1.9] text-[1.05rem]"
                    style={{ fontFamily: "var(--font-inter)", fontWeight: 300 }}
                  >
                    What returns to the atelier is then shaped — by hand, by
                    intent, by the story of the person who will one day wear
                    it. Embroidery, hand painting, crochet detailing,
                    handmade tassels, custom borders, personalized blouses —
                    every transformation is a dialogue between the textile
                    and its future owner. No two creations are alike. No two
                    will ever be alike. This is the only rule of the house.
                  </p>
                </Reveal>
              </div>

              {/* Travel locations */}
              <Reveal delay={0.85}>
                <div className="mt-12 pt-8 border-t border-[rgba(212,175,55,0.18)]">
                  <div
                    className="text-[0.62rem] tracking-luxe uppercase text-[#d4af37] mb-5"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    She has walked among the looms of
                  </div>
                  <div className="flex flex-wrap gap-x-6 gap-y-3">
                    {[
                      "Kanchipuram",
                      "Banaras",
                      "Varanasi",
                      "Vizag",
                      "Coimbatore",
                      "Pochampally",
                      "Kerala",
                      "Lucknow",
                    ].map((place, i) => (
                      <motion.span
                        key={place}
                        initial={{ opacity: 0, y: 8 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.05 * i, duration: 0.8 }}
                        className="text-[#c9bfa8] text-sm italic"
                        style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.05rem" }}
                      >
                        {place}
                        {i < 7 && (
                          <span className="text-[#d4af37] ml-6 not-italic">·</span>
                        )}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== WHAT WE BELIEVE ===================== */}
      <section className="relative py-20 sm:py-32 lg:py-48 silk-texture-soft border-y border-[rgba(212,175,55,0.18)]">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-16">
          <div className="text-center mb-20">
            <Reveal>
              <div className="flex items-center justify-center gap-4 mb-6">
                <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#d4af37]" />
                <span className="eyebrow">What We Believe</span>
                <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#d4af37]" />
              </div>
            </Reveal>
            <HeadlineReveal
              as="h2"
              text="Three principles. One philosophy."
              className="text-[#f5f0e6] text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1.1] tracking-[-0.01em]"
            />
            <Reveal delay={0.3}>
              <div className="mt-10 mx-auto max-w-md">
                <GoldFloralDivider className="w-full h-[30px] text-[#d4af37]" />
              </div>
            </Reveal>
          </div>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10" stagger={0.18}>
            {BELIEFS.map((b, i) => (
              <StaggerItem key={b.title}>
                <div className="luxe-card group h-full p-10 lg:p-12 border border-[rgba(212,175,55,0.22)] bg-[rgba(20,57,43,0.4)] backdrop-blur-sm">
                  {/* Numbered ornament */}
                  <div className="flex items-center justify-between mb-8">
                    <span
                      className="text-gold-gradient"
                      style={{
                        fontFamily: "var(--font-cormorant)",
                        fontSize: "3rem",
                        fontWeight: 400,
                        lineHeight: 1,
                      }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <LotusOrnament className="w-12 h-9 text-[#d4af37] opacity-70 group-hover:opacity-100 transition-opacity duration-700" />
                  </div>

                  <h3
                    className="text-[#f5f0e6] text-[1.8rem] leading-[1.1] mb-5"
                    style={{ fontFamily: "var(--font-cormorant)", fontWeight: 500 }}
                  >
                    {b.title}
                  </h3>

                  <p
                    className="text-[#c9bfa8] leading-[1.8]"
                    style={{ fontFamily: "var(--font-inter)", fontWeight: 300, fontSize: "0.95rem" }}
                  >
                    {b.body}
                  </p>

                  {/* Bottom gold accent */}
                  <div className="mt-8 flex items-center gap-2">
                    <span className="h-px w-8 bg-[#d4af37]" />
                    <span
                      className="text-[#d4af37] tracking-luxe-sm uppercase text-[0.6rem]"
                      style={{ fontFamily: "var(--font-inter)" }}
                    >
                      {b.tag}
                    </span>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ===================== THE HOUSES OF AMRI'S ===================== */}
      <section className="relative py-20 sm:py-32 lg:py-48">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-16">
          <div className="text-center mb-20">
            <Reveal>
              <div className="flex items-center justify-center gap-4 mb-6">
                <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#d4af37]" />
                <span className="eyebrow">The Houses of Amri&apos;s</span>
                <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#d4af37]" />
              </div>
            </Reveal>
            <HeadlineReveal
              as="h2"
              text="Two expressions of one vision."
              className="text-[#f5f0e6] text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1.1] tracking-[-0.01em]"
            />
            <Reveal delay={0.3}>
              <p
                className="mt-8 mx-auto max-w-xl text-[#c9bfa8] leading-relaxed"
                style={{ fontFamily: "var(--font-inter)", fontWeight: 300, fontSize: "1rem" }}
              >
                Amri&apos;s is the parent identity — the artistic vision of
                Amritha. The Houses are expressions of that vision, each with
                its own craft, its own story, its own discipline.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Drupati Vasthra */}
            <Reveal y={40}>
              <button
                onClick={() => setView("drupati-vasthra")}
                data-cursor="button"
                className="luxe-card group block w-full text-left p-1 border border-[rgba(212,175,55,0.22)] bg-[rgba(20,57,43,0.3)]"
              >
                <div className="relative overflow-hidden">
                  <LuxuryImage
                    src="/images/dv-hero.jpg"
                    alt="Handwoven silk with antique gold zari — House of Drupati Vasthra"
                    palette="emerald"
                    pattern="floral"
                    ratio="landscape"
                    parallax
                  />
                  {/* Overlay gradient */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, transparent 30%, rgba(15,46,34,0.92) 100%)",
                    }}
                  />
                  {/* Monogram */}
                  <div className="absolute top-6 right-6 text-[#d4af37] opacity-90 group-hover:scale-110 transition-transform duration-700">
                    <DrupatiMonogram className="w-14 h-14" />
                  </div>
                  {/* Bottom content */}
                  <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-10">
                    <div
                      className="text-[#d4af37] tracking-luxe uppercase text-[0.6rem] mb-3"
                      style={{ fontFamily: "var(--font-inter)" }}
                    >
                      House No. 01
                    </div>
                    <h3
                      className="text-[#f5f0e6] text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.05]"
                      style={{ fontFamily: "var(--font-cormorant)", fontWeight: 500 }}
                    >
                      Drupati Vasthra
                    </h3>
                    <p
                      className="mt-3 text-[#e8dcc4] leading-relaxed max-w-md"
                      style={{ fontFamily: "var(--font-inter)", fontWeight: 300, fontSize: "0.95rem" }}
                    >
                      One-of-a-kind handcrafted customized sarees — each a
                      singular heirloom, woven for one owner alone.
                    </p>
                    <div className="mt-6 inline-flex items-center gap-3 text-[#f0e68c]">
                      <span
                        className="tracking-luxe-sm uppercase text-[0.7rem]"
                        style={{ fontFamily: "var(--font-inter)" }}
                      >
                        Explore
                      </span>
                      <span className="h-px w-10 bg-[#d4af37] group-hover:w-16 transition-all duration-500" />
                    </div>
                  </div>
                </div>
              </button>
            </Reveal>

            {/* House of Crochet */}
            <Reveal y={40} delay={0.15}>
              <button
                onClick={() => setView("crochet")}
                data-cursor="button"
                className="luxe-card group block w-full text-left p-1 border border-[rgba(212,175,55,0.22)] bg-[rgba(20,57,43,0.3)]"
              >
                <div className="relative overflow-hidden">
                  <LuxuryImage
                    src="/images/crochet-hero.jpg"
                    alt="Handmade crochet textile — House of Crochet"
                    palette="ivory"
                    pattern="weave"
                    ratio="landscape"
                    parallax
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, transparent 30%, rgba(15,46,34,0.92) 100%)",
                    }}
                  />
                  {/* Coming soon ribbon */}
                  <div className="absolute top-6 right-6 px-4 py-1.5 border border-[#d4af37] bg-[rgba(15,46,34,0.7)] backdrop-blur-sm">
                    <span
                      className="text-[#f0e68c] tracking-luxe-sm uppercase text-[0.55rem]"
                      style={{ fontFamily: "var(--font-inter)" }}
                    >
                      Coming Soon
                    </span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-10">
                    <div
                      className="text-[#d4af37] tracking-luxe uppercase text-[0.6rem] mb-3"
                      style={{ fontFamily: "var(--font-inter)" }}
                    >
                      House No. 02
                    </div>
                    <h3
                      className="text-[#f5f0e6] text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.05]"
                      style={{ fontFamily: "var(--font-cormorant)", fontWeight: 500 }}
                    >
                      House of Crochet
                    </h3>
                    <p
                      className="mt-3 text-[#e8dcc4] leading-relaxed max-w-md"
                      style={{ fontFamily: "var(--font-inter)", fontWeight: 300, fontSize: "0.95rem" }}
                    >
                      Contemporary handcrafted crochet wear — a quieter,
                      lighter language of the hand, soon to be woven into
                      reality.
                    </p>
                    <div className="mt-6 inline-flex items-center gap-3 text-[#c9bfa8]">
                      <span
                        className="tracking-luxe-sm uppercase text-[0.7rem]"
                        style={{ fontFamily: "var(--font-inter)" }}
                      >
                        In Atelier
                      </span>
                      <span className="h-px w-10 bg-[#b8860b]" />
                    </div>
                  </div>
                </div>
              </button>
            </Reveal>
          </div>

          {/* Closing line */}
          <Reveal delay={0.2}>
            <div className="mt-20 text-center">
              <AmriMonogram className="w-12 h-12 text-[#d4af37] mx-auto opacity-80" />
              <p
                className="mt-6 mx-auto max-w-2xl text-[#c9bfa8] italic leading-relaxed"
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "1.4rem",
                  fontWeight: 400,
                }}
              >
                &ldquo;Every piece begins with a journey, is shaped by hand,
                and exists only once.&rdquo;
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

const BELIEFS = [
  {
    title: "Curated by Hand",
    body: "Every textile is personally selected by Amritha from the looms of master artisans across India. No agent, no catalogue, no shortcut — only the slow, deliberate act of choosing one piece from a thousand, because that one spoke.",
    tag: "Selected, not sourced",
  },
  {
    title: "Crafted for You",
    body: "Every detail of the final creation reflects your story — your colours, your rituals, your occasions. Hand embroidery, painting, crochet, tassels, borders, blouses; every technique is a chapter written for one reader alone.",
    tag: "Personal, never templated",
  },
  {
    title: "Made Once",
    body: "Never repeated. Never mass produced. One creation. One owner. The day a piece leaves the atelier, its design is retired forever — a single, unrepeatable weave between maker, wearer, and time.",
    tag: "One of one, always",
  },
];
