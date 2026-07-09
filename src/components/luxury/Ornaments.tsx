"use client";

import * as React from "react";

/**
 * Decorative SVG library for Amri's luxury brand.
 * Motifs extracted from the official Amri's & Drupathi Vastra logos:
 * - Cotton flower blooms (signature brand element)
 * - Paisley / mango motifs
 * - Woven border strips with diamond weave
 * - Gold dot dividers with central floral ornament
 * - Lotus-inspired ornaments
 * - Tassel details
 */

type SvgProps = React.SVGProps<SVGSVGElement>;

export function CottonBloom({ className = "", ...props }: SvgProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {/* Cotton bloom — soft petals fanning out */}
      <g stroke="currentColor" strokeWidth="0.6" fill="none" opacity="0.9">
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <ellipse
            key={deg}
            cx="40"
            cy="22"
            rx="6"
            ry="14"
            transform={`rotate(${deg} 40 40)`}
            fill="rgba(245, 240, 230, 0.06)"
          />
        ))}
      </g>
      {/* Center burst */}
      <g stroke="currentColor" strokeWidth="0.5" opacity="0.95">
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
          <line
            key={deg}
            x1="40"
            y1="40"
            x2={40 + 6 * Math.cos((deg * Math.PI) / 180)}
            y2={40 + 6 * Math.sin((deg * Math.PI) / 180)}
          />
        ))}
      </g>
      <circle cx="40" cy="40" r="3" fill="currentColor" opacity="0.9" />
      <circle cx="40" cy="40" r="1.4" fill="#f0e68c" />
    </svg>
  );
}

export function PaisleyMotif({ className = "", ...props }: SvgProps) {
  return (
    <svg
      viewBox="0 0 64 96"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M32 4 C 12 18, 8 42, 22 60 C 30 70, 44 70, 50 58 C 56 46, 50 32, 38 32 C 30 32, 26 38, 28 44 C 30 50, 36 50, 38 46"
        stroke="currentColor"
        strokeWidth="0.9"
        fill="none"
        opacity="0.95"
      />
      <path
        d="M32 14 C 20 26, 18 42, 28 54"
        stroke="currentColor"
        strokeWidth="0.5"
        fill="none"
        opacity="0.6"
      />
      <circle cx="32" cy="44" r="1.5" fill="currentColor" opacity="0.9" />
      <path
        d="M40 70 L42 80 L40 90 L38 80 Z"
        fill="currentColor"
        opacity="0.7"
      />
    </svg>
  );
}

export function WovenBorderStrip({
  className = "",
  ...props
}: SvgProps) {
  // A horizontal decorative woven border — like a saree pallu edge.
  return (
    <svg
      viewBox="0 0 240 22"
      preserveAspectRatio="none"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {/* Top thread line */}
      <line
        x1="0"
        y1="2"
        x2="240"
        y2="2"
        stroke="currentColor"
        strokeWidth="0.6"
        opacity="0.9"
      />
      {/* Diamond weave pattern */}
      <g stroke="currentColor" strokeWidth="0.7" fill="none" opacity="0.95">
        {Array.from({ length: 12 }).map((_, i) => {
          const x = i * 20;
          return (
            <g key={i}>
              <path d={`M${x} 11 L${x + 10} 4 L${x + 20} 11 L${x + 10} 18 Z`} />
              <circle cx={x + 10} cy="11" r="0.9" fill="currentColor" />
            </g>
          );
        })}
      </g>
      {/* Bottom thread line */}
      <line
        x1="0"
        y1="20"
        x2="240"
        y2="20"
        stroke="currentColor"
        strokeWidth="0.6"
        opacity="0.9"
      />
    </svg>
  );
}

export function GoldFloralDivider({
  className = "",
  ...props
}: SvgProps) {
  // Thin gold rule with central floral ornament.
  return (
    <svg
      viewBox="0 0 320 30"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <line
        x1="0"
        y1="15"
        x2="120"
        y2="15"
        stroke="currentColor"
        strokeWidth="0.7"
        opacity="0.6"
      />
      <line
        x1="200"
        y1="15"
        x2="320"
        y2="15"
        stroke="currentColor"
        strokeWidth="0.7"
        opacity="0.6"
      />
      {/* Center ornament */}
      <g stroke="currentColor" strokeWidth="0.7" fill="none" opacity="0.95">
        <circle cx="160" cy="15" r="6" />
        <circle cx="160" cy="15" r="2" fill="currentColor" />
        {/* Four petals */}
        {[0, 90, 180, 270].map((deg) => (
          <ellipse
            key={deg}
            cx="160"
            cy="6"
            rx="2.2"
            ry="4.4"
            transform={`rotate(${deg} 160 15)`}
            fill="rgba(212,175,55,0.18)"
          />
        ))}
        {/* Small flanking dots */}
        <circle cx="132" cy="15" r="1.1" fill="currentColor" />
        <circle cx="188" cy="15" r="1.1" fill="currentColor" />
      </g>
    </svg>
  );
}

