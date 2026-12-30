import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { StudioWordmarkLogo } from "@/components/studio-graphics";

interface NavbarProps {
  mode?: "home" | "subpage";
}

export function Navbar({ mode = "home" }: NavbarProps) {
  return (
    <header className="no-print sticky top-0 z-40 w-full border-b-2 border-[#111115] bg-[#f7f3e8]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label="MNTC Home"
          className="inline-flex min-h-11 items-center rounded-lg focus-visible:outline-3 focus-visible:outline-[#ff3b9a]"
        >
          <StudioWordmarkLogo />
        </Link>

        {mode === "home" ? (
          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-2 sm:gap-5"
          >
            <a
              href="#examples"
              className="hidden md:inline-flex min-h-10 items-center text-sm font-bold text-[#111115] transition-colors hover:text-[#c81e6e]"
            >
              Examples
            </a>
            <a
              href="#tools"
              className="hidden md:inline-flex min-h-10 items-center text-sm font-bold text-[#111115] transition-colors hover:text-[#c81e6e]"
            >
              Four tools
            </a>
            <a
              href="#about"
              className="hidden lg:inline-flex min-h-10 items-center text-sm font-bold text-[#111115] transition-colors hover:text-[#c81e6e]"
            >
              About
            </a>
            <Link
              href="/register"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border-2 border-[#111115] bg-[#38e57c] px-4 text-sm font-extrabold text-[#111115] studio-shadow-sm studio-press"
            >
              Register
              <ArrowUpRight className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
            </Link>
          </nav>
        ) : (
          <Link
            href="/"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border-2 border-[#111115] bg-white px-3.5 text-sm font-bold text-[#111115] studio-shadow-sm studio-press"
          >
            <ArrowLeft className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
            Home
          </Link>
        )}
      </div>
    </header>
  );
}
