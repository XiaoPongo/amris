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
  CornerFlourish,
  DrupatiMonogram,
  TasselMotif,
} from "@/components/luxury/Ornaments";
import { BRAND, phoneHref, whatsappHref } from "@/lib/brand";

const TIMELINE = [
  {
    step: "01",
    title: "The Village",
    body: "It begins in a weaving town — Kanchipuram, Banaras, Pochampally, the Kerala coast, the chikankari workshops of Lucknow. A place where the rhythm of the loom or the needle has not changed in centuries, and where the air carries the scent of dyed yarn and old wood.",
  },
  {
    step: "02",
    title: "The Master Weaver",
    body: "Amritha sits beside the weaver — sometimes for hours, sometimes across multiple visits — learning the lineage of the weave, the technique, the motif vocabulary, the dye tradition. She does not buy a saree; she chooses one she has understood.",
  },
  {
    step: "03",
    title: "Handpicked by Amritha",
    body: "From dozens of finished pieces on the loom, she lifts one. Only one. The choice is instinctive and slow — based on fall, weight, the way light moves across the weave, and the quiet certainty that this textile deserves a singular life.",
  },
  {
    step: "04",
    title: "Customized by Hand",
    body: "Back at the atelier, the textile enters dialogue with its future owner. Embroidery is sketched, palettes are matched, blouse shapes are drawn, tassels are twisted by hand. Every decision is a conversation, never a template.",
  },
  {
    step: "05",
    title: "Created for You",
    body: "Weeks — sometimes months — later, the piece is finished. It exists once. It will never be made again. It carries the village, the weaver, the curator, and the wearer in its folds. A single, unrepeatable story, ready to be worn.",
  },
];

const SAREE_TYPES = [
  {
    name: "Kanchipuram Silk",
    region: "Tamil Nadu",
    palette: "emerald" as const,
    pattern: "floral" as const,
    image: "/images/saree-kanchipuram.jpg",
    body: "Temple borders, korvai weaving, real zari peacocks — the heaviest, most architectural of South Indian silks, woven on three-shuttle looms by master families of Kanchipuram.",
  },
  {
    name: "Banarasi",
    region: "Varanasi",
    palette: "burgundy" as const,
    pattern: "floral" as const,
    image: "/images/saree-banarasi.jpg",
    body: "Mughal-inspired brocade jaals in fine katan silk, woven with intricate kalgis and hunting scenes — the storied silk of Varanasi, often considered the most romantic weave in India.",
  },
  {
    name: "Pochampally",
    region: "Telangana",
    palette: "emerald" as const,
    pattern: "weave" as const,
    image: "/images/saree-pochampally.jpg",
    body: "Double ikat — where every single yarn is resist-dyed before weaving, so the pattern emerges only on the loom. A single Pochampally can take a weaver two months to complete.",
  },
  {
    name: "Kasavu",
    region: "Kerala",
    palette: "ivory" as const,
    pattern: "weave" as const,
    image: "/images/saree-kasavu.jpg",
    body: "Pure cream cotton with a handwoven antique gold zari kasavu border — the iconic mundu of Kerala, an exercise in restraint, in negative space, in quiet ceremony.",
  },
  {
    name: "Pure Cotton",
    region: "Handloom",
    palette: "olive" as const,
    pattern: "floral" as const,
    image: "/images/saree-cotton.jpg",
    body: "Handspun, handwoven pure cotton with traditional gold block-printed florals — the most honest, most wearable, and most quietly luxurious everyday textile in the house.",
  },
  {
    name: "Chikankari",
    region: "Lucknow",
    palette: "ivory" as const,
    pattern: "floral" as const,
    image: "/images/saree-chikankari.jpg",
    body: "The hand-embroidered white-on-white shadow work of Lucknow — delicate floral and paisley stitches on sheer muslin or viscose, where every thread is pulled by hand and the negative space becomes the design.",
  },
];