export function LotusOrnament({ className = "", ...props }: SvgProps) {
  return (
    <svg
      viewBox="0 0 80 60"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g stroke="currentColor" strokeWidth="0.8" fill="none" opacity="0.95">
        {/* Center petal */}
        <path d="M40 8 C 36 26, 36 42, 40 52 C 44 42, 44 26, 40 8 Z" />
        {/* Side petals */}
        <path d="M40 14 C 28 22, 22 36, 26 50 C 32 44, 38 32, 40 18" />
        <path d="M40 14 C 52 22, 58 36, 54 50 C 48 44, 42 32, 40 18" />
        <path d="M40 22 C 24 30, 16 42, 18 52 C 28 46, 36 36, 40 26" />
        <path d="M40 22 C 56 30, 64 42, 62 52 C 52 46, 44 36, 40 26" />
        {/* Base line */}
        <line x1="14" y1="54" x2="66" y2="54" />
        <circle cx="40" cy="20" r="1.4" fill="currentColor" />
      </g>
    </svg>
  );
}

export function CornerFlourish({ className = "", ...props }: SvgProps) {
  // L-shaped corner ornament for framing cards / sections.
  return (
    <svg
      viewBox="0 0 60 60"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g stroke="currentColor" strokeWidth="0.7" fill="none" opacity="0.95">
        <path d="M2 2 L2 28 M2 2 L28 2" />
        <path d="M2 16 C 12 16, 16 12, 16 2" />
        <circle cx="9" cy="9" r="2" fill="currentColor" />
        <path d="M16 16 C 22 22, 28 22, 32 18" />
        <circle cx="34" cy="16" r="1" fill="currentColor" />
        <path d="M16 16 C 22 10, 28 4, 34 4" />
      </g>
    </svg>
  );
}

export function TasselMotif({ className = "", ...props }: SvgProps) {
  return (
    <svg
      viewBox="0 0 32 64"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g stroke="currentColor" strokeWidth="0.7" fill="none" opacity="0.95">
        {/* Knot */}
        <ellipse cx="16" cy="10" rx="6" ry="3" fill="currentColor" opacity="0.4" />
        <line x1="10" y1="13" x2="22" y2="13" />
        {/* Threads */}
        {Array.from({ length: 9 }).map((_, i) => {
          const x = 8 + i * 2;
          return (
            <line
              key={i}
              x1={x}
              y1="13"
              x2={x + (i - 4) * 0.6}
              y2="60"
              opacity={0.4 + Math.abs(4 - i) * 0.1}
            />
          );
        })}
      </g>
    </svg>
  );
}

export function MandalaRing({ className = "", ...props }: SvgProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g stroke="currentColor" strokeWidth="0.5" fill="none" opacity="0.8">
        <circle cx="100" cy="100" r="90" />
        <circle cx="100" cy="100" r="74" opacity="0.6" />
        <circle cx="100" cy="100" r="58" opacity="0.4" />
        {/* 24 radial petals */}
        {Array.from({ length: 24 }).map((_, i) => {
          const deg = (i * 360) / 24;
          return (
            <g key={i} transform={`rotate(${deg} 100 100)`}>
              <ellipse cx="100" cy="20" rx="3" ry="10" opacity="0.5" />
              <line x1="100" y1="30" x2="100" y2="44" opacity="0.7" />
            </g>
          );
        })}
        {/* Inner flower */}
        {Array.from({ length: 8 }).map((_, i) => {
          const deg = (i * 360) / 8;
          return (
            <ellipse
              key={i}
              cx="100"
              cy="80"
              rx="4"
              ry="10"
              transform={`rotate(${deg} 100 100)`}
              opacity="0.9"
            />
          );
        })}
        <circle cx="100" cy="100" r="6" fill="currentColor" opacity="0.6" />
        <circle cx="100" cy="100" r="2.5" fill="#f0e68c" />
      </g>
    </svg>
  );
}

