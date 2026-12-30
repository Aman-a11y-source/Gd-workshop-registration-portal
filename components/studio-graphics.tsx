import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/* StudioWordmarkLogo                                                         */
/* Geometric MNTC stamp mark with CMYK registration dots and optional caption */
/* -------------------------------------------------------------------------- */

export interface StudioWordmarkLogoProps {
  dark?: boolean;
  compact?: boolean;
  className?: string;
}

export function StudioWordmarkLogo({
  dark = false,
  compact = false,
  className,
}: StudioWordmarkLogoProps) {
  const ink = dark ? "#F7F3E8" : "#111115";
  const paper = dark ? "#111115" : "#FFFFFF";

  return (
    <div
      className={cn(
        "inline-flex flex-col items-start gap-1 select-none",
        className
      )}
    >
      <div
        className="inline-flex h-8 items-center border-2"
        style={{
          backgroundColor: paper,
          borderColor: ink,
          color: ink,
        }}
      >
        <div className="flex h-full items-center px-2">
          <svg
            viewBox="0 0 86 20"
            className="block h-3.5 w-auto"
            fill="currentColor"
            role="img"
            aria-label="MNTC"
          >
            {/* M */}
            <path d="M0 1H4.5L9.5 10.5L14.5 1H19V19H15V8.5L10.8 16.5H8.2L4 8.5V19H0V1Z" />
            {/* N */}
            <path d="M24 1H28.5L37 13.5V1H41V19H36.5L28 6.5V19H24V1Z" />
            {/* T */}
            <path d="M46 1H63V5H56.7V19H52.3V5H46V1Z" />
            {/* C */}
            <path d="M77 1C81.8 1 84.8 3.6 85.4 7.5H81.1C80.6 5.6 79.1 4.6 76.9 4.6C73.9 4.6 72.1 6.7 72.1 10C72.1 13.3 73.9 15.4 76.9 15.4C79.1 15.4 80.6 14.4 81.1 12.5H85.4C84.8 16.4 81.8 19 77 19C71.4 19 67.8 15.3 67.8 10C67.8 4.7 71.4 1 77 1Z" />
          </svg>
        </div>
        <div
          className="flex h-full items-center border-l-2 px-1.5"
          style={{ borderColor: ink }}
          aria-hidden="true"
        >
          <svg viewBox="0 0 14 14" className="block h-3.5 w-3.5">
            <circle cx="3.5" cy="3.5" r="2.5" fill="#00C2D1" />
            <circle cx="10.5" cy="3.5" r="2.5" fill="#FF3B9A" />
            <circle cx="3.5" cy="10.5" r="2.5" fill="#FFB820" />
            <circle cx="10.5" cy="10.5" r="2.5" fill={ink} />
          </svg>
        </div>
      </div>

      {!compact && (
        <span
          className="whitespace-nowrap text-[9.5px] font-semibold uppercase leading-none tracking-[0.14em]"
          style={{
            fontFamily: "var(--font-mono), ui-monospace, monospace",
            color: ink,
          }}
        >
          MATHS N TECH · NIT DGP
        </span>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* BezierLetterD                                                              */
/* Vector-editing display glyph "D" with Bezier bounding box and handles      */
/* -------------------------------------------------------------------------- */

const LETTER_D_PATH =
  "M27 22H53C72.9 22 89 38.1 89 58C89 77.9 72.9 94 53 94H27V22ZM43 38V78H53C64 78 73 69 73 58C73 47 64 38 53 38H43Z";

export interface BezierLetterDProps {
  className?: string;
}

export function BezierLetterD({ className }: BezierLetterDProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className={cn("h-24 w-24 select-none", className)}
      role="img"
      aria-label="Vector letter D with Bezier anchor handles"
    >
      {/* Hard offset ink shadow */}
      <path
        d={LETTER_D_PATH}
        transform="translate(5 5)"
        fill="#111115"
        fillRule="evenodd"
      />

      {/* Primary magenta letterform */}
      <path
        d={LETTER_D_PATH}
        fill="#FF3B9A"
        fillRule="evenodd"
        stroke="#111115"
        strokeWidth="2.6"
        strokeLinejoin="miter"
      />

      {/* Dashed vector bounding wireframe */}
      <rect
        x="27"
        y="22"
        width="62"
        height="72"
        stroke="#111115"
        strokeWidth="1.2"
        strokeDasharray="3.5 2.5"
      />

      {/* True tangent handle arms for the cubic outer semicircle */}
      <g stroke="#111115" strokeWidth="1.6" strokeLinecap="round">
        <line x1="53" y1="22" x2="73" y2="22" />
        <line x1="89" y1="38" x2="89" y2="78" />
        <line x1="53" y1="94" x2="73" y2="94" />
      </g>

      {/* Handle endpoint control dots (cyan + white-ringed contrast) */}
      <g stroke="#111115" strokeWidth="1.4">
        <circle cx="73" cy="22" r="3.2" fill="#00C2D1" />
        <circle cx="89" cy="38" r="3.2" fill="#00C2D1" />
        <circle cx="89" cy="78" r="3.2" fill="#00C2D1" />
        <circle cx="73" cy="94" r="3.2" fill="#00C2D1" />
      </g>

      {/* Bounding corner square anchor nodes */}
      <g fill="#FFFFFF" stroke="#111115" strokeWidth="1.6">
        <rect x="24" y="19" width="6" height="6" />
        <rect x="86" y="19" width="6" height="6" />
        <rect x="86" y="91" width="6" height="6" />
        <rect x="24" y="91" width="6" height="6" />
        <rect x="24" y="55" width="6" height="6" />
      </g>

      {/* Curve anchor nodes along the Bezier spine */}
      <g stroke="#111115" strokeWidth="1.6">
        <rect x="50" y="19" width="6" height="6" fill="#FFFFFF" />
        <rect x="50" y="91" width="6" height="6" fill="#FFFFFF" />
        <rect x="86" y="55" width="6" height="6" fill="#00C2D1" />
      </g>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* PenNibIllustration                                                         */
/* Ornate editorial fountain & vector pen nib with engraving and tip anchor   */
/* -------------------------------------------------------------------------- */

const PEN_NIB_BODY_PATH =
  "M60 14C66 34 85 48 98 66C89 76 85 88 85 100H35C35 88 31 76 22 66C35 48 54 34 60 14Z";

export interface PenNibIllustrationProps {
  accent?: string;
  className?: string;
}

export function PenNibIllustration({
  accent = "#FFB820",
  className,
}: PenNibIllustrationProps) {
  return (
    <svg
      viewBox="0 0 120 140"
      fill="none"
      className={cn("h-36 w-auto select-none", className)}
      role="img"
      aria-label="Vector pen nib illustration"
    >
      {/* Unified hard offset ink shadow */}
      <g transform="translate(4 4)" fill="#111115">
        <path d={PEN_NIB_BODY_PATH} />
        <rect x="33" y="100" width="54" height="10" rx="1.5" />
        <rect x="36" y="110" width="48" height="12" rx="2" />
      </g>

      {/* Subtle vector construction tangent guide at tip */}
      <line
        x1="36"
        y1="14"
        x2="84"
        y2="14"
        stroke="#111115"
        strokeWidth="1.2"
        strokeDasharray="2.5 2.5"
      />
      <circle
        cx="36"
        cy="14"
        r="2.6"
        fill="#00C2D1"
        stroke="#111115"
        strokeWidth="1.3"
      />
      <circle
        cx="84"
        cy="14"
        r="2.6"
        fill="#00C2D1"
        stroke="#111115"
        strokeWidth="1.3"
      />

      {/* Main nib body */}
      <path
        d={PEN_NIB_BODY_PATH}
        fill={accent}
        stroke="#111115"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />

      {/* Crisp flat screenprint highlight on left facet */}
      <path
        d="M57 25C51 39 39 51 31 64C35 68 38 72 40 76C38 66 43 55 57 31V25Z"
        fill="#FFFFFF"
        fillOpacity="0.45"
      />

      {/* Inner engraved filigree border */}
      <path
        d="M60 28C65 42 78 52 87 65C80 73 76 83 75 93H45C44 83 40 73 33 65C42 52 55 42 60 28Z"
        stroke="#111115"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />

      {/* Chevron wave engraving bands */}
      <g
        stroke="#111115"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="miter"
      >
        <path d="M45 80L50 75L55 80L60 75L65 80L70 75L75 80" />
        <path d="M45 86L50 81L55 86L60 81L65 86L70 81L75 86" />
      </g>

      {/* Center nib slit line and breather hole */}
      <line
        x1="60"
        y1="14"
        x2="60"
        y2="56"
        stroke="#111115"
        strokeWidth="2.8"
      />
      <circle
        cx="60"
        cy="58"
        r="6.2"
        fill="#FFFFFF"
        stroke="#111115"
        strokeWidth="2.6"
      />

      {/* Ferrule collar ring */}
      <rect
        x="33"
        y="100"
        width="54"
        height="10"
        rx="1.5"
        fill="#FFFFFF"
        stroke="#111115"
        strokeWidth="2.6"
      />
      <g stroke="#111115" strokeWidth="1.5">
        <line x1="42" y1="100" x2="42" y2="110" />
        <line x1="51" y1="100" x2="51" y2="110" />
        <line x1="60" y1="100" x2="60" y2="110" />
        <line x1="69" y1="100" x2="69" y2="110" />
        <line x1="78" y1="100" x2="78" y2="110" />
      </g>

      {/* Dark ink lower collar */}
      <rect
        x="36"
        y="110"
        width="48"
        height="12"
        rx="2"
        fill="#111115"
      />
      <line
        x1="43"
        y1="115"
        x2="58"
        y2="115"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="74" cy="115" r="1.8" fill={accent} />

      {/* Square tip anchor node */}
      <rect
        x="56"
        y="10"
        width="8"
        height="8"
        fill="#FFFFFF"
        stroke="#111115"
        strokeWidth="2"
      />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* StarburstBadge                                                             */
/* 14-point crisp vector sticker with rotating outer burst and level text     */
/* -------------------------------------------------------------------------- */

// Precomputed 14-point burst (outer R=60, inner R=46, centered at 70,70)
const STARBURST_14_POINTS =
  "70.0,10.0 80.2,25.2 96.0,15.9 98.7,34.0 116.9,32.6 111.4,50.0 128.5,56.6 116.0,70.0 128.5,83.4 111.4,90.0 116.9,107.4 98.7,106.0 96.0,124.1 80.2,114.8 70.0,130.0 59.8,114.8 44.0,124.1 41.3,106.0 23.1,107.4 28.6,90.0 11.5,83.4 24.0,70.0 11.5,56.6 28.6,50.0 23.1,32.6 41.3,34.0 44.0,15.9 59.8,25.2";

function getStickerInkColor(bg: string): string {
  const hex = bg.replace("#", "").trim();
  if (!/^[0-9a-fA-F]{6}$/.test(hex)) return "#111115";
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.36 ? "#F7F3E8" : "#111115";
}

export interface StarburstBadgeProps {
  label: string;
  sublabel?: string;
  bg?: string;
  className?: string;
}

export function StarburstBadge({
  label,
  sublabel,
  bg = "#38E57C",
  className,
}: StarburstBadgeProps) {
  const textColor = getStickerInkColor(bg);

  return (
    <div
      className={cn(
        "relative inline-flex h-28 w-28 shrink-0 items-center justify-center select-none",
        className
      )}
    >
      {/* Keep hard offset shadow fixed while the inner SVG starburst rotates */}
      <div
        className="absolute inset-0"
        style={{ filter: "drop-shadow(3px 4px 0 #111115)" }}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 140 140"
          className="studio-spin-slow h-full w-full overflow-visible"
        >
          <polygon
            points={STARBURST_14_POINTS}
            fill={bg}
            stroke="#111115"
            strokeWidth="3.2"
            strokeLinejoin="miter"
          />
        </svg>
      </div>

      {/* Horizontal, always-readable mono sticker copy */}
      <div
        className="relative z-10 flex max-w-[68%] flex-col items-center justify-center gap-0.5 text-center uppercase"
        style={{
          fontFamily: "var(--font-mono), ui-monospace, monospace",
          color: textColor,
        }}
      >
        <span className="text-[11px] font-bold leading-none tracking-[0.06em]">
          {label}
        </span>
        {sublabel && (
          <span className="text-[8.5px] font-semibold leading-tight tracking-[0.08em] opacity-90">
            {sublabel}
          </span>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* StudioCropMarks                                                            */
/* Print-press corner trim & bleed registration guides                        */
/* -------------------------------------------------------------------------- */

export interface StudioCropMarksProps {
  color?: string;
  className?: string;
}

export function StudioCropMarks({
  color = "#111115",
  className,
}: StudioCropMarksProps) {
  return (
    <div
      className={cn("pointer-events-none absolute inset-0", className)}
      aria-hidden="true"
    >
      {/* Top-left */}
      <svg
        viewBox="0 0 16 16"
        fill="none"
        className="absolute left-1.5 top-1.5 h-4 w-4"
        stroke={color}
        strokeWidth="1.2"
      >
        <path d="M0 5H3.5M6.5 5H15M5 0V3.5M5 6.5V15" />
      </svg>

      {/* Top-right */}
      <svg
        viewBox="0 0 16 16"
        fill="none"
        className="absolute right-1.5 top-1.5 h-4 w-4"
        stroke={color}
        strokeWidth="1.2"
      >
        <path d="M1 5H9.5M12.5 5H16M11 0V3.5M11 6.5V15" />
      </svg>

      {/* Bottom-left */}
      <svg
        viewBox="0 0 16 16"
        fill="none"
        className="absolute bottom-1.5 left-1.5 h-4 w-4"
        stroke={color}
        strokeWidth="1.2"
      >
        <path d="M0 11H3.5M6.5 11H15M5 1V9.5M5 12.5V16" />
      </svg>

      {/* Bottom-right */}
      <svg
        viewBox="0 0 16 16"
        fill="none"
        className="absolute bottom-1.5 right-1.5 h-4 w-4"
        stroke={color}
        strokeWidth="1.2"
      >
        <path d="M1 11H9.5M12.5 11H16M11 1V9.5M11 12.5V16" />
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* CmykColorBar                                                               */
/* Horizontal print-proof calibration strip with Spot Green and target mark   */
/* -------------------------------------------------------------------------- */

const CALIBRATION_SWATCHES = [
  { code: "C", name: "Process Cyan", bg: "#00C2D1", fg: "#111115" },
  { code: "M", name: "Hot Magenta", bg: "#FF3B9A", fg: "#111115" },
  { code: "Y", name: "Ochre Gold", bg: "#FFB820", fg: "#111115" },
  { code: "K", name: "Studio Ink", bg: "#111115", fg: "#F7F3E8" },
  { code: "G", name: "Spot Acid Green", bg: "#38E57C", fg: "#111115" },
] as const;

export interface CmykColorBarProps {
  className?: string;
}

export function CmykColorBar({ className }: CmykColorBarProps) {
  return (
    <div
      className={cn(
        "inline-flex h-6 shrink-0 items-stretch border-[1.5px] border-[#111115] bg-[#FFFFFF] select-none",
        className
      )}
      role="img"
      aria-label="CMYK and Spot Green print calibration bar"
    >
      {CALIBRATION_SWATCHES.map((swatch) => (
        <span
          key={swatch.code}
          title={`${swatch.name} (${swatch.bg})`}
          className="flex w-6 items-center justify-center border-r-[1.5px] border-[#111115] text-[9.5px] font-bold leading-none"
          style={{
            backgroundColor: swatch.bg,
            color: swatch.fg,
            fontFamily: "var(--font-mono), ui-monospace, monospace",
          }}
        >
          {swatch.code}
        </span>
      ))}

      {/* Print-press crosshair registration target */}
      <span
        className="flex w-6 items-center justify-center bg-[#FFFFFF]"
        title="Registration Target"
        aria-hidden="true"
      >
        <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
          <circle cx="10" cy="10" r="5" stroke="#111115" strokeWidth="1.2" />
          <circle cx="10" cy="10" r="1.5" fill="#111115" />
          <line x1="10" y1="1.5" x2="10" y2="18.5" stroke="#111115" strokeWidth="1.2" />
          <line x1="1.5" y1="10" x2="18.5" y2="10" stroke="#111115" strokeWidth="1.2" />
        </svg>
      </span>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* PassBarcode                                                                */
/* Deterministic ISO/IEC 16388 Code-39 vertical bar SVG from pass code        */
/* -------------------------------------------------------------------------- */

const CODE39_PATTERNS: Record<string, string> = {
  "0": "nnnwwnwnn",
  "1": "wnnwnnnnw",
  "2": "nnwwnnnnw",
  "3": "wnwwnnnnn",
  "4": "nnnwwnnnw",
  "5": "wnnwwnnnn",
  "6": "nnwwwnnnn",
  "7": "nnnwnnwnw",
  "8": "wnnwnnwnn",
  "9": "nnwwnnwnn",
  A: "wnnnnwnnw",
  B: "nnwnnwnnw",
  C: "wnwnnwnnn",
  D: "nnnnwwnnw",
  E: "wnnnwwnnn",
  F: "nnwnwwnnn",
  G: "nnnnnwwnw",
  H: "wnnnnwwnn",
  I: "nnwnnwwnn",
  J: "nnnnwwwnn",
  K: "wnnnnnnww",
  L: "nnwnnnnww",
  M: "wnwnnnnwn",
  N: "nnnnwnnww",
  O: "wnnnwnnwn",
  P: "nnwnwnnwn",
  Q: "nnnnnnwww",
  R: "wnnnnnwwn",
  S: "nnwnnnwwn",
  T: "nnnnwnwwn",
  U: "wwnnnnnnw",
  V: "nwwnnnnnw",
  W: "wwwnnnnnn",
  X: "nwnnwnnnw",
  Y: "wwnnwnnnn",
  Z: "nwwnwnnnn",
  "-": "nwnnnnwnw",
  ".": "wwnnnnwnn",
  " ": "nwwnnnwnn",
  $: "nwnwnwnnn",
  "/": "nwnwnnnwn",
  "+": "nwnnnwnwn",
  "%": "nnnwnwnwn",
  "*": "nwnnwnwnn",
};

const NARROW = 1;
const WIDE = 3;
const BAR_HEIGHT = 36;
const QUIET_ZONE = 4;

function encodeCode39Bars(raw: string): {
  bars: Array<{ x: number; w: number }>;
  totalWidth: number;
  label: string;
} {
  const cleaned = raw
    .toUpperCase()
    .trim()
    .replaceAll("*", "")
    .split("")
    .map((ch) => (ch in CODE39_PATTERNS ? ch : "-"))
    .join("");

  const label = cleaned.length > 0 ? cleaned : "MNTC-PASS";
  const framed = `*${label}*`;

  const bars: Array<{ x: number; w: number }> = [];
  let cursor = QUIET_ZONE;

  for (let c = 0; c < framed.length; c += 1) {
    const pattern = CODE39_PATTERNS[framed[c]] ?? CODE39_PATTERNS["-"];
    for (let i = 0; i < pattern.length; i += 1) {
      const width = pattern[i] === "w" ? WIDE : NARROW;
      if (i % 2 === 0) {
        bars.push({ x: cursor, w: width });
      }
      cursor += width;
    }
    if (c < framed.length - 1) {
      cursor += NARROW;
    }
  }

  return { bars, totalWidth: cursor + QUIET_ZONE, label };
}

export interface PassBarcodeProps {
  code: string;
  className?: string;
}

export function PassBarcode({ code, className }: PassBarcodeProps) {
  const { bars, totalWidth, label } = encodeCode39Bars(code);

  return (
    <svg
      viewBox={`0 0 ${totalWidth} ${BAR_HEIGHT}`}
      preserveAspectRatio="none"
      shapeRendering="crispEdges"
      className={cn("block h-9 w-full text-[#111115]", className)}
      fill="currentColor"
      role="img"
      aria-label={`Barcode ${label}`}
    >
      {bars.map((bar, idx) => (
        <rect
          key={`${bar.x}-${idx}`}
          x={bar.x}
          y={0}
          width={bar.w}
          height={BAR_HEIGHT}
        />
      ))}
    </svg>
  );
}
