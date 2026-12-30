"use client";

import { useId, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Grid3X3, Layers, Sparkles } from "lucide-react";

const DISPLAY_FONT =
  "var(--font-display), 'Bricolage Grotesque', system-ui, sans-serif";
const SERIF_FONT =
  "var(--font-serif), 'Instrument Serif', Georgia, 'Times New Roman', serif";
const MONO_FONT =
  "var(--font-mono), 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace";

interface HalftoneDot {
  cx: number;
  cy: number;
  r: number;
}

const POSTER_HALFTONE_DOTS: readonly HalftoneDot[] = (() => {
  const dots: HalftoneDot[] = [];
  const centerX = 320;
  const centerY = 104;
  const radius = 72;
  const step = 10;

  for (let row = -7; row <= 7; row++) {
    for (let col = -7; col <= 7; col++) {
      const offsetX = row % 2 === 0 ? 0 : step / 2;
      const cx = centerX + col * step + offsetX;
      const cy = centerY + row * step;
      const dist = Math.hypot(cx - centerX, cy - centerY);
      if (dist <= radius - 2) {
        // Directional halftone density: heavier ink toward lower-left, crisp bright green upper-right
        const t = (cx - (centerX - radius)) / (radius * 2);
        const s = (cy - (centerY - radius)) / (radius * 2);
        const density = 0.25 + (1 - t) * 0.45 + s * 0.45;
        const r = Math.min(3.9, Math.max(0.95, density * 3.1));
        dots.push({
          cx: Number(cx.toFixed(1)),
          cy: Number(cy.toFixed(1)),
          r: Number(r.toFixed(2)),
        });
      }
    }
  }
  return dots;
})();

const GRID_COLUMNS = [
  { x: 20, width: 86, label: "C1" },
  { x: 118, width: 86, label: "C2" },
  { x: 216, width: 86, label: "C3" },
  { x: 314, width: 86, label: "C4" },
] as const;

const SPREAD_BASELINE_Y = [
  40, 48, 56, 64, 72, 80, 88, 96, 104, 112, 120, 128, 136, 144, 152, 160, 168,
  176, 184,
] as const;

