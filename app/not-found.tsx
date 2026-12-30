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
        className="flex flex-1 flex-col items-center justify-center px-4 py-24 text-center"
      >
        <p className="font-mono text-sm uppercase tracking-[0.22em] text-[#00ffdf]">
          Error 404
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-[-0.03em] text-[#f4f4f7]">
          Page not found
        </h1>
        <p className="mt-3 max-w-md text-sm text-[#99a1af]">
          The page you&apos;re looking for doesn&apos;t exist on the MNTC
          Graphic Design &amp; UI/UX Workshop portal.
        </p>
        <Link
          href="/"
          className="mntc-btn-primary mt-8 inline-flex min-h-11 items-center gap-2 rounded-xl px-6 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to home
        </Link>
      </main>
      <Footer />
    </>
  );
}
