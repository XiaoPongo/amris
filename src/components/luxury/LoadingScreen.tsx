"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigation } from "@/store/navigation";
import { AmriMonogram } from "./Ornaments";

/**
 * Loading screen — inspired by a golden thread slowly completing a circular weave
 * before revealing the homepage.
 */
export default function LoadingScreen() {
  const { hasLoaded, setLoaded } = useNavigation();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (hasLoaded) return;

    // Skip the loader on repeat visits within the same session (better UX, perf)
    try {
      if (typeof window !== "undefined" && sessionStorage.getItem("amris-loaded")) {
        setLoaded(true);
        return;
      }
    } catch {
      // sessionStorage may be unavailable (private browsing) — fall through
    }

    // Respect reduced-motion preference: shorter loader
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduce ? 600 : 2600; // 0.6s on reduced motion, 2.6s otherwise

    let raf = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(eased * 100);
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        // small breath, then reveal
        setTimeout(() => {
          setLoaded(true);
          try {
            sessionStorage.setItem("amris-loaded", "1");
          } catch {
            /* ignore */
          }
        }, reduce ? 0 : 350);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [hasLoaded, setLoaded]);

  return (
    <AnimatePresence>
      {!hasLoaded && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center silk-texture"
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Weaver's circular loom */}
          <div className="relative w-[260px] h-[260px] sm:w-[320px] sm:h-[320px]">
            {/* Faint background ring */}
            <svg
              viewBox="0 0 200 200"
              className="absolute inset-0 w-full h-full"
              fill="none"
            >
              <circle
                cx="100"
                cy="100"
                r="80"
                stroke="rgba(212,175,55,0.18)"
                strokeWidth="0.5"
              />
              <circle
                cx="100"
                cy="100"
                r="64"
                stroke="rgba(212,175,55,0.12)"
                strokeWidth="0.5"
              />
            </svg>

            {/* Radial warp threads — slowly drawn */}
            <svg
              viewBox="0 0 200 200"
              className="absolute inset-0 w-full h-full"
              fill="none"
            >
              {Array.from({ length: 24 }).map((_, i) => {
                const deg = (i * 360) / 24;
                const rad = (deg * Math.PI) / 180;
                const x1 = 100 + 20 * Math.cos(rad);
                const y1 = 100 + 20 * Math.sin(rad);
                const x2 = 100 + 80 * Math.cos(rad);
                const y2 = 100 + 80 * Math.sin(rad);
                const visible = (i / 24) * 100 <= progress;
                return (
                  <line
                    key={i}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="rgba(212,175,55,0.55)"
                    strokeWidth="0.5"
                    style={{
                      opacity: visible ? 0.7 : 0,
                      transition: "opacity 0.4s ease",
                    }}
                  />
                );
              })}

              {/* Concentric weft rings — progressively drawn */}
              {Array.from({ length: 8 }).map((_, i) => {
                const r = 22 + i * 7;
                const circumference = 2 * Math.PI * r;
                const visible = ((i + 1) / 8) * 100 <= progress;
                return (
                  <circle
                    key={i}
                    cx="100"
                    cy="100"
                    r={r}
                    fill="none"
                    stroke="rgba(240,230,140,0.85)"
                    strokeWidth="0.7"
                    strokeDasharray={circumference}
                    strokeDashoffset={
                      visible ? 0 : circumference
                    }
                    style={{
                      transition:
                        "stroke-dashoffset 0.6s cubic-bezier(0.22,1,0.36,1)",
                      opacity: visible ? 1 : 0,
                    }}
                  />
                );
              })}

              {/* The traveling golden thread tip — small glowing dot */}
              {(() => {
                const angle = (progress / 100) * Math.PI * 12; // ~6 revolutions
                const r = 22 + ((progress / 100) * 56); // spiral outward
                const cx = 100 + r * Math.cos(angle);
                const cy = 100 + r * Math.sin(angle);
                return (
                  <circle
                    cx={cx}
                    cy={cy}
                    r="2"
                    fill="#f0e68c"
                    style={{
                      filter: "drop-shadow(0 0 4px rgba(240,230,140,0.9))",
                    }}
                  />
                );
              })()}
            </svg>

            {/* Center monogram — fades in as the weave completes */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{
                opacity: progress > 60 ? 1 : 0,
                scale: progress > 60 ? 1 : 0.6,
              }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <AmriMonogram className="w-20 h-20 sm:w-24 sm:h-24 text-[#d4af37]" />
            </motion.div>
          </div>

          {/* Brand name */}
          <motion.div
            className="mt-12 text-center"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="text-gold-shimmer"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "2.2rem",
                fontWeight: 500,
                letterSpacing: "0.18em",
                lineHeight: 1,
              }}
            >
              Amri&apos;s
            </div>
            <div
              className="mt-3 text-[#c9bfa8]"
              style={{
                fontFamily: "var(--font-inter)",
                fontSize: "0.65rem",
                letterSpacing: "0.4em",
                textTransform: "uppercase",
              }}
            >
              Weaving your story
            </div>
          </motion.div>

          {/* Progress bar */}
          <div className="mt-8 w-44 h-px bg-[rgba(212,175,55,0.18)] overflow-hidden">
            <div
              className="h-full"
              style={{
                width: `${progress}%`,
                background:
                  "linear-gradient(90deg, #b8860b, #d4af37, #f0e68c)",
                transition: "width 0.2s linear",
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