export function AmriMonogram({ className = "", ...props }: SvgProps) {
  // Stylized "A" monogram with cotton-bloom flourish, echoing the Amri's logo.
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g stroke="currentColor" strokeWidth="1.1" fill="none" opacity="0.95">
        {/* Outer ring */}
        <circle cx="60" cy="60" r="54" opacity="0.4" />
        <circle cx="60" cy="60" r="50" opacity="0.7" />
        {/* Stylized A */}
        <path d="M40 84 L60 28 L80 84" />
        <path d="M48 66 L72 66" />
        {/* Sweeping tail (decorative) */}
        <path
          d="M60 28 C 70 22, 80 30, 76 42 C 72 50, 64 50, 60 44"
          opacity="0.7"
        />
        {/* Cotton bloom flourish */}
        <g transform="translate(78 36)" opacity="0.9">
          <ellipse cx="0" cy="0" rx="3" ry="6" transform="rotate(-20)" fill="rgba(245,240,230,0.15)" />
          <ellipse cx="4" cy="-2" rx="3" ry="6" transform="rotate(30)" fill="rgba(245,240,230,0.15)" />
          <ellipse cx="-4" cy="2" rx="3" ry="6" transform="rotate(-70)" fill="rgba(245,240,230,0.15)" />
          <circle cx="0" cy="0" r="1.5" fill="currentColor" />
        </g>
        {/* Leaf on the crossbar */}
        <path d="M60 66 C 64 62, 68 62, 70 66 C 68 70, 64 70, 60 66 Z" fill="rgba(212,175,55,0.3)" />
      </g>
    </svg>
  );
}

export function DrupathiMonogram({ className = "", ...props }: SvgProps) {
  // Stylized "DV" monogram with draped fabric motif, echoing Drupathi Vastra logo.
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g stroke="currentColor" strokeWidth="1.1" fill="none" opacity="0.95">
        <circle cx="60" cy="60" r="54" opacity="0.4" />
        <circle cx="60" cy="60" r="50" opacity="0.7" />
        {/* D */}
        <path d="M44 30 L44 90 C 64 90, 76 78, 76 60 C 76 42, 64 30, 44 30 Z" />
        {/* V (overlapping) */}
        <path d="M50 30 L66 90 L82 30" opacity="0.85" />
        {/* Draped fabric with tassel */}
        <path
          d="M82 30 C 92 38, 94 52, 88 62 C 84 68, 78 68, 76 64"
          opacity="0.7"
        />
        <g opacity="0.7">
          <line x1="84" y1="60" x2="84" y2="78" />
          <line x1="86" y1="60" x2="88" y2="78" />
          <line x1="88" y1="60" x2="92" y2="78" />
          <circle cx="86" cy="80" r="1.2" fill="currentColor" />
          <circle cx="89" cy="80" r="1.2" fill="currentColor" />
        </g>
        {/* Cotton bloom */}
        <g transform="translate(36 64)" opacity="0.85">
          <ellipse cx="0" cy="0" rx="3" ry="6" fill="rgba(245,240,230,0.18)" />
          <ellipse cx="3" cy="3" rx="3" ry="6" transform="rotate(60)" fill="rgba(245,240,230,0.18)" />
          <circle cx="0" cy="0" r="1.4" fill="currentColor" />
        </g>
      </g>
    </svg>
  );
}

export function ThreadSpool({ className = "", ...props }: SvgProps) {
  return (
    <svg
      viewBox="0 0 60 80"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g stroke="currentColor" strokeWidth="0.8" fill="none" opacity="0.95">
        <ellipse cx="30" cy="8" rx="18" ry="4" />
        <ellipse cx="30" cy="72" rx="18" ry="4" />
        <line x1="12" y1="8" x2="12" y2="72" />
        <line x1="48" y1="8" x2="48" y2="72" />
        {/* Wound thread */}
        {Array.from({ length: 18 }).map((_, i) => (
          <ellipse
            key={i}
            cx="30"
            cy={12 + i * 3.4}
            rx="17"
            ry="1.4"
            opacity={0.3 + (i % 3) * 0.2}
          />
        ))}
      </g>
    </svg>
  );
}
