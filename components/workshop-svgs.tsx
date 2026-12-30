"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Hero graphic marrying Graphic Design's Pen Tool Bezier curve with Calculus.
 * Animates pathLength cleanly on mount using GPU/SVG stroke-dashoffset.
 */
export function HeroBezierCanvas({ className }: { className?: string }) {
  return (
    <div className={cn("relative mx-auto w-full max-w-xl select-none", className)}>
      <svg
        viewBox="0 0 600 130"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="bezierGlow" x1="36" y1="65" x2="564" y2="65" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="45%" stopColor="#00FFDF" />
            <stop offset="100%" stopColor="#A78BFA" />
          </linearGradient>
          <filter id="neonSoft" x="-20%" y="-40%" width="140%" height="180%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Subtle baseline axis ticks */}
        <line x1="30" y1="74" x2="570" y2="74" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 6" />
        {[90, 180, 270, 360, 450, 510].map((x) => (
          <line
            key={x}
            x1={x}
            y1="70"
            x2={x}
            y2="78"
            stroke="rgba(167,139,250,0.28)"
            strokeWidth="1"
          />
        ))}

        {/* Bezier tangent handle lines */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.45, ease: "easeOut" }}
        >
          <line x1="56" y1="92" x2="146" y2="28" stroke="rgba(167,139,250,0.45)" strokeWidth="1.25" strokeDasharray="3 3" />
          <line x1="454" y1="22" x2="544" y2="86" stroke="rgba(0,255,223,0.45)" strokeWidth="1.25" strokeDasharray="3 3" />
          <line x1="222" y1="108" x2="378" y2="22" stroke="rgba(0,255,223,0.3)" strokeWidth="1.2" strokeDasharray="3 3" />

          {/* Handle dots */}
          <circle cx="146" cy="28" r="4" fill="#08070d" stroke="#A78BFA" strokeWidth="1.6" />
          <circle cx="222" cy="108" r="4" fill="#08070d" stroke="#00FFDF" strokeWidth="1.6" />
          <circle cx="378" cy="22" r="4" fill="#08070d" stroke="#00FFDF" strokeWidth="1.6" />
          <circle cx="454" cy="22" r="4" fill="#08070d" stroke="#A78BFA" strokeWidth="1.6" />
        </motion.g>

        {/* Soft glow pass under the curve */}
        <motion.path
          d="M56 92 C146 28, 222 108, 300 66 C378 22, 454 22, 544 86"
          stroke="url(#bezierGlow)"
          strokeWidth="6"
          strokeOpacity="0.28"
          strokeLinecap="round"
          filter="url(#neonSoft)"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Crisp foreground bezier curve */}
        <motion.path
          d="M56 92 C146 28, 222 108, 300 66 C378 22, 454 22, 544 86"
          stroke="url(#bezierGlow)"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Anchor square nodes */}
        <motion.g
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.35, delay: 0.65, ease: "easeOut" }}
        >
          <rect x="50" y="86" width="12" height="12" rx="2" fill="#7C3AED" stroke="#F4F4F7" strokeWidth="1.5" />
          <rect x="294" y="60" width="12" height="12" rx="2" fill="#00FFDF" stroke="#08070d" strokeWidth="2" />
          <rect x="538" y="80" width="12" height="12" rx="2" fill="#A78BFA" stroke="#F4F4F7" strokeWidth="1.5" />
        </motion.g>

        {/* Minimal vector pen nib near midpoint */}
        <motion.g
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          transform="translate(300 54) rotate(-25)"
        >
          <path
            d="M0 0L-7 -18L0 -26L7 -18L0 0Z"
            fill="#0e0d19"
            stroke="#00FFDF"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="0" cy="-14" r="2" fill="#00FFDF" />
        </motion.g>
      </svg>
    </div>
  );
}

/**
 * Low-opacity math & tech glyphs honoring MNTC's "Beyond Infinity" motif.
 */
