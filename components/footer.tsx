import Link from "next/link";
import { Lock, Mail, ExternalLink } from "lucide-react";
import { SITE } from "@/lib/constants";
import { MntcLogo } from "@/components/mntc-logo";

export function Footer() {
  return (
    <footer className="no-print mt-auto border-t border-white/8 bg-[#06050a]">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-12 text-center sm:px-6 md:flex-row md:justify-between md:text-left lg:px-8">
        <div className="flex flex-col items-center gap-2 md:items-start">
          <MntcLogo compact />
          <p className="text-base font-semibold text-[#f4f4f7]">
            {SITE.clubFull}
          </p>
          <p className="text-sm font-medium text-[#00ffdf]">
            {SITE.institute}
            <span className="mx-2 text-white/25">·</span>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#99a1af]">
              {SITE.tagline}
            </span>
          </p>
        </div>

        <div className="flex flex-col items-center gap-3 md:items-end">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-[#c7c9d4]">
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-9 items-center gap-1 transition-colors hover:text-[#00ffdf]"
            >
              {SITE.instagramHandle}
              <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
            </a>
            <span className="text-white/20" aria-hidden="true">
              ·
            </span>
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex min-h-9 items-center gap-1.5 transition-colors hover:text-[#00ffdf]"
            >
              <Mail className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
              {SITE.email}
            </a>
            <span className="text-white/20" aria-hidden="true">
              ·
            </span>
            <a
              href={SITE.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-9 items-center gap-1 transition-colors hover:text-[#00ffdf]"
            >
              mntcnitdgp.co.in
              <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-[#99a1af]">
            <span>© {new Date().getFullYear()} {SITE.clubFull}, {SITE.institute}</span>
            <Link
              href="/admin"
              className="inline-flex min-h-8 items-center gap-1 text-[#99a1af] transition-colors hover:text-[#a78bfa]"
            >
              <Lock className="h-3 w-3" aria-hidden="true" />
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
