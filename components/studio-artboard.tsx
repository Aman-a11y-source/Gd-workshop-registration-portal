"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Eye,
  EyeOff,
  Frame,
  Layers,
  MousePointer2,
  PenTool,
  Pipette,
  Sparkles,
  Type,
} from "lucide-react";
import { cn } from "@/lib/utils";

type ToolId = "select" | "frame" | "pen" | "eyedropper" | "type";
type LayerId = "type" | "pen" | "concentric" | "badge";

interface Swatch {
  id: string;
  name: string;
  hex: string;
  secondary: string;
  typeAccent: string;
  ink: string;
  accentSoft: string;
}

interface ToolItem {
  id: ToolId;
  label: string;
  status: string;
  shortcut: string;
  icon: typeof MousePointer2;
}

interface LayerItem {
  id: LayerId;
  name: string;
  shortName: string;
  kind: string;
}

const SWATCHES: Swatch[] = [
  {
    id: "acid",
    name: "Acid Green",
    hex: "#38E57C",
    secondary: "#FF3B9A",
    typeAccent: "#FF3B9A",
    ink: "#111115",
    accentSoft: "#DDFBE8",
  },
  {
    id: "magenta",
    name: "Hot Magenta",
    hex: "#FF3B9A",
    secondary: "#FFB820",
    typeAccent: "#3B1E6D",
    ink: "#111115",
    accentSoft: "#FFE0EF",
  },
  {
    id: "ochre",
    name: "Ochre Gold",
    hex: "#FFB820",
    secondary: "#3B1E6D",
    typeAccent: "#3B1E6D",
    ink: "#111115",
    accentSoft: "#FFF3D1",
  },
  {
    id: "cyan",
    name: "Process Cyan",
    hex: "#00C2D1",
    secondary: "#FF3B9A",
    typeAccent: "#FF3B9A",
    ink: "#111115",
    accentSoft: "#D8F7FA",
  },
  {
    id: "plum",
    name: "Studio Plum",
    hex: "#3B1E6D",
    secondary: "#38E57C",
    typeAccent: "#FF3B9A",
    ink: "#F7F3E8",
    accentSoft: "#EAE3F5",
  },
];

const TOOLS: ToolItem[] = [
  {
    id: "select",
    label: "Select",
    status: "SELECT · MOVE",
    shortcut: "V",
    icon: MousePointer2,
  },
  {
    id: "frame",
    label: "Frame",
    status: "FRAME · POSTER",
    shortcut: "F",
    icon: Frame,
  },
  {
    id: "pen",
    label: "Pen",
    status: "PEN · BEZIER",
    shortcut: "P",
    icon: PenTool,
  },
  {
    id: "eyedropper",
    label: "Eyedropper",
    status: "INK · SAMPLER",
    shortcut: "I",
    icon: Pipette,
  },
  {
    id: "type",
    label: "Type",
    status: "TYPE · DISPLAY",
    shortcut: "T",
    icon: Type,
  },
];

const LAYERS: LayerItem[] = [
  { id: "type", name: "Display Type", shortName: "Display Type", kind: "T" },
  { id: "pen", name: "Pen & Bezier", shortName: "Pen & Bezier", kind: "P" },
  {
    id: "concentric",
    name: "Grid & Arcs",
    shortName: "Grid & Arcs",
    kind: "G",
  },
  {
    id: "badge",
    name: "Halftone Stamp",
    shortName: "Halftone",
    kind: "H",
  },
];

const HALFTONE_DOTS: Array<{ cx: number; cy: number; r: number }> = [];
for (let row = 0; row < 4; row++) {
  for (let col = 0; col < 6; col++) {
    const r = Math.max(1.3, 3.3 - col * 0.34 + (row % 2 === 0 ? 0.15 : -0.1));
    HALFTONE_DOTS.push({
      cx: 26 + col * 9.5,
      cy: 234 + row * 9.5,
      r: Number(r.toFixed(2)),
    });
  }
}

const ZOOM_LEVELS = [100, 105, 92] as const;

const CHECKERBOARD_STYLE = {
  backgroundImage:
    "repeating-conic-gradient(#EBE6D8 0% 25%, #FFFFFF 0% 50%)",
  backgroundSize: "16px 16px",
} as const;

const FAST_EASE = [0.22, 1, 0.36, 1] as const;