export function MathGlyphsLayer() {
  const glyphs = [
    { sym: "∑", pos: "top-14 left-[5%] text-3xl md:text-5xl text-[#00ffdf]/25", cls: "mntc-float-a" },
    { sym: "∫", pos: "top-24 right-[6%] text-4xl md:text-6xl text-[#a78bfa]/25", cls: "mntc-float-b" },
    { sym: "π", pos: "bottom-28 left-[8%] text-3xl md:text-5xl text-[#00ffdf]/20", cls: "mntc-float-c" },
    { sym: "∞", pos: "bottom-20 right-[7%] text-3xl md:text-5xl text-[#8b5cf6]/30", cls: "mntc-float-a" },
    { sym: "∂", pos: "top-[52%] left-[3%] hidden lg:block text-3xl text-[#a78bfa]/15", cls: "mntc-float-b" },
    { sym: "</>", pos: "top-[48%] right-[3%] hidden lg:block font-mono text-xl text-[#00ffdf]/18", cls: "mntc-float-c" },
  ];

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {glyphs.map((g, i) => (
        <div key={i} className={cn("absolute font-mono font-medium", g.pos)}>
          <div className={g.cls}>{g.sym}</div>
        </div>
      ))}
    </div>
  );
}

/**
 * Minimal drafting/artboard crop marks placed on feature cards and workshop pass.
 */
export function CornerCropMarks({ color = "rgba(0,255,223,0.4)" }: { color?: string }) {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-px -left-px h-3.5 w-3.5 border-t-2 border-l-2 rounded-tl-md"
        style={{ borderColor: color }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-px -right-px h-3.5 w-3.5 border-t-2 border-r-2 rounded-tr-md"
        style={{ borderColor: color }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-px -left-px h-3.5 w-3.5 border-b-2 border-l-2 rounded-bl-md"
        style={{ borderColor: color }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-px -right-px h-3.5 w-3.5 border-b-2 border-r-2 rounded-br-md"
        style={{ borderColor: color }}
      />
    </>
  );
}

/**
 * Crisp custom SVG tile representing each workshop design tool.
 */
export function ToolMonogramSvg({
  id,
  accent,
  surfaceTint,
  borderTint,
}: {
  id: "photoshop" | "illustrator" | "indesign" | "figma";
  accent: string;
  surfaceTint: string;
  borderTint: string;
}) {
  return (
    <div
      className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105"
      style={{
        background: surfaceTint,
        border: `1px solid ${borderTint}`,
      }}
    >
      {id === "photoshop" ? (
        <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none" aria-hidden="true">
          <rect x="4" y="5" width="28" height="26" rx="4" stroke={accent} strokeWidth="1.5" strokeOpacity="0.4" />
          <text x="18" y="23.5" textAnchor="middle" fill={accent} fontSize="15" fontWeight="700" fontFamily="var(--font-sans)">
            Ps
          </text>
        </svg>
      ) : id === "illustrator" ? (
        <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none" aria-hidden="true">
          <path d="M8 29L18 7L28 29" stroke={accent} strokeWidth="1.2" strokeOpacity="0.25" strokeLinecap="round" />
          <text x="18" y="23.5" textAnchor="middle" fill={accent} fontSize="15" fontWeight="700" fontFamily="var(--font-sans)">
            Ai
          </text>
        </svg>
      ) : id === "indesign" ? (
        <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none" aria-hidden="true">
          <line x1="7" y1="9" x2="29" y2="9" stroke={accent} strokeWidth="1.2" strokeOpacity="0.3" />
          <line x1="7" y1="27" x2="29" y2="27" stroke={accent} strokeWidth="1.2" strokeOpacity="0.3" />
          <text x="18" y="23.5" textAnchor="middle" fill={accent} fontSize="15" fontWeight="700" fontFamily="var(--font-sans)">
            Id
          </text>
        </svg>
      ) : (
        <svg viewBox="0 0 36 36" className="h-6 w-6" fill="none" aria-hidden="true">
          <path d="M13 6H18V14H13C10.79 14 9 12.21 9 10C9 7.79 10.79 6 13 6Z" fill="#F24E1E" />
          <path d="M18 6H23C25.21 6 27 7.79 27 10C27 12.21 25.21 14 23 14H18V6Z" fill="#FF7262" />
          <circle cx="23" cy="18" r="4" fill="#1ABCFE" />
          <path d="M13 14H18V22H13C10.79 22 9 20.21 9 18C9 15.79 10.79 14 13 14Z" fill="#A259FF" />
          <path d="M13 22H18V26C18 28.21 16.21 30 14 30C11.79 30 10 28.21 10 26C10 23.79 11.21 22 13 22Z" fill="#0ACF83" />
        </svg>
      )}
    </div>
  );
}
