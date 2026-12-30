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
  const fg = dark ? "#FFFFFF" : "#111115";
  const badgeBg = dark ? "#FFFFFF" : "#111115";
  const badgeFg = dark ? "#111115" : "#F7F3E8";

  return (
    <span
      className={cn(
        "inline-flex flex-col items-start select-none leading-none",
        className
      )}
    >
      <svg
        viewBox="18 57 115 37"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="MNTC"
        className={cn(compact ? "h-5 w-auto" : "h-6 w-auto")}
      >
        <path
          d="M96.5994 91.746V64.4481H104.085V58.6125H74.6855V81.7163C74.5662 81.5686 74.4924 81.4862 74.4243 81.401C72.8738 79.4133 71.3224 77.4255 69.77 75.4377L62.702 66.4018C60.7388 63.8877 58.7776 61.3727 56.8182 58.8567C56.7575 58.763 56.6729 58.6872 56.573 58.6372C56.4731 58.5873 56.3616 58.565 56.2502 58.5728H48.4808C48.3817 58.5577 48.2806 58.5815 48.1986 58.6392C48.1166 58.6968 48.06 58.7839 48.0407 58.8823C47.7312 59.7086 47.3904 60.5265 47.0638 61.3471L40.9414 76.6218L40.0413 78.851C39.9816 78.7119 39.9447 78.6323 39.9135 78.5472C37.4259 71.9988 34.9421 65.4486 32.4621 58.8965C32.4441 58.7999 32.3901 58.7136 32.3111 58.6552C32.2321 58.5967 32.1339 58.5703 32.0362 58.5813C29.719 58.5955 27.4018 58.5813 25.0846 58.5813C24.9852 58.5813 24.8858 58.5955 24.7779 58.604C22.9075 69.6599 21.038 80.7072 19.1695 91.746H26.3142C27.433 84.2038 28.5462 76.6957 29.6764 69.0597C29.7644 69.2585 29.8099 69.3437 29.8496 69.4601C31.4626 73.4793 33.0717 77.4984 34.6771 81.5175L38.6527 91.4337C38.6747 91.5418 38.7373 91.6373 38.8276 91.7007C38.9179 91.7641 39.0291 91.7905 39.1382 91.7744C39.7289 91.7461 40.3196 91.7574 40.9102 91.7744C40.9935 91.7845 41.0775 91.7638 41.1466 91.7162C41.2156 91.6686 41.2649 91.5974 41.285 91.516C43.4205 86.4046 45.5607 81.2931 47.7056 76.1817L48.8159 73.5323H48.8812V73.8901V91.3712C48.8812 91.6864 48.9693 91.7688 49.2816 91.7688C51.4284 91.7688 53.5752 91.7517 55.722 91.7688C56.0798 91.7688 56.1508 91.6665 56.1508 91.3286C56.1395 83.9 56.1395 76.4713 56.1508 69.0427V68.6168C56.2417 68.7247 56.2786 68.7644 56.3099 68.807C57.1769 69.9164 58.0421 71.0267 58.9053 72.138C63.943 78.6068 68.9834 85.0671 74.0267 91.5189C74.0818 91.6019 74.1578 91.6689 74.247 91.7133C74.3362 91.7577 74.4356 91.7778 74.535 91.7716H81.5547C81.6655 91.7716 81.7762 91.7716 81.9239 91.7546V64.4708H89.3071V91.746H96.5994Z"
          fill={fg}
        />
        <path
          d="M125.587 83.829L125.473 83.9028C123.307 85.3607 120.671 85.9506 118.09 85.5555C114.683 85.0756 112.127 83.3122 110.574 80.1999C109.574 78.1837 109.355 76.017 109.565 73.7964C109.778 71.3224 110.954 69.0308 112.84 67.4156C114.392 66.0821 116.296 65.2237 118.323 64.9427C120.35 64.6618 122.415 64.9701 124.272 65.831C124.911 66.1377 125.51 66.5296 126.098 66.8647L131.193 61.7788C131.13 61.7128 131.063 61.652 130.991 61.597C130.119 61.0291 129.287 60.3845 128.367 59.8932C124.866 58.0304 121.12 57.5448 117.213 58.0247C114.759 58.3051 112.392 59.1005 110.267 60.3589C108.22 61.5772 106.439 63.1948 105.03 65.1154C103.266 67.5149 102.198 70.3547 101.944 73.3221C101.7 75.892 101.827 78.4336 102.685 80.8871C104.587 86.3109 108.344 89.9088 113.76 91.7574C116.27 92.5821 118.93 92.8486 121.555 92.5383C123.854 92.347 126.094 91.7084 128.148 90.6584C129.066 90.1757 129.932 89.5907 130.832 89.0427L125.587 83.829Z"
          fill={fg}
        />
      </svg>
      {!compact ? (
        <span
          className="mt-1 px-1.5 py-0.5 text-[8.5px] font-bold uppercase tracking-[0.14em]"
          style={{
            backgroundColor: badgeBg,
            color: badgeFg,
            fontFamily: "var(--font-mono), ui-monospace, monospace",
          }}
        >
          Maths N Tech Club
        </span>
      ) : null}
    </span>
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