function PosterSpecimen({ showGrid }: { showGrid: boolean }) {
  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const checkerId = `${rawId}-checker`;
  const circleClipId = `${rawId}-circle`;
  const peelClipId = `${rawId}-peel`;
  const dotGridId = `${rawId}-dots`;

  return (
    <svg
      viewBox="0 0 420 250"
      className="block h-auto w-full border border-[#111115]"
      role="img"
      aria-label="Swiss typographic event poster specimen for Aarohan 27 Night with green halftone circle, magenta diagonal band, transparency corner peel, and toggleable 4-column magenta layout grid."
    >
      <title>Aarohan &apos;27 Night — Poster Composition Specimen</title>
      <defs>
        <pattern
          id={checkerId}
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
        >
          <rect width="10" height="10" fill="#FFFFFF" />
          <rect width="5" height="5" fill="#D5D1C8" />
          <rect x="5" y="5" width="5" height="5" fill="#D5D1C8" />
        </pattern>

        <pattern
          id={dotGridId}
          width="16"
          height="16"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="8" cy="8" r="0.7" fill="#F7F3E8" fillOpacity="0.16" />
        </pattern>

        <clipPath id={circleClipId}>
          <circle cx="320" cy="104" r="72" />
        </clipPath>

        <clipPath id={peelClipId}>
          <polygon points="348,0 420,0 420,72" />
        </clipPath>
      </defs>

      {/* Deep Studio Ink Poster Canvas */}
      <rect width="420" height="250" fill="#111115" />
      <rect width="420" height="250" fill={`url(#${dotGridId})`} />

      {/* Subtle Outer Print Crop Crosshairs */}
      <g stroke="#F7F3E8" strokeOpacity="0.32" strokeWidth="1">
        <line x1="10" y1="14" x2="18" y2="14" />
        <line x1="14" y1="10" x2="14" y2="18" />
        <line x1="10" y1="236" x2="18" y2="236" />
        <line x1="14" y1="232" x2="14" y2="240" />
        <line x1="402" y1="236" x2="410" y2="236" />
        <line x1="406" y1="232" x2="406" y2="240" />
      </g>

      {/* Top Editorial Eyebrow Strip */}
      <text
        x="22"
        y="28"
        fill="#F7F3E8"
        fillOpacity="0.82"
        fontFamily={MONO_FONT}
        fontSize="7.5"
        fontWeight="600"
        letterSpacing="1.6"
      >
        MNTC · NIT DURGAPUR
      </text>
      <rect x="150" y="19" width="44" height="12" fill="#00C2D1" />
      <text
        x="172"
        y="27.5"
        fill="#111115"
        fontFamily={MONO_FONT}
        fontSize="7"
        fontWeight="700"
        textAnchor="middle"
        letterSpacing="0.8"
      >
        ED. 04
      </text>

      {/* Duotone Halftone Circle */}
      <g clipPath={`url(#${circleClipId})`}>
        <circle cx="320" cy="104" r="72" fill="#38E57C" />
        {POSTER_HALFTONE_DOTS.map((dot, idx) => (
          <circle
            key={idx}
            cx={dot.cx}
            cy={dot.cy}
            r={dot.r}
            fill="#111115"
          />
        ))}
      </g>
      <circle
        cx="320"
        cy="104"
        r="72"
        fill="none"
        stroke="#00C2D1"
        strokeWidth="0.9"
        strokeDasharray="3 3"
        strokeOpacity="0.55"
      />

      {/* Condensed Swiss Poster Headline */}
      <text
        x="21"
        y="86"
        fill="#F7F3E8"
        stroke="#111115"
        strokeWidth="4"
        paintOrder="stroke fill"
        fontFamily={DISPLAY_FONT}
        fontSize="37"
        fontWeight="800"
        letterSpacing="-1.2"
      >
        AAROHAN
      </text>

      {/* Year Stamp Badge */}
      <g transform="translate(220 55)">
        <rect
          width="50"
          height="29"
          fill="#FFB820"
          stroke="#111115"
          strokeWidth="2"
        />
        <text
          x="25"
          y="21.5"
          fill="#111115"
          fontFamily={DISPLAY_FONT}
          fontSize="20"
          fontWeight="800"
          textAnchor="middle"
          letterSpacing="-0.8"
        >
          &apos;27
        </text>
      </g>

      <text
        x="22"
        y="131"
        fill="#38E57C"
        stroke="#111115"
        strokeWidth="4"
        paintOrder="stroke fill"
        fontFamily={SERIF_FONT}
        fontSize="47"
        fontStyle="italic"
        fontWeight="400"
        letterSpacing="0.5"
      >
        NIGHT
      </text>

      {/* Sharp Secondary Geometry Balance */}
      <g transform="translate(154 106)">
        <rect x="0" y="0" width="6" height="18" fill="#FFB820" />
        <rect x="10" y="5" width="6" height="13" fill="#00C2D1" />
        <rect x="20" y="10" width="6" height="8" fill="#FF3B9A" />
      </g>

      {/* Hot Magenta Diagonal Cutout Band */}
      <polygon
        points="0,154 420,126 420,162 0,190"
        fill="#FF3B9A"
        stroke="#111115"
        strokeWidth="2"
      />
      {/* Cutout Notch */}
      <polygon points="354,130.4 374,129 364,148" fill="#111115" />

      <g transform="translate(22 175) rotate(-3.8)">
        <text
          x="0"
          y="0"
          fill="#111115"
          fontFamily={MONO_FONT}
          fontSize="8.8"
          fontWeight="700"
          letterSpacing="1.6"
        >
          SOUND · TYPE · LIGHT · MOTION  //  LIVE SET
        </text>
      </g>

      {/* Bottom Swiss Event Grid Strip */}
      <g>
        <line
          x1="20"
          y1="198"
          x2="400"
          y2="198"
          stroke="#F7F3E8"
          strokeOpacity="0.35"
          strokeWidth="1"
        />
        <line
          x1="118"
          y1="198"
          x2="118"
          y2="236"
          stroke="#F7F3E8"
          strokeOpacity="0.2"
          strokeWidth="1"
        />
        <line
          x1="216"
          y1="198"
          x2="216"
          y2="236"
          stroke="#F7F3E8"
          strokeOpacity="0.2"
          strokeWidth="1"
        />
        <line
          x1="314"
          y1="198"
          x2="314"
          y2="236"
          stroke="#F7F3E8"
          strokeOpacity="0.2"
          strokeWidth="1"
        />

        <text
          x="22"
          y="211"
          fill="#F7F3E8"
          fillOpacity="0.6"
          fontFamily={MONO_FONT}
          fontSize="6.5"
          letterSpacing="1"
        >
          DATE
        </text>
        <text
          x="22"
          y="227"
          fill="#F7F3E8"
          fontFamily={MONO_FONT}
          fontSize="9.5"
          fontWeight="700"
        >
          14 FEB 2027
        </text>

        <text
          x="126"
          y="211"
          fill="#F7F3E8"
          fillOpacity="0.6"
          fontFamily={MONO_FONT}
          fontSize="6.5"
          letterSpacing="1"
        >
          DOORS
        </text>
        <text
          x="126"
          y="227"
          fill="#F7F3E8"
          fontFamily={MONO_FONT}
          fontSize="9.5"
          fontWeight="700"
        >
          06:30 PM
        </text>

        <text
          x="224"
          y="211"
          fill="#F7F3E8"
          fillOpacity="0.6"
          fontFamily={MONO_FONT}
          fontSize="6.5"
          letterSpacing="1"
        >
          VENUE
        </text>
        <text
          x="224"
          y="227"
          fill="#F7F3E8"
          fontFamily={MONO_FONT}
          fontSize="9.5"
          fontWeight="700"
        >
          MAIN AUDI
        </text>

        {/* Mini Barcode + Free Entry */}
        <g transform="translate(324 205)">
          <rect x="0" y="0" width="2" height="14" fill="#38E57C" />
          <rect x="4" y="0" width="1" height="14" fill="#38E57C" />
          <rect x="7" y="0" width="3" height="14" fill="#38E57C" />
          <rect x="12" y="0" width="1" height="14" fill="#38E57C" />
          <rect x="15" y="0" width="2" height="14" fill="#38E57C" />
          <rect x="19" y="0" width="1" height="14" fill="#38E57C" />
          <rect x="22" y="0" width="3" height="14" fill="#38E57C" />
          <text
            x="31"
            y="6"
            fill="#38E57C"
            fontFamily={MONO_FONT}
            fontSize="6"
            fontWeight="700"
            letterSpacing="0.6"
          >
            PASS
          </text>
          <text
            x="31"
            y="14"
            fill="#F7F3E8"
            fontFamily={MONO_FONT}
            fontSize="7"
            fontWeight="700"
          >
            FREE
          </text>
        </g>
        <line
          x1="20"
          y1="236"
          x2="400"
          y2="236"
          stroke="#F7F3E8"
          strokeOpacity="0.35"
          strokeWidth="1"
        />
      </g>

      {/* Photoshop Transparency Checkerboard Corner Crop Peek */}
      <g clipPath={`url(#${peelClipId})`}>
        <rect x="348" y="0" width="72" height="72" fill={`url(#${checkerId})`} />
      </g>
      {/* Cyan Mask Crop Edge & Anchor Handles */}
      <line
        x1="348"
        y1="0"
        x2="420"
        y2="72"
        stroke="#00C2D1"
        strokeWidth="1.2"
        strokeDasharray="3 2"
      />
      <text
        x="413"
        y="16"
        fill="#111115"
        fontFamily={MONO_FONT}
        fontSize="5.8"
        fontWeight="700"
        textAnchor="end"
        letterSpacing="0.5"
      >
        ALPHA
      </text>
      <rect
        x="345.5"
        y="0"
        width="5"
        height="5"
        fill="#FFFFFF"
        stroke="#00C2D1"
        strokeWidth="1"
      />
      <rect
        x="415"
        y="69.5"
        width="5"
        height="5"
        fill="#FFFFFF"
        stroke="#00C2D1"
        strokeWidth="1"
      />

      {/* Interactive 4-Column Magenta Editorial Ruler & Guide Overlay */}
      <motion.g
        initial={false}
        animate={{ opacity: showGrid ? 1 : 0 }}
        transition={{ duration: 0.2 }}
        style={{ pointerEvents: "none" }}
      >
        {/* Top Ruler Bar */}
        <rect x="0" y="0" width="420" height="12" fill="#111115" fillOpacity="0.88" />
        <line x1="0" y1="12" x2="420" y2="12" stroke="#FF3B9A" strokeWidth="1" />
        {[0, 50, 100, 150, 200, 250, 300, 350, 400].map((tick) => (
          <g key={`rx-${tick}`}>
            <line
              x1={tick}
              y1="7"
              x2={tick}
              y2="12"
              stroke="#FF3B9A"
              strokeWidth="0.9"
            />
            {tick > 0 && tick < 420 && (
              <text
                x={tick + 2}
                y="8.5"
                fill="#FF3B9A"
                fontFamily={MONO_FONT}
                fontSize="5.5"
                fontWeight="700"
              >
                {tick}
              </text>
            )}
          </g>
        ))}

        {/* Left Ruler Bar */}
        <rect x="0" y="12" width="12" height="238" fill="#111115" fillOpacity="0.88" />
        <line x1="12" y1="12" x2="12" y2="250" stroke="#FF3B9A" strokeWidth="1" />
        {[50, 100, 150, 200].map((tick) => (
          <g key={`ry-${tick}`}>
            <line
              x1="7"
              y1={tick}
              x2="12"
              y2={tick}
              stroke="#FF3B9A"
              strokeWidth="0.9"
            />
            <text
              x="2.5"
              y={tick - 2}
              fill="#FF3B9A"
              fontFamily={MONO_FONT}
              fontSize="5"
              fontWeight="700"
            >
              {tick}
            </text>
          </g>
        ))}

        {/* 4 Editorial Columns */}
        {GRID_COLUMNS.map((col) => (
          <g key={col.label}>
            <rect
              x={col.x}
              y="12"
              width={col.width}
              height="238"
              fill="#FF3B9A"
              fillOpacity="0.14"
            />
            <line
              x1={col.x}
              y1="12"
              x2={col.x}
              y2="250"
              stroke="#FF3B9A"
              strokeWidth="1"
              strokeDasharray="3 2"
            />
            <line
              x1={col.x + col.width}
              y1="12"
              x2={col.x + col.width}
              y2="250"
              stroke="#FF3B9A"
              strokeWidth="1"
              strokeDasharray="3 2"
            />
            <rect x={col.x + 4} y="16" width="18" height="10" fill="#FF3B9A" />
            <text
              x={col.x + 13}
              y="23.5"
              fill="#111115"
              fontFamily={MONO_FONT}
              fontSize="6.5"
              fontWeight="700"
              textAnchor="middle"
            >
              {col.label}
            </text>
          </g>
        ))}

        {/* Horizontal Rule-of-Thirds & Baseline Guides */}
        {[83, 167, 198].map((gy) => (
          <line
            key={`gy-${gy}`}
            x1="12"
            y1={gy}
            x2="420"
            y2={gy}
            stroke="#FF3B9A"
            strokeWidth="0.9"
            strokeDasharray="4 3"
          />
        ))}
        <rect x="366" y="230" width="44" height="12" fill="#FF3B9A" />
        <text
          x="388"
          y="238.5"
          fill="#111115"
          fontFamily={MONO_FONT}
          fontSize="6.5"
          fontWeight="700"
          textAnchor="middle"
        >
          4 COL · 12
        </text>
      </motion.g>
    </svg>
  );
}

