import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { MntcLogo } from "@/components/mntc-logo";

interface NavbarProps {
  mode?: "home" | "subpage";
}

export function Navbar({ mode = "home" }: NavbarProps) {
  return (
    <header className="no-print sticky top-0 z-40 w-full border-b border-white/8 bg-[#08070d]/82 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label="MNTC Home"
          className="inline-flex min-h-11 items-center rounded-lg focus-visible:outline-2 focus-visible:outline-[#00ffdf]"
        >
          <MntcLogo />
        </Link>

        {mode === "home" ? (
          <nav aria-label="Primary navigation" className="flex items-center gap-2 sm:gap-6">
            <a
              href="#about"
              className="hidden md:inline-flex min-h-10 items-center text-sm font-medium text-[#c7c9d4] transition-colors hover:text-[#00ffdf]"
            >
              About
            </a>
            <a
              href="#tools"
              className="hidden md:inline-flex min-h-10 items-center text-sm font-medium text-[#c7c9d4] transition-colors hover:text-[#00ffdf]"
            >
              Four tools
            </a>
            <Link
              href="/register"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[#00ffdf]/40 bg-[#00ffdf]/10 px-4 text-sm font-semibold text-[#00ffdf] transition-all duration-200 hover:bg-[#00ffdf] hover:text-[#08070d] hover:shadow-[0_0_24px_-4px_rgba(0,255,223,0.5)]"
            >
              Register
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </nav>
        ) : (
          <Link
            href="/"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/12 bg-white/4 px-3.5 text-sm font-medium text-[#00ffdf] transition-colors hover:border-[#00ffdf]/50 hover:bg-[#00ffdf]/10"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Home
          </Link>
        )}
      </div>
    </header>
  );
}
