import { ExternalLink, Mail } from "lucide-react";
import { SITE } from "@/lib/constants";
import { StudioWordmarkLogo } from "@/components/studio-graphics";

export function Footer() {
  return (
    <footer className="no-print mt-auto border-t-2 border-[#111115] bg-[#111115] text-[#f7f3e8]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col items-center gap-2.5 text-center md:items-start md:text-left">
            <StudioWordmarkLogo dark compact />
            <p className="text-sm font-semibold text-[#f7f3e8]/85">
              {SITE.clubFull} · {SITE.institute}
            </p>
          </div>

          <div className="flex flex-col items-center gap-2 md:items-end">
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
            <p className="font-mono text-xs text-[#f7f3e8]/55">
              © {new Date().getFullYear()} {SITE.clubFull}, {SITE.institute}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
