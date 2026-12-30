import Link from "next/link";
import { ExternalLink, Lock, Mail } from "lucide-react";
import { SITE } from "@/lib/constants";
import { CmykColorBar, StudioWordmarkLogo } from "@/components/studio-graphics";

export function Footer() {
  return (
    <footer className="no-print mt-auto border-t-2 border-[#111115] bg-[#111115] text-[#f7f3e8]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-8 md:flex-row md:items-start md:justify-between">
          <div className="flex flex-col items-center gap-3 text-center md:items-start md:text-left">
            <StudioWordmarkLogo dark />
            <p className="text-base font-bold text-[#f7f3e8]">
              {SITE.clubFull} ·{" "}
              <span className="text-[#38e57c]">{SITE.institute}</span>
            </p>
            <CmykColorBar />
          </div>

          <div className="flex flex-col items-center gap-3 md:items-end">
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-semibold text-[#f7f3e8]/85">
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-9 items-center gap-1 transition-colors hover:text-[#38e57c]"
              >
                {SITE.instagramHandle}
                <ExternalLink className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex min-h-9 items-center gap-1.5 transition-colors hover:text-[#ffb820]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                {SITE.email}
              </a>
              <a
                href={SITE.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-9 items-center gap-1 transition-colors hover:text-[#00c2d1]"
              >
                mntcnitdgp.co.in
                <ExternalLink className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-mono text-xs text-[#f7f3e8]/60">
              <span>
                © {new Date().getFullYear()} {SITE.clubFull}, {SITE.institute}
              </span>
              <Link
                href="/admin"
                className="inline-flex min-h-8 items-center gap-1 text-[#f7f3e8]/75 transition-colors hover:text-[#ff3b9a]"
              >
                <Lock className="h-3 w-3" aria-hidden="true" />
                Admin
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