function LogoGridSpecimen() {
  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const minorGridId = `${rawId}-minor`;
  const majorGridId = `${rawId}-major`;

  return (
    <svg
      viewBox="0 0 320 250"
      className="block h-auto w-full border border-[#111115]"
      role="img"
      aria-label="Geometric vector logo construction grid on warm graph paper showing golden-ratio circles, 45-degree tangents, bezier handles, and a bold MNTC infinity-nib monogram."
    >
      <title>MNTC Infinity-Nib Monogram — Vector Construction Grid</title>
      <defs>
        <pattern
          id={minorGridId}
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 10 0 L 0 0 0 10"
            fill="none"
            stroke="#E7E0D0"
            strokeWidth="0.6"
          />
        </pattern>
        <pattern
          id={majorGridId}
          width="40"
          height="40"
          patternUnits="userSpaceOnUse"
        >
          <rect width="40" height="40" fill={`url(#${minorGridId})`} />
          <path
            d="M 40 0 L 0 0 0 40"
            fill="none"
            stroke="#D6CCB8"
            strokeWidth="0.9"
          />
        </pattern>
      </defs>

      {/* Graph Paper Background */}
      <rect width="320" height="250" fill="#FAF7F0" />
      <rect width="320" height="250" fill={`url(#${majorGridId})`} />

      {/* Top Construction Labels */}
      <text
        x="16"
        y="22"
        fill="#111115"
        fontFamily={MONO_FONT}
        fontSize="7"
        fontWeight="700"
        letterSpacing="1"
      >
        RATIO 1:1.618
      </text>
      <text
        x="304"
        y="22"
        fill="#007480"
        fontFamily={MONO_FONT}
        fontSize="7"
        fontWeight="700"
        textAnchor="end"
        letterSpacing="0.8"
      >
        OUTLINES · 4 PATHS
      </text>

      {/* Golden-Ratio Construction Circles */}
      <g fill="none" stroke="#00C2D1" strokeDasharray="3 3" strokeWidth="1">
        {/* Outer Golden Bounding Circle */}
        <circle cx="160" cy="122" r="88" strokeOpacity="0.65" />
        {/* Primary Loop Circles */}
        <circle cx="114" cy="126" r="46" />
        <circle cx="206" cy="126" r="46" />
        {/* Inner Golden Circles (46 / 1.618 ≈ 28.4) */}
        <circle cx="114" cy="126" r="28" strokeOpacity="0.8" />
        <circle cx="206" cy="126" r="28" strokeOpacity="0.8" />
        {/* Center Tangent Circle */}
        <circle cx="160" cy="126" r="18" strokeOpacity="0.7" />
        {/* Nib Apex Circle */}
        <circle cx="160" cy="70" r="22" strokeOpacity="0.65" />
      </g>

      {/* 45-Degree Diagonal Tangents & Axes */}
      <g stroke="#00C2D1" strokeWidth="0.9" strokeOpacity="0.7">
        <line x1="56" y1="22" x2="264" y2="230" strokeDasharray="2 3" />
        <line x1="264" y1="22" x2="56" y2="230" strokeDasharray="2 3" />
        <line x1="36" y1="126" x2="284" y2="126" strokeOpacity="0.55" />
        <line x1="160" y1="30" x2="160" y2="206" strokeOpacity="0.55" />
      </g>

      {/* Square Transform Bounding Box */}
      <rect
        x="68"
        y="48"
        width="184"
        height="136"
        fill="none"
        stroke="#00C2D1"
        strokeWidth="1"
      />
      {[
        [68, 48],
        [160, 48],
        [252, 48],
        [68, 184],
        [160, 184],
        [252, 184],
        [68, 116],
        [252, 116],
      ].map(([hx, hy], idx) => (
        <rect
          key={idx}
          x={hx - 2.5}
          y={hy - 2.5}
          width="5"
          height="5"
          fill="#FFFFFF"
          stroke="#00C2D1"
          strokeWidth="1.2"
        />
      ))}

      {/* MNTC Infinity-Nib Monogram */}
      <g>
        {/* Back Ribbon (Ochre Gold Loop) */}
        <path
          d="M 160 126 C 176 92, 232 92, 232 126 C 232 160, 176 160, 160 126"
          fill="none"
          stroke="#111115"
          strokeWidth="22"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 160 126 C 176 92, 232 92, 232 126 C 232 160, 176 160, 160 126"
          fill="none"
          stroke="#FFB820"
          strokeWidth="16"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Front Ribbon (Studio Ink Left Loop Crossing Through Center) */}
        <path
          d="M 160 126 C 144 92, 88 92, 88 126 C 88 160, 144 160, 160 126"
          fill="none"
          stroke="#FAF7F0"
          strokeWidth="26"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 160 126 C 144 92, 88 92, 88 126 C 88 160, 144 160, 160 126"
          fill="none"
          stroke="#111115"
          strokeWidth="19"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Crisp Drafting Nib Piercing Center Axis */}
        <polygon
          points="160,52 180,98 160,124 140,98"
          fill="#FF3B9A"
          stroke="#111115"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <line
          x1="160"
          y1="56"
          x2="160"
          y2="92"
          stroke="#111115"
          strokeWidth="2"
        />
        <circle
          cx="160"
          cy="94"
          r="3.8"
          fill="#FAF7F0"
          stroke="#111115"
          strokeWidth="1.8"
        />

        {/* Inner Loop Geometric Dot Nodes */}
        <circle cx="114" cy="126" r="4" fill="#FAF7F0" />
        <circle cx="206" cy="126" r="4" fill="#111115" />
      </g>

      {/* Active Bezier Tangent Handle at Apex */}
      <g>
        <line
          x1="126"
          y1="52"
          x2="194"
          y2="52"
          stroke="#FF3B9A"
          strokeWidth="1.2"
        />
        <circle
          cx="126"
          cy="52"
          r="3"
          fill="#FFFFFF"
          stroke="#FF3B9A"
          strokeWidth="1.2"
        />
        <circle
          cx="194"
          cy="52"
          r="3"
          fill="#FFFFFF"
          stroke="#FF3B9A"
          strokeWidth="1.2"
        />
        <rect
          x="157"
          y="49"
          width="6"
          height="6"
          fill="#FF3B9A"
          stroke="#111115"
          strokeWidth="1"
        />
      </g>

      {/* Bottom Radius Annotation + Swatch Strip */}
      <g>
        <text
          x="16"
          y="206"
          fill="#007480"
          fontFamily={MONO_FONT}
          fontSize="6.5"
          fontWeight="700"
        >
          R46 / R28 / 45°
        </text>
        <line
          x1="16"
          y1="214"
          x2="304"
          y2="214"
          stroke="#111115"
          strokeOpacity="0.2"
          strokeWidth="1"
        />
        <text
          x="16"
          y="233"
          fill="#111115"
          fontFamily={DISPLAY_FONT}
          fontSize="12.5"
          fontWeight="800"
          letterSpacing="1.6"
        >
          MNTC
        </text>
        <text
          x="70"
          y="232.5"
          fill="#111115"
          fillOpacity="0.65"
          fontFamily={MONO_FONT}
          fontSize="7"
          fontWeight="600"
          letterSpacing="0.8"
        >
          BRAND MARK
        </text>

        {/* Brand Ink Swatches */}
        <circle
          cx="256"
          cy="229"
          r="5"
          fill="#111115"
          stroke="#111115"
          strokeWidth="1"
        />
        <circle
          cx="271"
          cy="229"
          r="5"
          fill="#FFB820"
          stroke="#111115"
          strokeWidth="1"
        />
        <circle
          cx="286"
          cy="229"
          r="5"
          fill="#FF3B9A"
          stroke="#111115"
          strokeWidth="1"
        />
        <circle
          cx="301"
          cy="229"
          r="5"
          fill="#00C2D1"
          stroke="#111115"
          strokeWidth="1"
        />
      </g>
    </svg>
  );
}