const CUSTOMIZATIONS = [
  {
    name: "Hand Embroidery",
    desc: "Zardozi, aari, chikankari — gold metallic thread worked by hand into motifs chosen with you.",
    icon: "needle",
  },
  {
    name: "Hand Painting",
    desc: "Patachitra, madhubani, kalamkari — pigment on silk, painted freehand by master painters.",
    icon: "brush",
  },
  {
    name: "Crochet Detailing",
    desc: "Fine ivory crochet borders, edgings, and yoke detailing — a quiet bridge between the two houses.",
    icon: "hook",
  },
  {
    name: "Handmade Tassels",
    desc: "Twisted, knotted, beaded — each tassel group is made by hand to complement the textile's palette.",
    icon: "tassel",
  },
  {
    name: "Personalized Borders",
    desc: "Custom-woven or custom-stitched antique gold borders, designed to lengthen, frame, or transform.",
    icon: "border",
  },
  {
    name: "Custom Blouse Design",
    desc: "Pattern, neckline, sleeve, back, embroidery — drafted and stitched to your measurements and your story.",
    icon: "blouse",
  },
  {
    name: "Hand Finishing",
    desc: "Invisible hemming, hand-bound falls, interlining, fall-stitching — the unseen work that gives a saree its fall.",
    icon: "finish",
  },
  {
    name: "Personal Styling",
    desc: "A conversation with Amritha about occasion, palette, jewellery, and drape — a complete styling brief.",
    icon: "style",
  },
];

const WHY_CHOOSE = [
  "Handpicked",
  "One of One",
  "Artisan Sourced",
  "Designed Around You",
  "Handmade",
  "Never Mass Produced",
  "Timeless",
];

