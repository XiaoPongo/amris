"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Custom luxury cursor for Amri's.
 *
 * Design:
 *  - Small antique gold ring (outer)
 *  - Tiny gold center dot (inner)
 *  - Smooth easing with subtle inertia
 *
 * Interactions:
 *  - Buttons / [data-cursor="button"]  → ring expands softly
 *  - Links / [data-cursor="link"]      → delicate gold floral bloom
 *  - Images / [data-cursor="image"]    → soft glowing golden halo
 *
 * Hidden on touch devices (no hover capability).
 */

type CursorMode = "default" | "button" | "link" | "image";

export default function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const bloomRef = useRef<HTMLDivElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);

  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");

  // Position refs for rAF-based smoothing
  const mouse = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });
  const dot = useRef({ x: 0, y: 0 });
  const raf = useRef<number | null>(null);

  useEffect(() => {
    // Only enable on devices that have a fine pointer + hover.
    const mql = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!mql.matches) return;

    // Defer the state update out of the effect body to avoid cascading renders.
    const id = window.setTimeout(() => setEnabled(true), 0);

    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };

      const t = e.target as HTMLElement | null;
      if (!t) return;
      const interactive = t.closest(
        'a, button, [data-cursor="button"], [data-cursor="link"], [data-cursor="image"]'
      ) as HTMLElement | null;

      if (!interactive) {
        setMode("default");
        return;
      }
      const kind = interactive.getAttribute("data-cursor");
      if (kind === "image") setMode("image");
      else if (kind === "link") setMode("link");
      else if (kind === "button") setMode("button");
      else if (interactive.tagName === "A") setMode("link");
      else setMode("button");
    };

    const onLeave = () => {
      setMode("default");
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);

    const tick = () => {
      // Ring trails with inertia
      ring.current.x += (mouse.current.x - ring.current.x) * 0.18;
      ring.current.y += (mouse.current.y - ring.current.y) * 0.18;
      // Dot follows tightly
      dot.current.x += (mouse.current.x - dot.current.x) * 0.55;
      dot.current.y += (mouse.current.y - dot.current.y) * 0.55;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.current.x}px, ${ring.current.y}px, 0) translate(-50%, -50%)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dot.current.x}px, ${dot.current.y}px, 0) translate(-50%, -50%)`;
      }
      if (bloomRef.current) {
        bloomRef.current.style.transform = `translate3d(${ring.current.x}px, ${ring.current.y}px, 0) translate(-50%, -50%)`;
      }
      if (haloRef.current) {
        haloRef.current.style.transform = `translate3d(${ring.current.x}px, ${ring.current.y}px, 0) translate(-50%, -50%)`;
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.clearTimeout(id);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[9999]">
      {/* Default ring */}
      <div
        ref={ringRef}
        className="absolute top-0 left-0 transition-[width,height,opacity] duration-500 ease-out"
        style={{
          width: mode === "button" ? 64 : mode === "default" ? 36 : 0,
          height: mode === "button" ? 64 : mode === "default" ? 36 : 0,
          opacity: mode === "default" || mode === "button" ? 1 : 0,
          border: "1px solid rgba(212, 175, 55, 0.85)",
          borderRadius: "9999px",
          boxShadow:
            "0 0 12px rgba(212,175,55,0.25), inset 0 0 6px rgba(212,175,55,0.15)",
          mixBlendMode: "screen",
        }}
      />

      {/* Center dot — always visible */}
      <div
        ref={dotRef}
        className="absolute top-0 left-0"
        style={{
          width: 6,
          height: 6,
          borderRadius: "9999px",
          background: "radial-gradient(circle, #f0e68c 0%, #d4af37 70%, #b8860b 100%)",
          boxShadow: "0 0 6px rgba(240,230,140,0.7)",
          opacity: mode === "link" ? 0 : 1,
          transition: "opacity 0.3s ease",
        }}
      />

      {/* Floral bloom for links */}
      <div
        ref={bloomRef}
        className="absolute top-0 left-0 transition-[opacity,transform] duration-500 ease-out"
        style={{
          opacity: mode === "link" ? 1 : 0,
          transformOrigin: "center",
        }}
      >
        <svg
          width="56"
          height="56"
          viewBox="0 0 56 56"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g
            stroke="#d4af37"
            strokeWidth="0.8"
            fill="none"
            style={{
              transformOrigin: "28px 28px",
              transform: mode === "link" ? "scale(1)" : "scale(0.3)",
              transition: "transform 0.6s cubic-bezier(0.22,1,0.36,1)",
            }}
          >
            {/* 8 petals */}
            {Array.from({ length: 8 }).map((_, i) => (
              <ellipse
                key={i}
                cx="28"
                cy="8"
                rx="3"
                ry="9"
                transform={`rotate(${i * 45} 28 28)`}
                fill="rgba(212,175,55,0.12)"
              />
            ))}
            <circle cx="28" cy="28" r="3" fill="#d4af37" />
            <circle cx="28" cy="28" r="1.2" fill="#f0e68c" />
          </g>
        </svg>
      </div>

      {/* Glowing halo for images */}
      <div
        ref={haloRef}
        className="absolute top-0 left-0 transition-[opacity,width,height] duration-500 ease-out"
        style={{
          width: 110,
          height: 110,
          opacity: mode === "image" ? 0.55 : 0,
          background:
            "radial-gradient(circle, rgba(240,230,140,0.35) 0%, rgba(212,175,55,0.18) 40%, transparent 70%)",
          borderRadius: "9999px",
          filter: "blur(2px)",
          mixBlendMode: "screen",
        }}
      />
    </div>
  );
}
