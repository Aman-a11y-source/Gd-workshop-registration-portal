import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export default function NotFound() {
  return (
    <>
      <Navbar mode="subpage" />
      <main
        id="main"
        className="flex flex-1 flex-col items-center justify-center studio-dot-grid px-4 py-24 text-center"
      >
        <div className="max-w-md rounded-2xl border-2 border-[#111115] bg-white p-8 studio-shadow-lg">
          <p className="inline-block rounded-full border-2 border-[#111115] bg-[#ffb820] px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest text-[#111115]">
            Artboard 404
          </p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#111115]">
            Page not found
          </h1>
          <p className="mt-2 text-sm text-[#52515c]">
            Looks like this frame wandered off the canvas. Head back to the GD
            &amp; UI/UX Workshop portal.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl border-2 border-[#111115] bg-[#38e57c] px-6 text-sm font-bold text-[#111115] studio-shadow-sm studio-press"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to studio
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
