"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useNavigation } from "@/store/navigation";
import { Reveal } from "@/components/luxury/Reveal";
import LuxuryImage from "@/components/luxury/LuxuryImage";
import {
  GoldFloralDivider,
  CottonBloom,
  PaisleyMotif,
  WovenBorderStrip,
} from "@/components/luxury/Ornaments";

export default function CrochetView() {
  const { setView } = useNavigation();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <div className="relative min-h-[100svh] flex flex-col">
      {/* Woven top border */}
      <div className="text-[#d4af37]">
        <WovenBorderStrip className="w-full h-[22px] block" />
      </div>

      <section
        ref={heroRef}
        className="relative flex-1 flex items-center justify-center overflow-hidden py-16 sm:py-24 lg:py-32"
      >
        {/* Decorative paisleys floating */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 0.18, y: 0 }}
          transition={{ duration: 2, delay: 0.5 }}
          className="absolute left-[5%] top-[12%] text-[#d4af37] animate-float-silk hidden lg:block"
        >
          <PaisleyMotif className="w-20 h-32" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 0.18, y: 0 }}
          transition={{ duration: 2, delay: 0.7 }}
          className="absolute right-[5%] bottom-[12%] text-[#d4af37] animate-float-silk hidden lg:block"
          style={{ animationDelay: "1.5s" }}
        >
          <PaisleyMotif className="w-20 h-32 -scale-x-100" />
        </motion.div>

        <div className="relative z-10 mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-16 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            {/* Image */}
            <div className="lg:col-span-7 order-2 lg:order-1">
              <motion.div
                style={{ scale: imgScale, y: imgY }}
                className="relative"
              >
                <LuxuryImage
                  src="/images/crochet-hero.jpg"
                  alt="Handmade crochet textile — currently being woven into reality"
                  palette="ivory"
                  pattern="weave"
                  ratio="square"
                  parallax
                  className="border border-[rgba(212,175,55,0.22)]"
                />
                {/* Cotton bloom accent */}
                <div className="absolute -bottom-6 -left-6 text-[#d4af37] animate-float-silk">
                  <CottonBloom className="w-20 h-20" />
                </div>
              </motion.div>
            </div>

            {/* Text */}
            <div className="lg:col-span-5 order-1 lg:order-2 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 1 }}
                className="flex items-center gap-3 mb-8 lg:justify-start justify-center"
              >
                <CottonBloom className="w-4 h-4 text-[#d4af37]" />
                <span className="eyebrow">House No. 02 · The Houses of Amri&apos;s</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                className="text-[#f5f0e6] leading-[0.95] tracking-[-0.02em]"
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "clamp(2.8rem, 6vw, 5rem)",
                  fontWeight: 400,
                }}
              >
                House of
                <br />
                <span className="text-gold-shimmer italic">Crochet</span>
              </motion.h1>

              {/* Coming Soon ribbon */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 1 }}
                className="mt-8 inline-flex items-center gap-3 px-5 py-2.5 border border-[#d4af37] bg-[rgba(15,46,34,0.5)] backdrop-blur-sm"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#f0e68c] animate-pulse-gold" />
                <span
                  className="text-[#f0e68c] tracking-luxe uppercase text-[0.62rem]"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  Coming Soon
                </span>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className="mt-10 text-[#e8dcc4] leading-[1.9] italic max-w-md mx-auto lg:mx-0"
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "1.5rem",
                  fontWeight: 400,
                }}
              >
                &ldquo;Handcrafted crochet wear is currently being woven into
                reality.&rdquo;
              </motion.p>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.6, duration: 1 }}
                className="mt-10 max-w-xs mx-auto lg:mx-0"
              >
                <GoldFloralDivider className="w-full h-[30px] text-[#d4af37]" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.8, duration: 1 }}
                className="mt-10"
              >
                <button
                  onClick={() => setView("home")}
                  data-cursor="button"
                  className="btn-outline-gold"
                >
                  Return to Amri&apos;s
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Woven bottom border */}
      <div className="text-[#d4af37]">
        <WovenBorderStrip className="w-full h-[22px] block" />
      </div>
    </div>
  );
}