export default function DrupatiVasthraView() {
  const { setView } = useNavigation();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);

  return (
    <div className="relative">
      {/* ============================ HERO ============================ */}
      <section
        ref={heroRef}
        className="relative min-h-[100svh] flex items-center justify-center overflow-hidden"
      >
        <motion.div style={{ y: heroY }} className="absolute inset-0 -z-10">
          <LuxuryImage
            src="/images/dv-hero.jpg"
            alt="Macro of handwoven Kanchipuram silk with antique gold zari"
            palette="emerald"
            pattern="floral"
            ratio="wide"
            parallax
            priority
            className="absolute inset-0 w-full h-full !aspect-auto"
          />
        </motion.div>

        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "linear-gradient(180deg, rgba(15,46,34,0.6) 0%, rgba(15,46,34,0.3) 40%, rgba(15,46,34,0.85) 100%)",
          }}
        />

        {/* Floating tassel decoration */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 0.5, y: 0 }}
          transition={{ duration: 2, delay: 0.5 }}
          className="absolute left-[8%] top-[15%] text-[#d4af37] hidden lg:block animate-float-silk"
        >
          <TasselMotif className="w-12 h-24" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 0.5, y: 0 }}
          transition={{ duration: 2, delay: 0.7 }}
          className="absolute right-[10%] top-[20%] text-[#d4af37] hidden lg:block animate-float-silk"
          style={{ animationDelay: "1.5s" }}
        >
          <TasselMotif className="w-10 h-20" />
        </motion.div>

        <div className="relative z-10 max-w-[1100px] mx-auto px-6 sm:px-10 lg:px-16 text-center pt-20">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center gap-4 mb-8"
          >
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#d4af37]" />
            <span
              className="text-[#d4af37] tracking-luxe uppercase text-[0.62rem]"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              House No. 01 · Drupati Vasthra
            </span>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#d4af37]" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="text-[#f5f0e6] leading-[0.95] tracking-[-0.02em]"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(3rem, 8vw, 7rem)",
              fontWeight: 400,
            }}
          >
            Where Heritage
            <br />
            <span className="text-gold-shimmer italic">Becomes Personal</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 mx-auto max-w-2xl text-[#e8dcc4] leading-relaxed"
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: "clamp(0.95rem, 1.3vw, 1.05rem)",
              fontWeight: 300,
            }}
          >
            A Drupati Vasthra saree is not bought. It is composed — from
            village, to weaver, to curator, to your hands. Every step is
            deliberate, every step is human, every step is irreversible.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 1 }}
            className="mt-14"
          >
            <button
              onClick={() => {
                const el = document.getElementById("journey");
                el?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              data-cursor="button"
              className="btn-gold"
            >
              Follow the Journey
            </button>
          </motion.div>

          {/* Tagline strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
            className="mt-20 flex items-center justify-center gap-6 text-[#c9bfa8]"
          >
            <span
              className="tracking-luxe-sm uppercase text-[0.6rem]"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Handpicked
            </span>
            <span className="text-[#d4af37]">·</span>
            <span
              className="tracking-luxe-sm uppercase text-[0.6rem]"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Handcrafted
            </span>
            <span className="text-[#d4af37]">·</span>
            <span
              className="tracking-luxe-sm uppercase text-[0.6rem]"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Custom Made
            </span>
          </motion.div>
        </div>
      </section>

      {/* Woven divider */}
      <div className="text-[#d4af37]">
        <WovenBorderStrip className="w-full h-[22px] block" />
      </div>

      {/* ===================== THE JOURNEY (TIMELINE) ===================== */}
      <section id="journey" className="relative py-20 sm:py-32 lg:py-48 overflow-hidden">
        {/* Decorative paisleys */}
        <div className="absolute right-[-30px] top-[15%] text-[#d4af37] opacity-[0.08] pointer-events-none">
          <PaisleyMotif className="w-40 h-56 rotate-12" />
        </div>

        <div className="mx-auto max-w-[1300px] px-6 sm:px-10 lg:px-16">
          <div className="text-center mb-24">
            <Reveal>
              <div className="flex items-center justify-center gap-4 mb-6">
                <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#d4af37]" />
                <span className="eyebrow">The Journey of a Saree</span>
                <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#d4af37]" />
              </div>
            </Reveal>
            <HeadlineReveal
              as="h2"
              text="From village to you, in five slow steps."
              className="text-[#f5f0e6] text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1.1] tracking-[-0.01em]"
            />
            <Reveal delay={0.3}>
              <p
                className="mt-8 mx-auto max-w-2xl text-[#c9bfa8] leading-relaxed"
                style={{ fontFamily: "var(--font-inter)", fontWeight: 300, fontSize: "1rem" }}
              >
                Every Drupati Vasthra saree travels the same road — a road
                measured in months, not minutes, and walked by hand at every
                stage.
              </p>
            </Reveal>
          </div>

          {/* Illustrated timeline */}
          <div className="relative">
            {/* Center vertical thread */}
            <div
              className="hidden md:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2"
              style={{
                width: "1px",
                background:
                  "linear-gradient(180deg, transparent 0%, #d4af37 8%, #d4af37 92%, transparent 100%)",
              }}
            />

            <StaggerGroup stagger={0.18}>
              {TIMELINE.map((item, i) => (
                <StaggerItem key={item.step}>
                  <div
                    className={`relative grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-16 items-center mb-14 sm:mb-20 last:mb-0 ${
                      i % 2 === 1 ? "md:[direction:rtl]" : ""
                    }`}
                  >
                    {/* Center node */}
                    <div className="hidden md:block absolute left-1/2 top-8 -translate-x-1/2 z-10">
                      <motion.div
                        initial={{ scale: 0, rotate: -45 }}
                        whileInView={{ scale: 1, rotate: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                        className="w-5 h-5 rounded-full bg-[#0f2e22] border-2 border-[#d4af37] flex items-center justify-center"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-[#f0e68c]" />
                      </motion.div>
                    </div>

                    {/* Mobile vertical thread node */}
                    <div className="md:hidden flex items-center gap-4 mb-4">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-[#0f2e22] border-2 border-[#d4af37] flex items-center justify-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#f0e68c]" />
                      </div>
                      <span
                        className="text-gold-gradient"
                        style={{
                          fontFamily: "var(--font-cormorant)",
                          fontSize: "clamp(2rem, 8vw, 3.2rem)",
                          fontWeight: 400,
                          lineHeight: 1,
                        }}
                      >
                        {item.step}
                      </span>
                      <span className="flex-1 h-px bg-gradient-to-r from-[#d4af37] to-transparent" />
                    </div>

                    {/* Text side */}
                    <div
                      className={`md:[direction:ltr] ${
                        i % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"
                      }`}
                    >
                      <div
                        className={`hidden md:flex items-center gap-4 mb-5 ${
                          i % 2 === 0 ? "md:justify-end" : ""
                        }`}
                      >
                        <span
                          className="text-gold-gradient"
                          style={{
                            fontFamily: "var(--font-cormorant)",
                            fontSize: "3.2rem",
                            fontWeight: 400,
                            lineHeight: 1,
                          }}
                        >
                          {item.step}
                        </span>
                        <span className="h-px w-12 bg-[#d4af37]" />
                      </div>
                      <h3
                        className="text-[#f5f0e6] text-[clamp(1.6rem,5vw,2rem)] leading-[1.1] mb-4 sm:mb-5"
                        style={{ fontFamily: "var(--font-cormorant)", fontWeight: 500 }}
                      >
                        {item.title}
                      </h3>
                      <p
                        className="text-[#c9bfa8] leading-[1.7] sm:leading-[1.85] text-[0.9rem] sm:text-[0.95rem]"
                        style={{ fontFamily: "var(--font-inter)", fontWeight: 300 }}
                      >
                        {item.body}
                      </p>
                    </div>

                    {/* Image side */}
                    <div className="md:[direction:ltr]">
                      <div className="relative">
                        {i === 0 && (
                          <LuxuryImage
                            src="/images/weaving-village.jpg"
                            alt="A traditional Indian handloom weaving village"
                            palette="olive"
                            pattern="weave"
                            ratio="landscape"
                            parallax
                            className="border border-[rgba(212,175,55,0.22)]"
                          />
                        )}
                        {i === 1 && (
                          <LuxuryImage
                            src="/images/saree-kanchipuram.jpg"
                            alt="Detail of Kanchipuram weaving on a master weaver's loom"
                            palette="emerald"
                            pattern="floral"
                            ratio="landscape"
                            parallax
                            className="border border-[rgba(212,175,55,0.22)]"
                          />
                        )}
                        {i === 2 && (
                          <LuxuryImage
                            src="/images/atelier-portrait.jpg"
                            alt="Amritha handpicking a textile from the loom"
                            palette="emerald"
                            pattern="dots"
                            ratio="landscape"
                            parallax
                            className="border border-[rgba(212,175,55,0.22)]"
                          />
                        )}
                        {i === 3 && (
                          <LuxuryImage
                            src="/images/custom-embroidery.jpg"
                            alt="Hand embroidery on emerald silk at the atelier"
                            palette="emerald"
                            pattern="floral"
                            ratio="landscape"
                            parallax
                            className="border border-[rgba(212,175,55,0.22)]"
                          />
                        )}
                        {i === 4 && (
                          <LuxuryImage
                            src="/images/dv-hero.jpg"
                            alt="The finished creation — a one-of-a-kind saree"
                            palette="emerald"
                            pattern="floral"
                            ratio="landscape"
                            parallax
                            className="border border-[rgba(212,175,55,0.22)]"
                          />
                        )}
                        {/* Step badge */}
                        <div className="absolute top-4 left-4 px-3 py-1 border border-[#d4af37] bg-[rgba(15,46,34,0.7)] backdrop-blur-sm">
                          <span
                            className="text-[#f0e68c] tracking-luxe-sm uppercase text-[0.55rem]"
                            style={{ fontFamily: "var(--font-inter)" }}
                          >
                            Step {item.step}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* ===================== TYPES OF SAREES ===================== */}
      <section className="relative py-20 sm:py-32 lg:py-48 silk-texture-soft border-y border-[rgba(212,175,55,0.18)]">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-16">
          <div className="text-center mb-20">
            <Reveal>
              <div className="flex items-center justify-center gap-4 mb-6">
                <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#d4af37]" />
                <span className="eyebrow">Types of Sarees</span>
                <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#d4af37]" />
              </div>
            </Reveal>
            <HeadlineReveal
              as="h2"
              text="Six weaves. Six lineages."
              className="text-[#f5f0e6] text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1.1] tracking-[-0.01em]"
            />
            <Reveal delay={0.3}>
              <p
                className="mt-8 mx-auto max-w-2xl text-[#c9bfa8] leading-relaxed"
                style={{ fontFamily: "var(--font-inter)", fontWeight: 300, fontSize: "1rem" }}
              >
                Each weave in the house carries the fingerprint of its
                region — its dyes, its motifs, its loom, its weavers. Amritha
                knows them all by hand.
              </p>
            </Reveal>
          </div>

          <StaggerGroup
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
            stagger={0.1}
          >
            {SAREE_TYPES.map((saree) => (
              <StaggerItem key={saree.name}>
                <div className="luxe-card group h-full border border-[rgba(212,175,55,0.22)] bg-[rgba(20,57,43,0.4)] overflow-hidden">
                  <div className="relative">
                    <LuxuryImage
                      src={saree.image}
                      alt={`${saree.name} — ${saree.region}`}
                      palette={saree.palette}
                      pattern={saree.pattern}
                      ratio="landscape"
                      parallax
                    />
                    {/* Region badge */}
                    <div className="absolute top-3 right-3 px-3 py-1 bg-[rgba(15,46,34,0.75)] backdrop-blur-sm">
                      <span
                        className="text-[#f0e68c] tracking-luxe-sm uppercase text-[0.55rem]"
                        style={{ fontFamily: "var(--font-inter)" }}
                      >
                        {saree.region}
                      </span>
                    </div>
                  </div>
                  <div className="p-7">
                    <h3
                      className="text-[#f5f0e6] text-[1.6rem] leading-[1.1] mb-3"
                      style={{ fontFamily: "var(--font-cormorant)", fontWeight: 500 }}
                    >
                      {saree.name}
                    </h3>
                    <p
                      className="text-[#c9bfa8] leading-[1.75] text-[0.9rem]"
                      style={{ fontFamily: "var(--font-inter)", fontWeight: 300 }}
                    >
                      {saree.body}
                    </p>
                    {/* Hover indicator */}
                    <div className="mt-5 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <CottonBloom className="w-3 h-3 text-[#d4af37]" />
                      <span
                        className="text-[#d4af37] tracking-luxe-sm uppercase text-[0.55rem]"
                        style={{ fontFamily: "var(--font-inter)" }}
                      >
                        Available for customization
                      </span>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ===================== CUSTOMIZATION GRID ===================== */}
      <section className="relative py-20 sm:py-32 lg:py-48">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-16">
          <div className="text-center mb-20">
            <Reveal>
              <div className="flex items-center justify-center gap-4 mb-6">
                <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#d4af37]" />
                <span className="eyebrow">Customization</span>
                <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#d4af37]" />
              </div>
            </Reveal>
            <HeadlineReveal
              as="h2"
              text="Every detail, drawn around you."
              className="text-[#f5f0e6] text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1.1] tracking-[-0.01em]"
            />
            <Reveal delay={0.3}>
              <p
                className="mt-8 mx-auto max-w-2xl text-[#c9bfa8] leading-relaxed"
                style={{ fontFamily: "var(--font-inter)", fontWeight: 300, fontSize: "1rem" }}
              >
                Once a textile is chosen, it enters a dialogue with its future
                owner. These are the eight hands that shape that conversation.
              </p>
            </Reveal>
          </div>

          <StaggerGroup
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            stagger={0.08}
          >
            {CUSTOMIZATIONS.map((c, i) => (
              <StaggerItem key={c.name}>
                <div className="luxe-card group h-full p-7 border border-[rgba(212,175,55,0.22)] bg-[rgba(20,57,43,0.4)] text-center">
                  <div className="flex items-center justify-center mb-6">
                    <CustomIcon name={c.icon} className="w-12 h-12 text-[#d4af37] group-hover:scale-110 transition-transform duration-700" />
                  </div>
                  <div
                    className="text-[0.55rem] tracking-luxe uppercase text-[#b8860b] mb-3"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3
                    className="text-[#f5f0e6] text-[1.3rem] leading-[1.15] mb-3"
                    style={{ fontFamily: "var(--font-cormorant)", fontWeight: 500 }}
                  >
                    {c.name}
                  </h3>
                  <p
                    className="text-[#c9bfa8] leading-[1.7] text-[0.85rem]"
                    style={{ fontFamily: "var(--font-inter)", fontWeight: 300 }}
                  >
                    {c.desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ===================== WHY CHOOSE US ===================== */}
      <section className="relative py-20 sm:py-32 lg:py-48 silk-texture-soft border-y border-[rgba(212,175,55,0.18)]">
        {/* Decorative monogram */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[#d4af37] opacity-[0.04] pointer-events-none">
          <DrupatiMonogram className="w-[640px] h-[640px]" />
        </div>

        <div className="mx-auto max-w-[1100px] px-6 sm:px-10 lg:px-16 relative">
          <div className="text-center mb-20">
            <Reveal>
              <div className="flex items-center justify-center gap-4 mb-6">
                <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#d4af37]" />
                <span className="eyebrow">Why Choose Us</span>
                <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#d4af37]" />
              </div>
            </Reveal>
            <HeadlineReveal
              as="h2"
              text="Seven promises. One saree."
              className="text-[#f5f0e6] text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1.1] tracking-[-0.01em]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4 sm:gap-y-6">
            {WHY_CHOOSE.map((promise, i) => (
              <Reveal key={promise} delay={i * 0.08}>
                <div className="flex items-center gap-4 sm:gap-5 py-4 min-h-[56px] border-b border-[rgba(212,175,55,0.15)]">
                  <div className="flex-shrink-0 w-9 h-9 rounded-full border border-[#d4af37] flex items-center justify-center bg-[rgba(212,175,55,0.08)]">
                    <svg
                      viewBox="0 0 16 16"
                      className="w-4 h-4 text-[#f0e68c]"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.4"
                    >
                      <path d="M3 8 L7 12 L13 4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <span
                    className="text-[#f5f0e6] text-[clamp(1.2rem,3.5vw,1.5rem)] leading-tight"
                    style={{ fontFamily: "var(--font-cormorant)", fontWeight: 500 }}
                  >
                    {promise}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== FINAL CTA ===================== */}
      <section className="relative py-20 sm:py-32 lg:py-48 overflow-hidden">
        {/* Decorative paisleys */}
        <div className="absolute left-[-30px] bottom-[10%] text-[#d4af37] opacity-[0.1] pointer-events-none">
          <PaisleyMotif className="w-40 h-56 -rotate-12" />
        </div>
        <div className="absolute right-[-30px] top-[15%] text-[#d4af37] opacity-[0.1] pointer-events-none">
          <PaisleyMotif className="w-40 h-56 rotate-12" />
        </div>

        <div className="mx-auto max-w-[1000px] px-6 sm:px-10 lg:px-16 text-center relative">
          <Reveal>
            <LotusOrnament className="w-20 h-15 mx-auto text-[#d4af37] mb-8" />
          </Reveal>

          <HeadlineReveal
            as="h2"
            text="Let's Create Your Story"
            className="text-[#f5f0e6] text-[clamp(2.6rem,6vw,5rem)] leading-[1.05] tracking-[-0.02em]"
          />

          <Reveal delay={0.3}>
            <p
              className="mt-10 mx-auto max-w-2xl text-[#e8dcc4] leading-relaxed"
              style={{ fontFamily: "var(--font-inter)", fontWeight: 300, fontSize: "1.05rem" }}
            >
              Every Drupati Vasthra creation begins with a conversation.
              Tell us about the occasion, the palette you love, the memories
              you want woven in — and Amritha will begin the slow work of
              finding, choosing, and shaping a textile that exists for you alone.
            </p>
          </Reveal>

          <Reveal delay={0.5}>
            <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-5">
              <a
                href={`mailto:${BRAND.email}?subject=${encodeURIComponent("A new creation — Drupati Vasthra")}`}
                data-cursor="button"
                className="btn-gold"
              >
                Begin a Conversation
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="button"
                className="btn-outline-gold"
              >
                Message on WhatsApp
              </a>
            </div>
          </Reveal>

          {/* Contact strip */}
          <Reveal delay={0.6}>
            <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-x-8 gap-y-3 text-[#c9bfa8]">
              <a
                href={`mailto:${BRAND.email}`}
                data-cursor="link"
                className="link-luxe text-sm"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                {BRAND.email}
              </a>
              <span className="hidden sm:inline text-[#d4af37]">·</span>
              <a
                href={phoneHref}
                data-cursor="link"
                className="link-luxe text-sm"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                {BRAND.phoneDisplay}
              </a>
              <span className="hidden sm:inline text-[#d4af37]">·</span>
              <a
                href={BRAND.instagram}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="link"
                className="link-luxe text-sm text-[#f0e68c]"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                {BRAND.instagramHandle}
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.7}>
            <div className="mt-16 max-w-md mx-auto">
              <GoldFloralDivider className="w-full h-[30px] text-[#d4af37]" />
            </div>
          </Reveal>

          <Reveal delay={0.85}>
            <p
              className="mt-8 text-[#c9bfa8] italic"
              style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.3rem", fontWeight: 400 }}
            >
              &ldquo;One of One. Woven Stories.&rdquo;
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

/* ============ Custom SVG icons for the customization grid ============ */
function CustomIcon({ name, className = "" }: { name: string; className?: string }) {
  const common = {
    fill: "none" as const,
    stroke: "currentColor",
    strokeWidth: 0.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  switch (name) {
    case "needle":
      return (
        <svg viewBox="0 0 32 32" className={className} {...common}>
          <path d="M8 24 L24 8" />
          <circle cx="25" cy="7" r="2" />
          <path d="M8 24 L6 28" />
          <path d="M14 18 C 16 16, 18 16, 20 18" opacity="0.6" />
        </svg>
      );
    case "brush":
      return (
        <svg viewBox="0 0 32 32" className={className} {...common}>
          <path d="M6 26 C 8 22, 10 22, 12 24" />
          <path d="M10 22 L22 10" />
          <path d="M20 8 L26 14 L24 16 L18 10 Z" />
          <circle cx="25" cy="9" r="0.8" fill="currentColor" />
        </svg>
      );
    case "hook":
      return (
        <svg viewBox="0 0 32 32" className={className} {...common}>
          <path d="M22 6 L22 18 C 22 22, 18 22, 14 22 C 10 22, 10 18, 14 18" />
          <circle cx="22" cy="6" r="1.4" fill="currentColor" />
          <path d="M14 18 L14 26" opacity="0.5" />
          <path d="M16 26 L18 26" opacity="0.5" />
        </svg>
      );
    case "tassel":
      return (
        <svg viewBox="0 0 32 32" className={className} {...common}>
          <ellipse cx="16" cy="6" rx="5" ry="2" fill="currentColor" opacity="0.4" />
          <line x1="11" y1="8" x2="11" y2="26" />
          <line x1="13" y1="8" x2="13" y2="28" />
          <line x1="15" y1="8" x2="15" y2="29" />
          <line x1="17" y1="8" x2="17" y2="29" />
          <line x1="19" y1="8" x2="19" y2="28" />
          <line x1="21" y1="8" x2="21" y2="26" />
        </svg>
      );
    case "border":
      return (
        <svg viewBox="0 0 32 32" className={className} {...common}>
          <rect x="6" y="6" width="20" height="20" />
          <path d="M6 11 L11 11 L11 6" />
          <path d="M21 6 L21 11 L26 11" />
          <path d="M26 21 L21 21 L21 26" />
          <path d="M11 26 L11 21 L6 21" />
          <circle cx="16" cy="16" r="2" fill="currentColor" opacity="0.6" />
        </svg>
      );
    case "blouse":
      return (
        <svg viewBox="0 0 32 32" className={className} {...common}>
          <path d="M11 6 L11 10 L7 14 L7 26 L25 26 L25 14 L21 10 L21 6" />
          <path d="M11 6 C 13 8, 19 8, 21 6" />
          <line x1="11" y1="10" x2="21" y2="10" opacity="0.5" />
          <circle cx="16" cy="16" r="1" fill="currentColor" opacity="0.6" />
        </svg>
      );
    case "finish":
      return (
        <svg viewBox="0 0 32 32" className={className} {...common}>
          <path d="M6 16 L26 16" />
          <path d="M6 18 L26 18" opacity="0.5" />
          <path d="M8 14 L8 20" opacity="0.5" />
          <path d="M12 14 L12 20" opacity="0.5" />
          <path d="M16 14 L16 20" opacity="0.5" />
          <path d="M20 14 L20 20" opacity="0.5" />
          <path d="M24 14 L24 20" opacity="0.5" />
          <circle cx="16" cy="9" r="2" fill="currentColor" opacity="0.6" />
        </svg>
      );
    case "style":
      return (
        <svg viewBox="0 0 32 32" className={className} {...common}>
          <circle cx="16" cy="11" r="4" />
          <path d="M16 15 L16 26" />
          <path d="M16 18 L11 22" opacity="0.6" />
          <path d="M16 18 L21 22" opacity="0.6" />
          <path d="M16 22 L13 27" opacity="0.6" />
          <path d="M16 22 L19 27" opacity="0.6" />
        </svg>
      );
    default:
      return null;
  }
}
