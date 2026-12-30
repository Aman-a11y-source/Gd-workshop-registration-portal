import { cn } from "@/lib/utils";

interface MntcLogoProps {
  compact?: boolean;
  className?: string;
}

/**
 * Outlined cyan -> violet MNTC wordmark inspired by mntcnitdgp.co.in OG branding.
 */
export function MntcLogo({ compact = false, className }: MntcLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <svg
        width={compact ? 84 : 96}
        height={compact ? 30 : 34}
        viewBox="0 0 180 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient
            id="mntcWordmarkStroke"
            x1="0"
            y1="0"
            x2="180"
            y2="60"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#00FFDF" />
            <stop offset="55%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#A78BFA" />
          </linearGradient>
        </defs>
        {/* Outlined geometric M N T C */}
        <path
          d="M8 50V10H18L30 33L42 10H52V50H42V27L33 44H27L18 27V50H8Z"
          stroke="url(#mntcWordmarkStroke)"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <path
          d="M62 50V10H72L92 34V10H102V50H92L72 26V50H62Z"
          stroke="url(#mntcWordmarkStroke)"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <path
          d="M110 10H142V19H131V50H121V19H110V10Z"
          stroke="url(#mntcWordmarkStroke)"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <path
          d="M174 21C170.8 14.2 164.8 10 158 10C147.8 10 142 18.6 142 30C142 41.4 147.8 50 158 50C165 50 171 45.8 174 39L165.6 34.4C164 38.4 161.4 40.6 158 40.6C153.6 40.6 152 36.4 152 30C152 23.6 153.6 19.4 158 19.4C161.4 19.4 164 21.6 165.6 25.6L174 21Z"
          stroke="url(#mntcWordmarkStroke)"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
      </svg>
      {!compact ? (
        <span className="hidden sm:flex flex-col border-l border-white/15 pl-2.5 leading-none">
          <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#00ffdf]">
            Maths N Tech
          </span>
          <span className="mt-1 text-[10px] font-mono uppercase tracking-[0.18em] text-[#99a1af]">
            NIT Durgapur
          </span>
        </span>
      ) : null}
    </span>
  );
}
