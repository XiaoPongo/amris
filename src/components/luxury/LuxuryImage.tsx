"use client";

import * as React from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

interface LuxuryImageProps {
  src?: string;
  alt: string;
  className?: string;
  /** Decorative gradient fallback palette */
  palette?: "emerald" | "burgundy" | "ivory" | "teal" | "olive" | "sage" | "beige";
  /** Optional pattern overlay */
  pattern?: "paisley" | "weave" | "dots" | "floral" | "none";
  ratio?: "square" | "portrait" | "landscape" | "wide";
  parallax?: boolean;
  /** When true, loads eagerly (use for hero / above-the-fold images) */
  priority?: boolean;
}

const PALETTES: Record<string, string> = {
  emerald:
    "radial-gradient(ellipse at 30% 20%, #1c4a37 0%, #0f2e22 55%, #0a2018 100%)",
  burgundy:
    "radial-gradient(ellipse at 30% 20%, #5c2230 0%, #2c1018 55%, #1a0a10 100%)",
  ivory:
    "radial-gradient(ellipse at 30% 20%, #f5f0e6 0%, #e8dcc4 55%, #c9bfa8 100%)",
  teal:
    "radial-gradient(ellipse at 30% 20%, #1c4a47 0%, #0f2e2c 55%, #0a201f 100%)",
  olive:
    "radial-gradient(ellipse at 30% 20%, #5c5530 0%, #2c2818 55%, #1a1810 100%)",
  sage:
    "radial-gradient(ellipse at 30% 20%, #6b7a5a 0%, #3a4435 55%, #232a20 100%)",
  beige:
    "radial-gradient(ellipse at 30% 20%, #d8c89a 0%, #a89878 55%, #6f6856 100%)",
};

const RATIOS: Record<string, string> = {
  square: "aspect-square",
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
  wide: "aspect-[16/9]",
};

function PatternOverlay({ pattern }: { pattern: string }) {
  if (pattern === "paisley") {
    return (
      <svg
        className="absolute inset-0 w-full h-full opacity-30 mix-blend-overlay"
        viewBox="0 0 200 200"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="paisley" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
            <path
              d="M30 8 C 18 16, 14 30, 22 42 C 28 50, 40 50, 44 42 C 48 34, 44 24, 36 24"
              stroke="#d4af37"
              strokeWidth="0.5"
              fill="none"
              opacity="0.6"
            />
            <circle cx="30" cy="30" r="0.8" fill="#d4af37" />
          </pattern>
        </defs>
        <rect width="200" height="200" fill="url(#paisley)" />
      </svg>
    );
  }
  if (pattern === "weave") {
    return (
      <div
        className="absolute inset-0 opacity-25 mix-blend-overlay"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent 0px, transparent 3px, rgba(212,175,55,0.18) 3px, rgba(212,175,55,0.18) 4px), repeating-linear-gradient(90deg, transparent 0px, transparent 3px, rgba(212,175,55,0.18) 3px, rgba(212,175,55,0.18) 4px)",
        }}
      />
    );
  }
  if (pattern === "dots") {
    return (
      <div
        className="absolute inset-0 opacity-30 mix-blend-overlay"
        style={{
          backgroundImage:
            "radial-gradient(rgba(212,175,55,0.5) 1px, transparent 1.5px)",
          backgroundSize: "16px 16px",
        }}
      />
    );
  }
  if (pattern === "floral") {
    return (
      <svg
        className="absolute inset-0 w-full h-full opacity-25 mix-blend-overlay"
        viewBox="0 0 200 200"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="floral" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
            <g transform="translate(40 40)" stroke="#d4af37" strokeWidth="0.5" fill="none">
              {[0, 60, 120, 180, 240, 300].map((deg) => (
                <ellipse
                  key={deg}
                  cx="0"
                  cy="-12"
                  rx="3"
                  ry="8"
                  transform={`rotate(${deg})`}
                />
              ))}
              <circle cx="0" cy="0" r="2" fill="#d4af37" />
            </g>
          </pattern>
        </defs>
        <rect width="200" height="200" fill="url(#floral)" />
      </svg>
    );
  }
  return null;
}

/**
 * Luxury image tile — uses a real photo when `src` is provided and the file
 * exists, otherwise falls back to an elegant gradient + pattern composition
 * that matches the brand language.
 */
export default function LuxuryImage({
  src,
  alt,
  className = "",
  palette = "emerald",
  pattern = "weave",
  ratio = "landscape",
  parallax = false,
  priority = false,
}: LuxuryImageProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const reduce = useReducedMotion();
  const [imgOk, setImgOk] = React.useState(false);
  const [imgError, setImgError] = React.useState(false);

  // Try to load the image; if it fails we keep the gradient fallback.
  React.useEffect(() => {
    if (!src) return;
    const img = new Image();
    img.src = src;
    img.onload = () => setImgOk(true);
    img.onerror = () => setImgError(true);
  }, [src]);

  // On reduced motion or touch devices, disable the parallax scale-up
  const useParallax = parallax && !reduce;

  return (
    <div
      ref={ref}
      data-cursor="image"
      className={`relative overflow-hidden ${RATIOS[ratio]} ${className}`}
      style={{ background: PALETTES[palette] }}
    >
      {/* Pattern overlay (always visible behind any image) */}
      <PatternOverlay pattern={pattern} />

      {/* Real image layer */}
      {src && imgOk && !imgError && (
        <motion.img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          initial={reduce ? false : { opacity: 0, scale: 1.08 }}
          animate={
            reduce
              ? { opacity: 1, scale: 1 }
              : inView
              ? { opacity: 1, scale: useParallax ? 1.12 : 1 }
              : { opacity: 0, scale: 1.08 }
          }
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 w-full h-full object-cover"
          style={{
            filter: "saturate(1.05) contrast(1.04)",
          }}
        />
      )}

      {/* Subtle gold sheen overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(135deg, rgba(212,175,55,0.06) 0%, transparent 30%, transparent 70%, rgba(212,175,55,0.04) 100%)",
        }}
      />

      {/* Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          boxShadow: "inset 0 0 60px rgba(0,0,0,0.5), inset 0 0 120px rgba(15,46,34,0.4)",
        }}
      />

      {/* Thin gold corner accents */}
      <CornerAccent className="absolute top-2 left-2 text-[#d4af37] opacity-60" />
      <CornerAccent className="absolute top-2 right-2 text-[#d4af37] opacity-60 rotate-90" />
      <CornerAccent className="absolute bottom-2 left-2 text-[#d4af37] opacity-60 -rotate-90" />
      <CornerAccent className="absolute bottom-2 right-2 text-[#d4af37] opacity-60 rotate-180" />
    </div>
  );
}

function CornerAccent({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={`w-5 h-5 ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M2 2 L2 10 M2 2 L10 2"
        stroke="currentColor"
        strokeWidth="0.6"
      />
      <circle cx="2" cy="2" r="1" fill="currentColor" />
    </svg>
  );
}