export function StudioArtboard({ className }: { className?: string }) {
  const prefersReducedMotion = useReducedMotion();
  const [activeTool, setActiveTool] = useState<ToolId>("pen");
  const [activeSwatchId, setActiveSwatchId] = useState<string>("acid");
  const [zoomIndex, setZoomIndex] = useState<number>(0);
  const [visibleLayers, setVisibleLayers] = useState<Record<LayerId, boolean>>({
    concentric: true,
    type: true,
    pen: true,
    badge: true,
  });

  const activeSwatch =
    SWATCHES.find((s) => s.id === activeSwatchId) ?? SWATCHES[0];
  const currentTool = TOOLS.find((t) => t.id === activeTool) ?? TOOLS[0];
  const zoom = ZOOM_LEVELS[zoomIndex];

  const visibleCount = LAYERS.filter((layer) => visibleLayers[layer.id]).length;
  const allHidden = visibleCount === 0;

  const toggleLayer = (id: LayerId) => {
    setVisibleLayers((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetLayers = () => {
    setVisibleLayers({
      concentric: true,
      type: true,
      pen: true,
      badge: true,
    });
  };

  const cycleZoom = () => {
    setZoomIndex((prev) => (prev + 1) % ZOOM_LEVELS.length);
  };

  const drawTransition = prefersReducedMotion
    ? { duration: 0.01 }
    : { duration: 0.28, ease: FAST_EASE };

  const layerTransition = prefersReducedMotion
    ? { duration: 0.01 }
    : { duration: 0.22, ease: FAST_EASE };

  const springTransition = prefersReducedMotion
    ? { duration: 0.01 }
    : { type: "spring" as const, stiffness: 420, damping: 32 };

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: FAST_EASE }}
      className={cn(
        "@container w-full max-w-full overflow-hidden rounded-xl border-2 border-[#111115] bg-[#F7F3E8] text-[#111115] shadow-[6px_6px_0_#111115]",
        className
      )}
    >
      {/* Top Software Bar */}
      <div className="flex items-center justify-between gap-2 border-b-2 border-[#111115] bg-[#111115] px-3 py-2 text-[#F7F3E8]">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF3B9A]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FFB820]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#38E57C]" />
          </div>

          <div className="flex min-w-0 items-center gap-1.5 rounded-md border border-[#F7F3E8]/20 bg-[#1D1D24] px-2 py-0.5">
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-200"
              style={{ backgroundColor: activeSwatch.hex }}
              aria-hidden="true"
            />
            <span className="truncate font-mono text-[11px] font-medium tracking-tight text-[#F7F3E8]">
              mntc-poster-v3.fig
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={cycleZoom}
          aria-label={`Canvas zoom ${zoom} percent. Click to adjust zoom`}
          className="shrink-0 cursor-pointer rounded-md border border-[#F7F3E8]/25 bg-[#1D1D24] px-2 py-0.5 font-mono text-[11px] font-medium tabular-nums text-[#F7F3E8] transition-colors duration-150 hover:border-[#F7F3E8]/60 hover:bg-[#292933] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38E57C]"
        >
          {zoom}%
        </button>
      </div>

      {/* Main Canvas Body */}
      <div className="flex min-w-0 flex-row">
        {/* Left Tool Rail */}
        <div
          role="toolbar"
          aria-label="Design studio tools"
          aria-orientation="vertical"
          className="flex w-11 shrink-0 flex-col items-center gap-1.5 border-r-2 border-[#111115] bg-[#F7F3E8] px-1.5 py-2.5 @[480px]:w-12"
        >
          {TOOLS.map((tool) => {
            const Icon = tool.icon;
            const isActive = activeTool === tool.id;
            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => setActiveTool(tool.id)}
                aria-label={`${tool.label} tool (${tool.status})`}
                aria-pressed={isActive}
                title={`${tool.label} (${tool.shortcut})`}
                className={cn(
                  "relative flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border-2 transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#111115] @[480px]:h-9 @[480px]:w-9",
                  isActive
                    ? "border-[#111115] shadow-[2px_2px_0_#111115] -translate-y-px"
                    : "border-transparent bg-transparent text-[#111115]/75 hover:border-[#111115]/30 hover:bg-[#FFFFFF] hover:text-[#111115]"
                )}
                style={
                  isActive
                    ? {
                        backgroundColor: activeSwatch.hex,
                        color: activeSwatch.ink,
                      }
                    : undefined
                }
              >
                <Icon className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
              </button>
            );
          })}

          <div
            className="mt-auto hidden pt-2 @[480px]:flex"
            aria-hidden="true"
          >
            <div
              className="h-6 w-6 rounded-[4px] border-2 border-[#111115] shadow-[2px_2px_0_#111115] transition-colors duration-200"
              style={{ backgroundColor: activeSwatch.hex }}
            />
          </div>
        </div>

        {/* Center Checkerboard Workspace + Desktop Floating Layers */}
        <div
          className="studio-checkerboard relative flex min-w-0 flex-1 flex-col items-center justify-center gap-3 overflow-hidden p-4 @[520px]:flex-row @[520px]:items-center @[520px]:justify-between @[520px]:gap-3.5 @[520px]:p-5"
          style={CHECKERBOARD_STYLE}
        >
          {/* Poster Artboard Wrapper */}
          <div className="flex w-full min-w-0 flex-1 flex-col items-center justify-center">
            <div className="mb-1.5 flex w-full max-w-[330px] items-center justify-between gap-2 px-0.5">
              <span
                className={cn(
                  "truncate font-mono text-[10px] font-medium tracking-wide transition-colors duration-150",
                  activeTool === "frame"
                    ? "text-[#111115]"
                    : "text-[#111115]/65"
                )}
              >
                {activeTool === "frame"
                  ? "Frame · 1080×1000px"
                  : "Poster / A4 Artboard"}
              </span>
              <span className="inline-flex shrink-0 items-center gap-1 rounded bg-[#F7F3E8]/90 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#111115] border border-[#111115]/25">
                <span
                  className="h-1.5 w-1.5 rounded-full border border-[#111115]"
                  style={{ backgroundColor: activeSwatch.hex }}
                  aria-hidden="true"
                />
                {activeSwatch.name}
              </span>
            </div>

            <motion.div
              animate={{ scale: zoom / 100 }}
              transition={springTransition}
              className="relative w-full max-w-[330px] border-2 border-[#111115] bg-[#FFFFFF] shadow-[4px_4px_0_#111115]"
            >
              {/* Frame corner crop marks when Frame tool active */}
              <AnimatePresence>
                {activeTool === "frame" && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={layerTransition}
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-2 z-10"
                  >
                    <span
                      className="absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2"
                      style={{ borderColor: activeSwatch.hex }}
                    />
                    <span
                      className="absolute top-0 right-0 h-3 w-3 border-t-2 border-r-2"
                      style={{ borderColor: activeSwatch.hex }}
                    />
                    <span
                      className="absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2"
                      style={{ borderColor: activeSwatch.hex }}
                    />
                    <span
                      className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2"
                      style={{ borderColor: activeSwatch.hex }}
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Eyedropper sampler readout chip */}
              <AnimatePresence>
                {activeTool === "eyedropper" && (
                  <motion.div
                    initial={{ opacity: 0, y: -4, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4, scale: 0.96 }}
                    transition={layerTransition}
                    aria-hidden="true"
                    className="pointer-events-none absolute top-2 right-2 z-20 flex items-center gap-1.5 rounded-full border-2 border-[#111115] bg-[#F7F3E8] px-2 py-0.5 shadow-[2px_2px_0_#111115]"
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full border border-[#111115]"
                      style={{ backgroundColor: activeSwatch.hex }}
                    />
                    <span className="font-mono text-[9px] font-semibold tracking-tight text-[#111115]">
                      {activeSwatch.hex}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* SVG Mini Workshop Poster */}
              <svg
                viewBox="0 0 320 296"
                className="block h-auto w-full select-none"
                role="img"
                aria-label={`Interactive MNTC Graphic Design workshop poster preview using ${activeSwatch.name} ink with ${visibleCount} of 4 layers visible`}
              >
                <title>MNTC Graphic Design & UI/UX Poster Artboard</title>

                {/* Paper base */}
                <rect x="0" y="0" width="320" height="296" fill="#FFFFFF" />

                {/* Static editorial top rule */}
                <g aria-hidden="true">
                  <text
                    x="18"
                    y="23"
                    fill="#111115"
                    className="font-mono"
                    fontSize="8.5"
                    fontWeight="600"
                    letterSpacing="0.14em"
                  >
                    MNTC · 2026
                  </text>
                  <text
                    x="302"
                    y="23"
                    fill="#111115"
                    fillOpacity="0.65"
                    textAnchor="end"
                    className="font-mono"
                    fontSize="8.5"
                    fontWeight="500"
                    letterSpacing="0.1em"
                  >
                    GD / UI·UX
                  </text>
                  <line
                    x1="18"
                    y1="32"
                    x2="302"
                    y2="32"
                    stroke="#111115"
                    strokeWidth="1.25"
                  />
                </g>

                {/* Layer: Grid & Concentric Compass Arcs */}
                <AnimatePresence initial={false}>
                  {visibleLayers.concentric && (
                    <motion.g
                      key="layer-concentric"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={layerTransition}
                      aria-hidden="true"
                    >
                      {/* Fine coordinate crosshair grid */}
                      <g stroke="#111115" strokeOpacity="0.08" strokeWidth="0.75">
                        {[56, 96, 136, 176, 216, 256].map((y) => (
                          <line key={`h-${y}`} x1="18" y1={y} x2="302" y2={y} />
                        ))}
                        {[58, 98, 138, 178, 218, 258].map((x) => (
                          <line key={`v-${x}`} x1={x} y1="32" x2={x} y2="278" />
                        ))}
                      </g>

                      {/* Bauhaus quarter circles */}
                      <path
                        d="M 224 44 A 64 64 0 0 1 288 108 L 224 108 Z"
                        fill={activeSwatch.hex}
                        stroke="#111115"
                        strokeWidth="1.75"
                      />
                      <path
                        d="M 224 108 A 40 40 0 0 0 264 148 L 224 148 Z"
                        fill={activeSwatch.secondary}
                        stroke="#111115"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M 18 192 A 52 52 0 0 1 70 244 L 18 244 Z"
                        fill={activeSwatch.accentSoft}
                        stroke="#111115"
                        strokeWidth="1.25"
                      />

                      {/* Concentric compass rings (animated stroke draw) */}
                      <motion.circle
                        cx="224"
                        cy="108"
                        r="78"
                        fill="none"
                        stroke="#111115"
                        strokeWidth="1"
                        strokeDasharray="3 4"
                        initial={prefersReducedMotion ? false : { pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={drawTransition}
                      />
                      <motion.circle
                        cx="224"
                        cy="108"
                        r="52"
                        fill="none"
                        stroke="#111115"
                        strokeWidth="1.15"
                        initial={prefersReducedMotion ? false : { pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ ...drawTransition, delay: prefersReducedMotion ? 0 : 0.05 }}
                      />
                      <motion.circle
                        cx="224"
                        cy="108"
                        r="26"
                        fill="#FFFFFF"
                        stroke="#111115"
                        strokeWidth="1.25"
                        initial={prefersReducedMotion ? false : { scale: 0.7 }}
                        animate={{ scale: 1 }}
                        transition={drawTransition}
                      />

                      {/* Crosshair registration mark */}
                      <line
                        x1="214"
                        y1="108"
                        x2="234"
                        y2="108"
                        stroke="#111115"
                        strokeWidth="1.15"
                      />
                      <line
                        x1="224"
                        y1="98"
                        x2="224"
                        y2="118"
                        stroke="#111115"
                        strokeWidth="1.15"
                      />
                      <circle cx="224" cy="108" r="2.2" fill="#111115" />

                      {/* Eyedropper ring highlight when active */}
                      {activeTool === "eyedropper" && (
                        <circle
                          cx="256"
                          cy="76"
                          r="13"
                          fill="none"
                          stroke="#FFFFFF"
                          strokeWidth="3"
                        />
                      )}
                      {activeTool === "eyedropper" && (
                        <circle
                          cx="256"
                          cy="76"
                          r="13"
                          fill="none"
                          stroke="#111115"
                          strokeWidth="1.5"
                          strokeDasharray="3 2"
                        />
                      )}
                    </motion.g>
                  )}
                </AnimatePresence>

                {/* Layer: Halftone Dot Block + 300 DPI / RGB Stamp */}
                <AnimatePresence initial={false}>
                  {visibleLayers.badge && (
                    <motion.g
                      key="layer-badge"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={layerTransition}
                      aria-hidden="true"
                    >
                      {/* Halftone dot matrix card */}
                      <rect
                        x="18"
                        y="224"
                        width="72"
                        height="52"
                        rx="4"
                        fill={activeSwatch.secondary}
                        fillOpacity="0.16"
                        stroke="#111115"
                        strokeWidth="1.25"
                      />
                      {HALFTONE_DOTS.map((dot, idx) => (
                        <circle
                          key={`${dot.cx}-${dot.cy}`}
                          cx={dot.cx}
                          cy={dot.cy}
                          r={dot.r}
                          fill={
                            idx % 3 === 0
                              ? activeSwatch.secondary
                              : activeSwatch.hex
                          }
                          stroke="#111115"
                          strokeWidth="0.6"
                        />
                      ))}

                      {/* 300 DPI / RGB neo-brutalist stamp badge */}
                      <g transform="translate(216 242)">
                        <rect
                          x="2.5"
                          y="2.5"
                          width="84"
                          height="28"
                          rx="4"
                          fill="#111115"
                        />
                        <rect
                          x="0"
                          y="0"
                          width="84"
                          height="28"
                          rx="4"
                          fill="#F7F3E8"
                          stroke="#111115"
                          strokeWidth="1.5"
                        />
                        <line
                          x1="50"
                          y1="0"
                          x2="50"
                          y2="28"
                          stroke="#111115"
                          strokeWidth="1.25"
                        />
                        <text
                          x="25"
                          y="17.5"
                          textAnchor="middle"
                          fill="#111115"
                          className="font-mono"
                          fontSize="8.5"
                          fontWeight="700"
                          letterSpacing="0.04em"
                        >
                          300 DPI
                        </text>
                        <text
                          x="67"
                          y="17.5"
                          textAnchor="middle"
                          fill="#111115"
                          className="font-mono"
                          fontSize="8.5"
                          fontWeight="700"
                          letterSpacing="0.06em"
                        >
                          RGB
                        </text>
                      </g>
                    </motion.g>
                  )}
                </AnimatePresence>

                {/* Layer: Animated Vector Bezier Curve + Tangent Handles + Pen Nib */}
                <AnimatePresence initial={false}>
                  {visibleLayers.pen && (
                    <motion.g
                      key="layer-pen"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={layerTransition}
                      aria-hidden="true"
                    >
                      {/* Offset graphic ribbon stroke under the curve */}
                      <motion.path
                        d="M 28 214 C 76 168, 128 240, 178 194 C 222 154, 260 202, 294 176"
                        fill="none"
                        stroke={activeSwatch.hex}
                        strokeWidth={activeTool === "pen" ? "6" : "4.5"}
                        strokeLinecap="round"
                        initial={prefersReducedMotion ? false : { pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={drawTransition}
                      />

                      {/* Crisp primary ink Bezier curve */}
                      <motion.path
                        d="M 28 212 C 76 166, 128 238, 178 192 C 222 152, 260 200, 294 174"
                        fill="none"
                        stroke="#111115"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                        initial={prefersReducedMotion ? false : { pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={drawTransition}
                      />

                      {/* Tangent control lines */}
                      <g
                        stroke={activeTool === "pen" ? "#00C2D1" : "#111115"}
                        strokeWidth={activeTool === "pen" ? "1.35" : "1"}
                        strokeDasharray={activeTool === "pen" ? undefined : "2.5 2.5"}
                      >
                        <line x1="128" y1="226" x2="226" y2="158" />
                        <line x1="28" y1="212" x2="64" y2="178" />
                      </g>

                      {/* Tangent handle circles */}
                      <circle
                        cx="128"
                        cy="226"
                        r="3.6"
                        fill="#FFFFFF"
                        stroke="#111115"
                        strokeWidth="1.5"
                      />
                      <circle
                        cx="226"
                        cy="158"
                        r="3.6"
                        fill="#FFFFFF"
                        stroke="#111115"
                        strokeWidth="1.5"
                      />
                      <circle
                        cx="64"
                        cy="178"
                        r="3"
                        fill="#FFFFFF"
                        stroke="#111115"
                        strokeWidth="1.25"
                      />

                      {/* Square anchor nodes */}
                      <rect
                        x="24.5"
                        y="208.5"
                        width="7"
                        height="7"
                        fill="#FFFFFF"
                        stroke="#111115"
                        strokeWidth="1.6"
                      />
                      <rect
                        x="290.5"
                        y="170.5"
                        width="7"
                        height="7"
                        fill="#FFFFFF"
                        stroke="#111115"
                        strokeWidth="1.6"
                      />
                      <rect
                        x="174"
                        y="188"
                        width="8"
                        height="8"
                        fill={activeSwatch.hex}
                        stroke="#111115"
                        strokeWidth="1.75"
                      />

                      {/* Tilted Vector Pen Nib pointing straight at anchor node (178, 192) */}
                      <g transform="translate(178 192) rotate(-28)">
                        <motion.g
                          animate={
                            activeTool === "pen" && !prefersReducedMotion
                              ? { y: -2.5 }
                              : { y: 0 }
                          }
                          transition={springTransition}
                        >
                          <path
                            d="M 0 0 L -9.5 18 L -6 30 L 6 30 L 9.5 18 Z"
                            fill="#111115"
                            stroke="#F7F3E8"
                            strokeWidth="1.1"
                            strokeLinejoin="round"
                          />
                          <line
                            x1="0"
                            y1="2"
                            x2="0"
                            y2="14"
                            stroke="#F7F3E8"
                            strokeWidth="1.4"
                            strokeLinecap="round"
                          />
                          <circle cx="0" cy="16.5" r="2.4" fill="#F7F3E8" />
                          <rect
                            x="-7.5"
                            y="30"
                            width="15"
                            height="5.5"
                            rx="1.2"
                            fill={activeSwatch.hex}
                            stroke="#111115"
                            strokeWidth="1.4"
                          />
                        </motion.g>
                      </g>
                    </motion.g>
                  )}
                </AnimatePresence>

                {/* Layer: Display Typography + Selection Bounding Box */}
                <AnimatePresence initial={false}>
                  {visibleLayers.type && (
                    <motion.g
                      key="layer-type"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={layerTransition}
                      style={{ transformOrigin: "118px 118px" }}
                      aria-hidden="true"
                    >
                      {/* Typography cap/baseline guides when Type tool active */}
                      {activeTool === "type" && (
                        <g
                          stroke="#00C2D1"
                          strokeWidth="0.9"
                          strokeDasharray="3 2"
                          strokeOpacity="0.9"
                        >
                          <line x1="18" y1="68" x2="218" y2="68" />
                          <line x1="18" y1="120" x2="218" y2="120" />
                          <line x1="18" y1="154" x2="218" y2="154" />
                        </g>
                      )}

                      {/* Illustrator selection bounding box */}
                      <rect
                        x="26"
                        y="56"
                        width="174"
                        height="108"
                        fill="none"
                        stroke={
                          activeTool === "select" || activeTool === "type"
                            ? "#111115"
                            : "#00C2D1"
                        }
                        strokeWidth={
                          activeTool === "select" || activeTool === "type"
                            ? "1.75"
                            : "1.35"
                        }
                        strokeDasharray={activeTool === "select" ? undefined : "4 2.5"}
                      />

                      {/* Offset echo shadow for "GD" */}
                      <text
                        x="39"
                        y="122"
                        fill={activeSwatch.hex}
                        className="font-display"
                        fontSize="68"
                        fontWeight="800"
                        letterSpacing="-0.055em"
                      >
                        GD
                      </text>

                      {/* Primary ink "GD" */}
                      <text
                        x="35"
                        y="118"
                        fill="#111115"
                        className="font-display"
                        fontSize="68"
                        fontWeight="800"
                        letterSpacing="-0.055em"
                      >
                        GD
                      </text>

                      {/* Layered italic serif "Studio" with subtle halo */}
                      <text
                        x="42"
                        y="153"
                        fill="#FFFFFF"
                        stroke="#FFFFFF"
                        strokeWidth="5"
                        strokeLinejoin="round"
                        className="font-serif italic"
                        fontSize="43"
                        fontWeight="400"
                        letterSpacing="-0.015em"
                      >
                        Studio
                      </text>
                      <text
                        x="42"
                        y="153"
                        fill={activeSwatch.typeAccent}
                        className="font-serif italic"
                        fontSize="43"
                        fontWeight="400"
                        letterSpacing="-0.015em"
                      >
                        Studio
                      </text>

                      {/* 4 square corner resize handles */}
                      {[
                        [22.5, 52.5],
                        [196.5, 52.5],
                        [22.5, 160.5],
                        [196.5, 160.5],
                      ].map(([hx, hy]) => (
                        <rect
                          key={`${hx}-${hy}`}
                          x={hx}
                          y={hy}
                          width="7"
                          height="7"
                          fill={
                            activeTool === "select" ? activeSwatch.hex : "#FFFFFF"
                          }
                          stroke="#111115"
                          strokeWidth="1.5"
                        />
                      ))}

                      {/* Tiny mono badge: 28px / 0.95 */}
                      <g transform="translate(132 42)">
                        <rect
                          x="0"
                          y="0"
                          width="70"
                          height="16"
                          rx="3"
                          fill="#111115"
                        />
                        <text
                          x="35"
                          y="11"
                          textAnchor="middle"
                          fill="#F7F3E8"
                          className="font-mono"
                          fontSize="8"
                          fontWeight="600"
                          letterSpacing="0.02em"
                        >
                          28px / 0.95
                        </text>
                      </g>
                    </motion.g>
                  )}
                </AnimatePresence>

                {/* Subtle bottom registration rule */}
                <g aria-hidden="true">
                  <line
                    x1="18"
                    y1="280"
                    x2="302"
                    y2="280"
                    stroke="#111115"
                    strokeOpacity="0.18"
                    strokeWidth="1"
                  />
                </g>
              </svg>

              {/* Empty state if user hides all 4 layers */}
              <AnimatePresence>
                {allHidden && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={layerTransition}
                    className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 bg-[#FFFFFF]/90 p-4 text-center"
                  >
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#111115]">
                      All layers hidden
                    </p>
                    <button
                      type="button"
                      onClick={resetLayers}
                      className="cursor-pointer rounded-md border-2 border-[#111115] px-3 py-1 font-mono text-[11px] font-semibold shadow-[2px_2px_0_#111115] transition-transform duration-150 hover:-translate-y-px"
                      style={{
                        backgroundColor: activeSwatch.hex,
                        color: activeSwatch.ink,
                      }}
                    >
                      Show all layers
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Floating Layers Panel (Right column when card >= 520px) */}
          <aside
            aria-label="Poster layers"
            className="hidden w-[152px] shrink-0 flex-col rounded-lg border-2 border-[#111115] bg-[#F7F3E8] shadow-[3px_3px_0_#111115] @[520px]:flex"
          >
            <div className="flex items-center justify-between border-b-2 border-[#111115] bg-[#FFFFFF] px-2.5 py-2 rounded-t-[6px]">
              <span className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#111115]">
                <Layers className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
                Layers
              </span>
              <span className="font-mono text-[10px] tabular-nums text-[#111115]/60">
                {visibleCount}/4
              </span>
            </div>

            <div className="flex flex-col gap-1 p-1.5">
              {LAYERS.map((layer) => {
                const isVisible = visibleLayers[layer.id];
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => toggleLayer(layer.id)}
                    aria-pressed={isVisible}
                    aria-label={`${isVisible ? "Hide" : "Show"} ${layer.name} layer`}
                    className={cn(
                      "flex w-full cursor-pointer items-center justify-between gap-1.5 rounded-md border px-2 py-1.5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#111115]",
                      isVisible
                        ? "border-[#111115] bg-[#FFFFFF] text-[#111115] hover:bg-[#EBE6D8]/60"
                        : "border-transparent bg-transparent text-[#111115]/45 hover:border-[#111115]/25 hover:bg-[#FFFFFF]/60"
                    )}
                  >
                    <span className="flex min-w-0 items-center gap-1.5">
                      <span
                        className="flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px] border border-[#111115] font-mono text-[9px] font-bold transition-colors duration-200"
                        style={
                          isVisible
                            ? {
                                backgroundColor: activeSwatch.hex,
                                color: activeSwatch.ink,
                              }
                            : { backgroundColor: "#EBE6D8", color: "#111115" }
                        }
                        aria-hidden="true"
                      >
                        {layer.kind}
                      </span>
                      <span
                        className={cn(
                          "truncate text-[11px] font-medium",
                          !isVisible && "line-through"
                        )}
                      >
                        {layer.name}
                      </span>
                    </span>
                    {isVisible ? (
                      <Eye
                        className="h-3.5 w-3.5 shrink-0 text-[#111115]"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    ) : (
                      <EyeOff
                        className="h-3.5 w-3.5 shrink-0 text-[#111115]/45"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between border-t border-[#111115]/15 px-2.5 py-1.5">
              <span className="font-mono text-[9px] uppercase tracking-wider text-[#111115]/55">
                Blend
              </span>
              <span className="font-mono text-[9px] font-semibold text-[#111115]">
                Normal · 100%
              </span>
            </div>
          </aside>
        </div>
      </div>

      {/* Compact Mobile Layers Strip (shown when card < 520px) */}
      <div
        aria-label="Poster layers"
        className="border-t-2 border-[#111115] bg-[#FFFFFF] px-2.5 py-2 @[520px]:hidden"
      >
        <div className="mb-1.5 flex items-center justify-between px-0.5">
          <span className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#111115]">
            <Layers className="h-3 w-3" strokeWidth={2.2} aria-hidden="true" />
            Layers
          </span>
          <span className="font-mono text-[10px] tabular-nums text-[#111115]/60">
            {visibleCount}/4 visible
          </span>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {LAYERS.map((layer) => {
            const isVisible = visibleLayers[layer.id];
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => toggleLayer(layer.id)}
                aria-pressed={isVisible}
                aria-label={`${isVisible ? "Hide" : "Show"} ${layer.name} layer`}
                className={cn(
                  "flex min-w-0 cursor-pointer items-center justify-between gap-1.5 rounded-md border-[1.5px] px-2 py-1.5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#111115]",
                  isVisible
                    ? "border-[#111115] bg-[#F7F3E8] text-[#111115]"
                    : "border-[#111115]/25 bg-[#FFFFFF] text-[#111115]/45"
                )}
              >
                <span className="flex min-w-0 items-center gap-1.5">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-[2px] border border-[#111115] transition-colors duration-200"
                    style={{
                      backgroundColor: isVisible ? activeSwatch.hex : "#EBE6D8",
                    }}
                    aria-hidden="true"
                  />
                  <span
                    className={cn(
                      "truncate text-[11px] font-medium",
                      !isVisible && "line-through"
                    )}
                  >
                    {layer.shortName}
                  </span>
                </span>
                {isVisible ? (
                  <Eye
                    className="h-3.5 w-3.5 shrink-0 text-[#111115]"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                ) : (
                  <EyeOff
                    className="h-3.5 w-3.5 shrink-0 text-[#111115]/45"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Interactive Swatch & Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t-2 border-[#111115] bg-[#F7F3E8] px-3 py-2.5">
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Poster primary ink swatches"
        >
          <div className="flex items-center gap-1.5">
            {SWATCHES.map((swatch) => {
              const isSelected = swatch.id === activeSwatch.id;
              return (
                <button
                  key={swatch.id}
                  type="button"
                  onClick={() => setActiveSwatchId(swatch.id)}
                  aria-label={`Set ink swatch to ${swatch.name} (${swatch.hex})`}
                  aria-pressed={isSelected}
                  title={`${swatch.name} · ${swatch.hex}`}
                  className={cn(
                    "flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border-2 border-[#111115] transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111115]",
                    isSelected
                      ? "scale-105 ring-2 ring-[#111115] ring-offset-2 ring-offset-[#F7F3E8]"
                      : "hover:scale-105"
                  )}
                  style={{ backgroundColor: swatch.hex }}
                >
                  {isSelected && (
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: swatch.ink }}
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <span
            aria-live="polite"
            className="rounded border-[1.5px] border-[#111115] bg-[#FFFFFF] px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide tabular-nums text-[#111115]"
          >
            {activeSwatch.hex}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span
            aria-live="polite"
            className="inline-flex items-center gap-1 rounded border-[1.5px] border-[#111115] bg-[#111115] px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#F7F3E8]"
          >
            <Sparkles
              className="h-2.5 w-2.5 shrink-0"
              style={{
                color:
                  activeSwatch.id === "plum" ? "#38E57C" : activeSwatch.hex,
              }}
              aria-hidden="true"
            />
            {currentTool.status}
          </span>

          <span className="hidden font-mono text-[10px] font-medium uppercase tracking-wider text-[#111115]/65 @[580px]:inline">
            LIVE CANVAS · TRY LAYERS
          </span>
        </div>
      </div>
    </motion.div>
  );
}