function EditorialSpreadSpecimen() {
  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const spineId = `${rawId}-spine`;

  return (
    <svg
      viewBox="0 0 320 230"
      className="block h-auto w-full border border-[#111115]"
      role="img"
      aria-label="Two-page Anveshan magazine spread showing magenta margin and baseline grids, plum and acid green artwork block, serif drop cap M, pull quote Form follows clarity, and folio numbers 04 and 05."
    >
      <title>Anveshan Issue 11 — Two-Page Editorial Spread Specimen</title>
      <defs>
        <linearGradient id={spineId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#111115" stopOpacity="0" />
          <stop offset="46%" stopColor="#111115" stopOpacity="0.14" />
          <stop offset="50%" stopColor="#111115" stopOpacity="0.24" />
          <stop offset="54%" stopColor="#111115" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#111115" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Studio Press Desk Background */}
      <rect width="320" height="230" fill="#EBE4D4" />

      {/* Bleed Trim Frame */}
      <rect
        x="14"
        y="16"
        width="292"
        height="192"
        fill="none"
        stroke="#FF3B9A"
        strokeWidth="0.7"
        strokeDasharray="2 2"
        strokeOpacity="0.7"
      />
      {/* Corner Print Crop Marks */}
      <g stroke="#111115" strokeWidth="0.8" strokeOpacity="0.75">
        <line x1="8" y1="20" x2="14" y2="20" />
        <line x1="18" y1="10" x2="18" y2="16" />
        <line x1="306" y1="20" x2="312" y2="20" />
        <line x1="302" y1="10" x2="302" y2="16" />
        <line x1="8" y1="204" x2="14" y2="204" />
        <line x1="18" y1="208" x2="18" y2="214" />
        <line x1="306" y1="204" x2="312" y2="204" />
        <line x1="302" y1="208" x2="302" y2="214" />
      </g>

      {/* Hard Offset Print Shadow */}
      <rect x="22" y="24" width="284" height="184" fill="#111115" fillOpacity="0.18" />

      {/* Open Two-Page Spread Paper */}
      <rect
        x="18"
        y="20"
        width="284"
        height="184"
        fill="#FFFFFF"
        stroke="#111115"
        strokeWidth="1.2"
      />

      {/* Horizontal Light-Magenta Baseline Grid Rules */}
      <g stroke="#FF3B9A" strokeOpacity="0.2" strokeWidth="0.55">
        {SPREAD_BASELINE_Y.map((by) => (
          <g key={`bl-${by}`}>
            <line x1="28" y1={by} x2="150" y2={by} />
            <line x1="170" y1={by} x2="292" y2={by} />
          </g>
        ))}
      </g>

      {/* Magenta Column Margin Guides */}
      <g fill="none" stroke="#FF3B9A" strokeWidth="0.7" strokeOpacity="0.75">
        {/* Left page frame + column gutter */}
        <rect x="28" y="32" width="122" height="156" />
        <line x1="86" y1="32" x2="86" y2="188" strokeDasharray="2 2" />
        <line x1="92" y1="32" x2="92" y2="188" strokeDasharray="2 2" />
        {/* Right page frame + column gutter */}
        <rect x="170" y="32" width="122" height="156" />
        <line x1="228" y1="32" x2="228" y2="188" strokeDasharray="2 2" />
        <line x1="234" y1="32" x2="234" y2="188" strokeDasharray="2 2" />
      </g>

      {/* LEFT PAGE (04) */}
      <text
        x="28"
        y="28.5"
        fill="#111115"
        fillOpacity="0.68"
        fontFamily={MONO_FONT}
        fontSize="5.2"
        fontWeight="700"
        letterSpacing="0.8"
      >
        ANVESHAN · ISSUE 11
      </text>

      {/* Editorial Photo Block (#3B1E6D & #38E57C abstract composition) */}
      <g>
        <rect x="28" y="38" width="122" height="62" fill="#3B1E6D" />
        <path d="M 28 100 L 28 56 A 44 44 0 0 1 72 100 Z" fill="#38E57C" />
        <circle cx="116" cy="60" r="14" fill="#FFB820" />
        <rect x="92" y="76" width="44" height="14" fill="#FF3B9A" />
        <line
          x1="28"
          y1="38"
          x2="150"
          y2="100"
          stroke="#FFFFFF"
          strokeOpacity="0.22"
          strokeWidth="0.8"
        />
        <line
          x1="150"
          y1="38"
          x2="28"
          y2="100"
          stroke="#FFFFFF"
          strokeOpacity="0.22"
          strokeWidth="0.8"
        />
        <rect x="33" y="43" width="38" height="9" fill="#111115" fillOpacity="0.72" />
        <text
          x="36"
          y="49.5"
          fill="#F7F3E8"
          fontFamily={MONO_FONT}
          fontSize="4.6"
          fontWeight="600"
          letterSpacing="0.5"
        >
          FIG_04.TIF
        </text>
      </g>

      {/* Headline */}
      <text
        x="28"
        y="115"
        fill="#111115"
        fontFamily={DISPLAY_FONT}
        fontSize="10.5"
        fontWeight="800"
        letterSpacing="-0.3"
      >
        GRID &amp; RHYTHM
      </text>
      <rect x="28" y="119" width="24" height="2" fill="#FF3B9A" />

      {/* Bold Italic Serif Drop-Cap M */}
      <rect x="28" y="126" width="24" height="25" fill="#FFB820" fillOpacity="0.45" />
      <text
        x="30"
        y="148"
        fill="#3B1E6D"
        fontFamily={SERIF_FONT}
        fontSize="29"
        fontStyle="italic"
        fontWeight="700"
      >
        M
      </text>

      {/* Left Column Copy Bars Wrapping Drop-Cap */}
      <g fill="#111115">
        <rect x="55" y="128" width="31" height="2.4" fillOpacity="0.7" />
        <rect x="55" y="135" width="28" height="2.4" fillOpacity="0.7" />
        <rect x="55" y="142" width="31" height="2.4" fillOpacity="0.7" />
        <rect x="55" y="149" width="24" height="2.4" fillOpacity="0.7" />
        <rect x="28" y="157" width="58" height="2.4" fillOpacity="0.65" />
        <rect x="28" y="164" width="53" height="2.4" fillOpacity="0.65" />
        <rect x="28" y="171" width="58" height="2.4" fillOpacity="0.65" />
        <rect x="28" y="178" width="38" height="2.4" fillOpacity="0.65" />
      </g>

      {/* Second Column Copy Bars */}
      <g fill="#111115" fillOpacity="0.65">
        <rect x="92" y="128" width="58" height="2.4" />
        <rect x="92" y="135" width="51" height="2.4" />
        <rect x="92" y="142" width="58" height="2.4" />
        <rect x="92" y="149" width="46" height="2.4" />
        <rect x="92" y="157" width="58" height="2.4" />
        <rect x="92" y="164" width="54" height="2.4" />
        <rect x="92" y="171" width="42" height="2.4" />
      </g>

      {/* Left Folio */}
      <text
        x="28"
        y="197.5"
        fill="#111115"
        fontFamily={MONO_FONT}
        fontSize="7"
        fontWeight="700"
      >
        04
      </text>
      <text
        x="43"
        y="197.2"
        fill="#111115"
        fillOpacity="0.58"
        fontFamily={MONO_FONT}
        fontSize="4.8"
        letterSpacing="0.8"
      >
        MNTC PRESS
      </text>

      {/* RIGHT PAGE (05) */}
      <text
        x="292"
        y="28.5"
        fill="#111115"
        fillOpacity="0.68"
        fontFamily={MONO_FONT}
        fontSize="5.2"
        fontWeight="700"
        textAnchor="end"
        letterSpacing="0.8"
      >
        TYPOGRAPHY ESSAY
      </text>

      {/* Editorial Pull-Quote */}
      <rect x="170" y="46" width="3" height="68" fill="#FF3B9A" />
      <text
        x="180"
        y="62"
        fill="#FF3B9A"
        fontFamily={SERIF_FONT}
        fontSize="26"
        fontStyle="italic"
      >
        &ldquo;
      </text>
      <text
        x="182"
        y="78"
        fill="#111115"
        fontFamily={SERIF_FONT}
        fontSize="18.5"
        fontStyle="italic"
        fontWeight="400"
      >
        Form follows
      </text>
      <text
        x="182"
        y="97"
        fill="#111115"
        fontFamily={SERIF_FONT}
        fontSize="18.5"
        fontStyle="italic"
        fontWeight="400"
      >
        clarity.
      </text>
      <text
        x="182"
        y="113"
        fill="#3B1E6D"
        fontFamily={MONO_FONT}
        fontSize="5"
        fontWeight="700"
        letterSpacing="0.9"
      >
        — EDITORIAL NOTE · P. 05
      </text>

      {/* Right Page Mini Proportion Diagram */}
      <line
        x1="170"
        y1="128"
        x2="292"
        y2="128"
        stroke="#111115"
        strokeOpacity="0.22"
        strokeWidth="0.8"
      />
      <text
        x="170"
        y="138"
        fill="#111115"
        fontFamily={MONO_FONT}
        fontSize="4.8"
        fontWeight="700"
        letterSpacing="0.7"
      >
        PROPORTION SCALE
      </text>
      <rect x="170" y="143" width="58" height="7" fill="#3B1E6D" />
      <rect x="170" y="153" width="42" height="7" fill="#38E57C" />
      <rect x="170" y="163" width="28" height="7" fill="#FFB820" />
      <g fill="#111115" fillOpacity="0.6">
        <rect x="234" y="144" width="58" height="2.4" />
        <rect x="234" y="151" width="49" height="2.4" />
        <rect x="234" y="158" width="55" height="2.4" />
        <rect x="234" y="165" width="41" height="2.4" />
        <rect x="234" y="172" width="52" height="2.4" />
      </g>

      {/* Right Folio */}
      <text
        x="277"
        y="197.2"
        fill="#111115"
        fillOpacity="0.58"
        fontFamily={MONO_FONT}
        fontSize="4.8"
        textAnchor="end"
        letterSpacing="0.8"
      >
        ARCHIVE
      </text>
      <text
        x="292"
        y="197.5"
        fill="#111115"
        fontFamily={MONO_FONT}
        fontSize="7"
        fontWeight="700"
        textAnchor="end"
      >
        05
      </text>

      {/* Center Spine Fold Shadow */}
      <rect x="148" y="20" width="24" height="184" fill={`url(#${spineId})`} />
      <line
        x1="160"
        y1="20"
        x2="160"
        y2="204"
        stroke="#111115"
        strokeOpacity="0.28"
        strokeWidth="0.7"
      />

      {/* Bottom CMYK Registration Bar */}
      <g transform="translate(18 214)">
        <circle cx="5" cy="5" r="3.2" fill="#00C2D1" />
        <circle cx="14" cy="5" r="3.2" fill="#FF3B9A" />
        <circle cx="23" cy="5" r="3.2" fill="#FFB820" />
        <circle cx="32" cy="5" r="3.2" fill="#111115" />
        <text
          x="42"
          y="7.4"
          fill="#111115"
          fontFamily={MONO_FONT}
          fontSize="5.8"
          fontWeight="700"
          letterSpacing="0.8"
        >
          CMYK · 3MM BLEED · MASTER B
        </text>
      </g>
    </svg>
  );
}

function PrototypeSpecimen() {
  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const canvasDotsId = `${rawId}-canvasdots`;
  const arrowId = `${rawId}-arrow`;
  const noodleGradId = `${rawId}-noodle`;
  const glowFilterId = `${rawId}-glow`;
  const noodlePathId = `${rawId}-path`;
  const shouldReduceMotion = useReducedMotion();

  const noodleD = "M 154 185 C 216 185, 200 94, 254 94";

  return (
    <svg
      viewBox="0 0 420 230"
      className="block h-auto w-full border border-[#111115]"
      role="img"
      aria-label="Figma prototype canvas comparing 01_Wireframe with auto-layout spacing pills 16 and 12 connected by an animated cyan prototype flow noodle to 02_Prototype high-fidelity mobile app screen."
    >
      <title>01_Wireframe to 02_Prototype — App UI/UX Flow Specimen</title>
      <defs>
        <pattern
          id={canvasDotsId}
          width="16"
          height="16"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="8" cy="8" r="0.9" fill="#CFC7B6" />
        </pattern>

        <linearGradient id={noodleGradId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0D99FF" />
          <stop offset="100%" stopColor="#00C2D1" />
        </linearGradient>

        <marker
          id={arrowId}
          viewBox="0 0 10 10"
          refX="7"
          refY="5"
          markerWidth="6.5"
          markerHeight="6.5"
          orient="auto"
        >
          <path d="M 0 1 L 8 5 L 0 9 z" fill="#00C2D1" />
        </marker>

        <filter id={glowFilterId} x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <path id={noodlePathId} d={noodleD} />
      </defs>

      {/* Studio Canvas Surface */}
      <rect width="420" height="230" fill="#F3EFE4" />
      <rect width="420" height="230" fill={`url(#${canvasDotsId})`} />

      {/* Subtle Canvas Spec Footer */}
      <text
        x="14"
        y="222"
        fill="#111115"
        fillOpacity="0.58"
        fontFamily={MONO_FONT}
        fontSize="6"
        fontWeight="700"
        letterSpacing="0.8"
      >
        FLOW 01 · INTERACTIVE PROTOTYPE
      </text>
      <text
        x="406"
        y="222"
        fill="#111115"
        fillOpacity="0.58"
        fontFamily={MONO_FONT}
        fontSize="6"
        fontWeight="700"
        textAnchor="end"
        letterSpacing="0.8"
      >
        390 × 844 · AUTO-LAYOUT
      </text>

      {/* LEFT FRAME: 01_Wireframe */}
      <g>
        {/* Figma Blue Frame Title Tab */}
        <rect x="34" y="10" width="60" height="13" fill="#0D99FF" />
        <text
          x="64"
          y="18.8"
          fill="#FFFFFF"
          fontFamily={MONO_FONT}
          fontSize="6.4"
          fontWeight="700"
          textAnchor="middle"
        >
          01_Wireframe
        </text>

        {/* Offset Shadow + Phone Frame */}
        <rect x="38" y="27" width="120" height="184" rx="13" fill="#111115" fillOpacity="0.14" />
        <rect
          x="34"
          y="23"
          width="120"
          height="184"
          rx="13"
          fill="#FFFFFF"
          stroke="#0D99FF"
          strokeWidth="1.4"
        />

        {/* Status Bar Notch */}
        <rect x="78" y="29" width="32" height="5" rx="2.5" fill="#E3DFD5" />

        {/* Low-Fi Header Skeleton */}
        <rect x="44" y="42" width="44" height="8" rx="2" fill="#DDD9CF" />
        <circle cx="137" cy="46" r="6" fill="#DDD9CF" />

        {/* Hero Wireframe Box */}
        <rect
          x="44"
          y="58"
          width="100"
          height="50"
          rx="6"
          fill="#F2EFE8"
          stroke="#C4BEB0"
          strokeWidth="1"
        />
        <line
          x1="48"
          y1="62"
          x2="140"
          y2="104"
          stroke="#C4BEB0"
          strokeWidth="0.9"
        />
        <line
          x1="140"
          y1="62"
          x2="48"
          y2="104"
          stroke="#C4BEB0"
          strokeWidth="0.9"
        />

        {/* Auto-Layout Spacing Pill: 16 */}
        <g>
          <rect
            x="44"
            y="108"
            width="100"
            height="14"
            fill="#FF3B9A"
            fillOpacity="0.12"
          />
          <line
            x1="94"
            y1="108"
            x2="94"
            y2="122"
            stroke="#FF3B9A"
            strokeWidth="0.9"
            strokeDasharray="2 1.5"
          />
          <rect x="85" y="110" width="18" height="10" rx="2" fill="#FF3B9A" />
          <text
            x="94"
            y="117.3"
            fill="#111115"
            fontFamily={MONO_FONT}
            fontSize="6.4"
            fontWeight="700"
            textAnchor="middle"
          >
            16
          </text>
        </g>

        {/* Skeleton 2-Col Metric Tiles */}
        <rect x="44" y="122" width="47" height="24" rx="4" fill="#E8E4DA" />
        <rect x="97" y="122" width="47" height="24" rx="4" fill="#E8E4DA" />

        {/* Skeleton List Row */}
        <rect x="44" y="152" width="76" height="6" rx="2" fill="#DDD9CF" />
        <rect x="44" y="161" width="54" height="5" rx="2" fill="#ECE8DE" />

        {/* Auto-Layout Spacing Pill: 12 */}
        <g>
          <line
            x1="94"
            y1="166"
            x2="94"
            y2="176"
            stroke="#FF3B9A"
            strokeWidth="0.9"
          />
          <rect x="122" y="164.5" width="18" height="9.5" rx="2" fill="#FF3B9A" />
          <text
            x="131"
            y="171.6"
            fill="#111115"
            fontFamily={MONO_FONT}
            fontSize="6.2"
            fontWeight="700"
            textAnchor="middle"
          >
            12
          </text>
        </g>

        {/* Wireframe CTA Button */}
        <rect
          x="44"
          y="174"
          width="100"
          height="22"
          rx="5"
          fill="#D4D0C6"
          stroke="#9A9486"
          strokeWidth="1"
        />
        <rect x="74" y="182.5" width="40" height="5" rx="2" fill="#8C8678" />
      </g>

      {/* RIGHT FRAME: 02_Prototype (High-Fi Mobile UI) */}
      <g>
        {/* Figma Blue Selection Halo & Title Tab */}
        <rect
          x="257"
          y="20"
          width="126"
          height="190"
          rx="15"
          fill="none"
          stroke="#00C2D1"
          strokeWidth="1"
          strokeDasharray="3 2"
        />
        <rect x="260" y="10" width="64" height="13" fill="#0D99FF" />
        <text
          x="292"
          y="18.8"
          fill="#FFFFFF"
          fontFamily={MONO_FONT}
          fontSize="6.4"
          fontWeight="700"
          textAnchor="middle"
        >
          02_Prototype
        </text>

        {/* Offset Shadow + Polished Device Frame */}
        <rect x="264" y="27" width="120" height="184" rx="13" fill="#111115" />
        <rect
          x="260"
          y="23"
          width="120"
          height="184"
          rx="13"
          fill="#F7F3E8"
          stroke="#111115"
          strokeWidth="1.6"
        />

        {/* Status Bar Notch */}
        <rect x="304" y="29" width="32" height="5" rx="2.5" fill="#111115" />

        {/* Polished App Top Bar */}
        <rect x="270" y="40" width="30" height="11" rx="2" fill="#111115" />
        <text
          x="285"
          y="47.8"
          fill="#38E57C"
          fontFamily={MONO_FONT}
          fontSize="6"
          fontWeight="700"
          textAnchor="middle"
        >
          MNTC
        </text>
        <circle
          cx="363"
          cy="45.5"
          r="6"
          fill="#FFB820"
          stroke="#111115"
          strokeWidth="1.1"
        />
        <circle cx="367.5" cy="41.5" r="2.2" fill="#FF3B9A" />

        {/* Hero Event Pass Card */}
        <g>
          <rect
            x="270"
            y="58"
            width="100"
            height="58"
            rx="7"
            fill="#111115"
          />
          <circle cx="356" cy="70" r="18" fill="#FF3B9A" fillOpacity="0.22" />
          <rect x="278" y="65" width="36" height="10" rx="2" fill="#38E57C" />
          <text
            x="296"
            y="72"
            fill="#111115"
            fontFamily={MONO_FONT}
            fontSize="5.4"
            fontWeight="700"
            textAnchor="middle"
          >
            PASS · 04
          </text>
          <text
            x="278"
            y="92"
            fill="#FFFFFF"
            fontFamily={DISPLAY_FONT}
            fontSize="13.5"
            fontWeight="800"
            letterSpacing="-0.3"
          >
            UI Sprint
          </text>
          <text
            x="278"
            y="105"
            fill="#F7F3E8"
            fillOpacity="0.72"
            fontFamily={MONO_FONT}
            fontSize="5.6"
            fontWeight="600"
          >
            SAT · 14 FEB · HALL B
          </text>
        </g>

        {/* Mini Metric Pills */}
        <g>
          <rect
            x="270"
            y="123"
            width="47"
            height="27"
            rx="5"
            fill="#38E57C"
            stroke="#111115"
            strokeWidth="1.2"
          />
          <text
            x="277"
            y="136.5"
            fill="#111115"
            fontFamily={DISPLAY_FONT}
            fontSize="11.5"
            fontWeight="800"
          >
            04
          </text>
          <text
            x="277"
            y="145"
            fill="#111115"
            fontFamily={MONO_FONT}
            fontSize="5.4"
            fontWeight="700"
          >
            TOOLS
          </text>

          <rect
            x="323"
            y="123"
            width="47"
            height="27"
            rx="5"
            fill="#FFB820"
            stroke="#111115"
            strokeWidth="1.2"
          />
          <text
            x="330"
            y="136.5"
            fill="#111115"
            fontFamily={DISPLAY_FONT}
            fontSize="10.5"
            fontWeight="800"
          >
            LIVE
          </text>
          <text
            x="330"
            y="145"
            fill="#111115"
            fontFamily={MONO_FONT}
            fontSize="5.4"
            fontWeight="700"
          >
            LAB 02
          </text>
        </g>

        {/* Mini Status Strip */}
        <rect
          x="270"
          y="156"
          width="100"
          height="13"
          rx="3"
          fill="#FFFFFF"
          stroke="#111115"
          strokeWidth="1"
        />
        <circle cx="277.5" cy="162.5" r="2.8" fill="#38E57C" stroke="#111115" strokeWidth="0.8" />
        <text
          x="284"
          y="164.5"
          fill="#111115"
          fontFamily={MONO_FONT}
          fontSize="5.5"
          fontWeight="700"
        >
          TOKENS SYNCED · OK
        </text>

        {/* High-Fi Action Button */}
        <rect
          x="270"
          y="175"
          width="100"
          height="22"
          rx="5"
          fill="#FF3B9A"
          stroke="#111115"
          strokeWidth="1.4"
        />
        <text
          x="320"
          y="188.6"
          fill="#111115"
          fontFamily={MONO_FONT}
          fontSize="7"
          fontWeight="700"
          textAnchor="middle"
          letterSpacing="0.4"
        >
          OPEN PASS →
        </text>
      </g>

      {/* Figma Blue/Cyan Prototype Flow Noodle */}
      <g>
        {/* Subtle dashed base track */}
        <path
          d={noodleD}
          fill="none"
          stroke="#0D99FF"
          strokeOpacity="0.25"
          strokeWidth="5"
          strokeLinecap="round"
        />
        {/* Crisp main bezier flow curve */}
        <path
          d={noodleD}
          fill="none"
          stroke={`url(#${noodleGradId})`}
          strokeWidth="2.2"
          markerEnd={`url(#${arrowId})`}
        />

        {/* Origin Handle Node on Wireframe Button */}
        <circle
          cx="154"
          cy="185"
          r="4.2"
          fill="#FFFFFF"
          stroke="#0D99FF"
          strokeWidth="1.8"
        />

        {/* Interaction Trigger Pill */}
        <rect
          x="175"
          y="132"
          width="62"
          height="15"
          rx="7.5"
          fill="#FFFFFF"
          stroke="#0D99FF"
          strokeWidth="1.2"
        />
        <text
          x="206"
          y="141.8"
          fill="#111115"
          fontFamily={MONO_FONT}
          fontSize="5.8"
          fontWeight="700"
          textAnchor="middle"
        >
          Tap → Smart
        </text>

        {/* Animated Glowing Pulse Dot */}
        {!shouldReduceMotion ? (
          <g filter={`url(#${glowFilterId})`}>
            <circle r="4.8" fill="#00C2D1" fillOpacity="0.42">
              <animateMotion dur="2.4s" repeatCount="indefinite">
                <mpath href={`#${noodlePathId}`} />
              </animateMotion>
            </circle>
            <circle r="2.8" fill="#FFFFFF" stroke="#0D99FF" strokeWidth="1.2">
              <animateMotion dur="2.4s" repeatCount="indefinite">
                <mpath href={`#${noodlePathId}`} />
              </animateMotion>
            </circle>
          </g>
        ) : (
          <circle
            cx="206"
            cy="140"
            r="3.2"
            fill="#00C2D1"
            stroke="#111115"
            strokeWidth="0.9"
          />
        )}
      </g>
    </svg>
  );
}

const CARD_BASE =
  "flex min-w-0 flex-col border-2 border-[#111115] bg-[#FFFFFF] shadow-[5px_5px_0_#111115] transition-shadow duration-200 hover:shadow-[7px_7px_0_#111115]";

export function DesignExamples() {
  const [showPosterGrid, setShowPosterGrid] = useState(false);

  return (
    <section
      id="examples"
      aria-labelledby="examples-heading"
      className="w-full bg-[#F7F3E8] px-4 py-16 text-[#111115] sm:px-6 md:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        {/* Editorial Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex flex-col gap-5 border-b-2 border-[#111115] pb-6 md:mb-12 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 border-2 border-[#111115] bg-[#38E57C] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#111115] shadow-[3px_3px_0_#111115]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Output Archive · 04 Specimens</span>
            </div>
            <h2
              id="examples-heading"
              className="font-display text-3xl font-extrabold leading-[1.04] tracking-tight text-[#111115] sm:text-4xl md:text-5xl"
            >
              What you&apos;ll actually{" "}
              <span className="font-serif text-[1.08em] font-normal italic text-[#3B1E6D]">
                build &amp; ship
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#111115]/80 sm:text-[15px]">
            Four print- and screen-ready artifacts designed live across the
            workshop — from raw layer masks to interactive mobile flows.
          </p>
        </motion.div>

        {/* Asymmetric Neo-Swiss Bento Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* 1. Poster Design (Ps) — md:col-span-7 */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ x: -2, y: -2 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className={`${CARD_BASE} md:col-span-7`}
          >
            <header className="flex items-center justify-between gap-2 border-b-2 border-[#111115] bg-[#F7F3E8] px-4 py-3 sm:px-5">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center border-2 border-[#111115] bg-[#111115] font-mono text-xs font-bold text-[#00C2D1]">
                  Ps
                </span>
                <div className="min-w-0">
                  <h3 className="truncate font-display text-sm font-bold tracking-tight text-[#111115] sm:text-base">
                    Poster Design
                  </h3>
                </div>
                <span className="hidden items-center gap-1 font-mono text-[11px] font-medium text-[#111115]/65 sm:inline-flex">
                  <Layers className="h-3 w-3" aria-hidden="true" />
                  Photoshop
                </span>
              </div>

              <button
                type="button"
                onClick={() => setShowPosterGrid((prev) => !prev)}
                aria-pressed={showPosterGrid}
                aria-label="Toggle 4-column magenta layout grid overlay on poster"
                className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 border-2 border-[#111115] px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111115] active:translate-x-[1px] active:translate-y-[1px] ${
                  showPosterGrid
                    ? "bg-[#FF3B9A] text-[#111115] shadow-[2px_2px_0_#111115]"
                    : "bg-[#FFFFFF] text-[#111115] hover:bg-[#FFB820]"
                }`}
              >
                <Grid3X3 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Grid</span>
              </button>
            </header>

            <div className="flex flex-1 items-center justify-center bg-[#FFFFFF] p-3 sm:p-4">
              <PosterSpecimen showGrid={showPosterGrid} />
            </div>

            <footer className="flex flex-col gap-2 border-t-2 border-[#111115] bg-[#FFFFFF] px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
              <p className="text-xs leading-snug text-[#111115]/85 sm:text-[13px]">
                <strong className="font-semibold text-[#111115]">
                  Poster Composition
                </strong>{" "}
                · Layer masks, halftones &amp; duotone colour grading
              </p>
              <span className="inline-flex shrink-0 self-start items-center border border-[#111115] bg-[#F7F3E8] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#111115] whitespace-nowrap sm:self-center sm:text-[11px]">
                A3 · 300 DPI
              </span>
            </footer>
          </motion.article>

          {/* 2. Logo & Brand Grid (Ai) — md:col-span-5 */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ x: -2, y: -2 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.4,
              delay: 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`${CARD_BASE} md:col-span-5`}
          >
            <header className="flex items-center justify-between gap-2 border-b-2 border-[#111115] bg-[#F7F3E8] px-4 py-3 sm:px-5">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center border-2 border-[#111115] bg-[#FFB820] font-mono text-xs font-bold text-[#111115]">
                  Ai
                </span>
                <h3 className="truncate font-display text-sm font-bold tracking-tight text-[#111115] sm:text-base">
                  Logo &amp; Brand Grid
                </h3>
              </div>

              <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] font-bold text-[#111115]/70">
                <span>02</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </header>

            <div className="flex flex-1 items-center justify-center bg-[#FFFFFF] p-3 sm:p-4">
              <LogoGridSpecimen />
            </div>

            <footer className="flex flex-col gap-2 border-t-2 border-[#111115] bg-[#FFFFFF] px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
              <p className="text-xs leading-snug text-[#111115]/85 sm:text-[13px]">
                <strong className="font-semibold text-[#111115]">
                  Vector Identity
                </strong>{" "}
                · Bezier curves, golden-ratio grids &amp; clean paths
              </p>
              <span className="inline-flex shrink-0 self-start items-center border border-[#111115] bg-[#F7F3E8] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#111115] whitespace-nowrap sm:self-center sm:text-[11px]">
                SVG · ∞ SCALE
              </span>
            </footer>
          </motion.article>

          {/* 3. Editorial Spread (Id) — md:col-span-5 */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ x: -2, y: -2 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.4,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`${CARD_BASE} md:col-span-5`}
          >
            <header className="flex items-center justify-between gap-2 border-b-2 border-[#111115] bg-[#F7F3E8] px-4 py-3 sm:px-5">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center border-2 border-[#111115] bg-[#FF3B9A] font-mono text-xs font-bold text-[#111115]">
                  Id
                </span>
                <h3 className="truncate font-display text-sm font-bold tracking-tight text-[#111115] sm:text-base">
                  Editorial Spread
                </h3>
              </div>

              <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] font-bold text-[#111115]/70">
                <span>03</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </header>

            <div className="flex flex-1 items-center justify-center bg-[#FFFFFF] p-3 sm:p-4">
              <EditorialSpreadSpecimen />
            </div>

            <footer className="flex flex-col gap-2 border-t-2 border-[#111115] bg-[#FFFFFF] px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
              <p className="text-xs leading-snug text-[#111115]/85 sm:text-[13px]">
                <strong className="font-semibold text-[#111115]">
                  Magazine Spread
                </strong>{" "}
                · Master pages, baseline grids &amp; print bleed
              </p>
              <span className="inline-flex shrink-0 self-start items-center border border-[#111115] bg-[#F7F3E8] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#111115] whitespace-nowrap sm:self-center sm:text-[11px]">
                CMYK · 3MM BLEED
              </span>
            </footer>
          </motion.article>

          {/* 4. UI/UX App Prototype (Fig) — md:col-span-7 */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ x: -2, y: -2 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.4,
              delay: 0.14,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`${CARD_BASE} md:col-span-7`}
          >
            <header className="flex items-center justify-between gap-2 border-b-2 border-[#111115] bg-[#F7F3E8] px-4 py-3 sm:px-5">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center border-2 border-[#111115] bg-[#38E57C] font-mono text-xs font-bold text-[#111115]">
                  Fig
                </span>
                <h3 className="truncate font-display text-sm font-bold tracking-tight text-[#111115] sm:text-base">
                  UI/UX App Prototype
                </h3>
                <span className="hidden items-center font-mono text-[11px] font-medium text-[#111115]/65 sm:inline-flex">
                  Figma
                </span>
              </div>

              <span className="inline-flex shrink-0 items-center gap-1 border border-[#111115] bg-[#00C2D1] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#111115]">
                <span>04</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </span>
            </header>

            <div className="flex flex-1 items-center justify-center bg-[#FFFFFF] p-3 sm:p-4">
              <PrototypeSpecimen />
            </div>

            <footer className="flex flex-col gap-2 border-t-2 border-[#111115] bg-[#FFFFFF] px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
              <p className="text-xs leading-snug text-[#111115]/85 sm:text-[13px]">
                <strong className="font-semibold text-[#111115]">
                  App Interface
                </strong>{" "}
                · Auto-layout frames, tokens &amp; clickable flows
              </p>
              <span className="inline-flex shrink-0 self-start items-center border border-[#111115] bg-[#F7F3E8] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#111115] whitespace-nowrap sm:self-center sm:text-[11px]">
                390×844 · PROTOTYPE
              </span>
            </footer>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
