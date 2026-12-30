"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  CalendarClock,
  Gift,
  MapPin,
  Sparkles,
} from "lucide-react";
import {
  LEARNING_PILLARS,
  MARQUEE_ITEMS,
  SITE,
  WORKSHOP_TOOLS,
} from "@/lib/constants";
import { StudioArtboard } from "@/components/studio-artboard";
import { DesignExamples } from "@/components/design-examples";
import {
  BezierLetterD,
  PenNibIllustration,
  StarburstBadge,
  StudioCropMarks,
} from "@/components/studio-graphics";

const easeOut = [0.22, 1, 0.36, 1] as const;

function MarqueeStar({ color }: { color: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M8 0L9.9 6.1L16 8L9.9 9.9L8 16L6.1 9.9L0 8L6.1 6.1L8 0Z"
        fill={color}
      />
    </svg>
  );
}

const STAR_COLORS = ["#38e57c", "#ff3b9a", "#ffb820", "#00c2d1"];

export function LandingSections() {
  const repeatedItems = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <main id="main" className="flex-1 overflow-x-clip">
      {/* 1. HERO — NEO-SWISS PRINT STUDIO */}
      <section className="relative overflow-hidden border-b-2 border-[#111115] studio-dot-grid">
        {/* Bauhaus corner geometric accents (inspired by inspo 1) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 160 160"
          className="pointer-events-none absolute -top-6 -left-6 h-28 w-28 sm:h-40 sm:w-40 opacity-90"
        >
          <path d="M0 0H80C80 44.2 44.2 80 0 80V0Z" fill="#00C2D1" />
          <path d="M80 0H140C140 33.1 113.1 60 80 60V0Z" fill="#3B1E6D" />
        </svg>

        <svg
          aria-hidden="true"
          viewBox="0 0 160 160"
          className="pointer-events-none absolute -bottom-8 -right-6 hidden sm:block h-36 w-36 opacity-85"
        >
          <circle cx="130" cy="130" r="88" stroke="#111115" strokeWidth="1.5" fill="none" />
          <circle cx="130" cy="130" r="68" stroke="#111115" strokeWidth="1.5" fill="none" />
          <circle cx="130" cy="130" r="48" stroke="#111115" strokeWidth="1.5" fill="none" />
          <circle cx="130" cy="130" r="28" stroke="#FF3B9A" strokeWidth="2" fill="none" />
        </svg>

        <div className="relative mx-auto max-w-7xl px-4 pt-10 pb-14 sm:px-6 sm:pt-14 sm:pb-20 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy & Typographic Lockup */}
            <div className="lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: easeOut }}
                className="flex flex-wrap items-center gap-3"
              >
                <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#111115] bg-[#38e57c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#111115] studio-shadow-sm">
                  <span className="h-2 w-2 rounded-full bg-[#111115]" aria-hidden="true" />
                  {SITE.statusLabel}
                </span>
                <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#52515c]">
                  {SITE.editionLabel}
                </span>
              </motion.div>

              {/* Signature Typographic Poster Headline */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.06, ease: easeOut }}
                className="mt-6"
              >
                <div className="flex items-end gap-2">
                  <span className="font-serif text-5xl font-normal italic leading-[0.85] text-[#111115] sm:text-6xl">
                    Graphic
                  </span>
                  <PenNibIllustration
                    accent="#FFB820"
                    className="h-10 w-10 shrink-0 -mb-1 sm:h-12 sm:w-12"
                  />
                </div>

                <h1 className="mt-1 flex flex-wrap items-center gap-x-1 text-[3.1rem] font-extrabold leading-[0.92] tracking-[-0.04em] text-[#111115] sm:text-[4.25rem]">
                  <BezierLetterD className="h-[1.05em] w-[1.05em] shrink-0 -mx-1" />
                  <span>ESIGN</span>
                  <span className="sr-only">Graphic Design &amp; UI/UX Workshop</span>
                </h1>

                <div className="mt-2 flex flex-wrap items-center gap-2.5">
                  <span className="inline-block rounded-xl border-2 border-[#111115] bg-[#ffb820] px-3.5 py-1 text-2xl font-extrabold tracking-[-0.03em] text-[#111115] studio-shadow-sm sm:text-3xl">
                    &amp; UI/UX
                  </span>
                  <span className="text-3xl font-extrabold tracking-[-0.035em] text-[#3b1e6d] sm:text-4xl">
                    Workshop
                  </span>
                </div>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.14, ease: easeOut }}
                className="mt-6 max-w-lg text-base font-medium leading-relaxed text-[#26262e] sm:text-lg"
              >
                Create posters, logos, magazine spreads and app screens from
                scratch. Hands-on and beginner-friendly — hosted by{" "}
                <strong className="font-extrabold text-[#111115]">
                  {SITE.clubFull}
                </strong>
                , {SITE.institute}.
              </motion.p>

              {/* CTA Row */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2, ease: easeOut }}
                className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center"
              >
                <Link
                  href="/register"
                  className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl border-2 border-[#111115] bg-[#111115] px-8 text-base font-extrabold text-[#f7f3e8] studio-shadow studio-press hover:bg-[#3b1e6d]"
                >
                  Register now
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
                <a
                  href="#examples"
                  className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl border-2 border-[#111115] bg-white px-6 text-base font-bold text-[#111115] studio-shadow-sm studio-press hover:bg-[#fff5db]"
                >
                  <Sparkles className="h-4.5 w-4.5 text-[#c81e6e]" aria-hidden="true" />
                  See examples
                </a>
              </motion.div>

              {/* Spec badges strip */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.28, ease: easeOut }}
                className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 border-t-2 border-dashed border-[#111115]/25 pt-5 font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#52515c]"
              >
                <span>Free Entry</span>
                <span aria-hidden="true" className="text-[#ff3b9a]">•</span>
                <span>4 Tools</span>
                <span aria-hidden="true" className="text-[#00c2d1]">•</span>
                <span>Goodies + Certificate</span>
              </motion.div>
            </div>

            {/* Right Interactive Studio Artboard */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.12, ease: easeOut }}
              className="relative lg:col-span-6"
            >
              <div className="hidden sm:block absolute -top-6 -right-4 z-20 pointer-events-none">
                <StarburstBadge
                  label="FREE"
                  sublabel="2 DAYS"
                  bg="#FF3B9A"
                  className="h-22 w-22"
                />
              </div>
              <StudioArtboard />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. PRINT-STRIP MARQUEE */}
      <div
        className="studio-marquee relative overflow-hidden border-b-2 border-[#111115] bg-[#111115] py-3.5 text-[#f7f3e8]"
        aria-label="Workshop software and topics"
      >
        <div className="studio-marquee-track">
          {repeatedItems.map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="mx-5 inline-flex items-center gap-5 font-mono text-xs font-bold tracking-[0.2em] sm:text-sm"
            >
              <span>{item}</span>
              <MarqueeStar color={STAR_COLORS[idx % STAR_COLORS.length]} />
            </span>
          ))}
        </div>
      </div>

      {/* 3. EXAMPLES SHOWCASE — WHAT YOU'LL BUILD */}
      <section
        id="examples"
        className="relative scroll-mt-20 border-b-2 border-[#111115] studio-graph-grid"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-block rounded-full border-2 border-[#111115] bg-[#e0fafc] px-3 py-0.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#0e3b43]">
                Workshop Specimens · 01
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.03em] text-[#111115] sm:text-5xl">
                What you&apos;ll{" "}
                <span className="font-serif font-normal italic text-[#c81e6e]">
                  actually
                </span>{" "}
                make
              </h2>
            </div>
            <p className="max-w-md text-sm font-medium leading-relaxed text-[#52515c] sm:text-base">
              Four real studio briefs — from fest posters and golden-ratio logos
              to magazine spreads and clickable mobile app flows.
            </p>
          </div>

          <div className="mt-10">
            <DesignExamples />
          </div>
        </div>
      </section>

      {/* 4. FOUR TOOLS — CONTRAST STUDIO INK SECTION */}
      <section
        id="tools"
        className="relative scroll-mt-20 border-b-2 border-[#111115] bg-[#111115] text-[#f7f3e8] studio-ink-grid"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-block rounded-full border border-[#38e57c] bg-[#38e57c]/15 px-3 py-0.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#38e57c]">
                Creative Stack · 02
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.03em] text-[#f7f3e8] sm:text-5xl">
                Four industry tools
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#f7f3e8]/75 sm:text-base">
              Learn the exact Adobe + Figma toolkit used by real studios and
              MNTC&apos;s own design vertical.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {WORKSHOP_TOOLS.map((tool, i) => (
              <motion.article
                key={tool.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: i * 0.05, ease: easeOut }}
                className="group relative flex flex-col gap-4 rounded-2xl border-2 border-[#f7f3e8]/20 bg-[#1a1922] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#38e57c]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <span
                      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border-2 border-[#111115] font-display text-xl font-extrabold shadow-[3px_3px_0_rgba(255,255,255,0.2)] transition-transform duration-200 group-hover:-rotate-3"
                      style={{ backgroundColor: tool.accent, color: "#111115" }}
                    >
                      {tool.monogram}
                    </span>
                    <div>
                      <h3 className="text-xl font-extrabold text-[#f7f3e8] sm:text-2xl">
                        {tool.name}
                      </h3>
                      <p className="text-sm font-medium text-[#f7f3e8]/75">
                        {tool.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="hidden rounded-md border border-white/15 px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-[#f7f3e8]/70 sm:inline-block">
                    {tool.spec}
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-[#f7f3e8]/80">
                  {tool.description}
                </p>

                <div className="mt-auto flex flex-wrap gap-2 pt-1">
                  {tool.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-white/18 bg-white/6 px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.08em]"
                      style={{ color: tool.accent }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. ABOUT & LEARNING PILLARS */}
      <section
        id="about"
        className="scroll-mt-20 border-b-2 border-[#111115] bg-[#f7f3e8] studio-dot-grid"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-block rounded-full border-2 border-[#111115] bg-[#ffe3f1] px-3 py-0.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#540b2e]">
                {SITE.tagline} · 03
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.03em] text-[#111115] sm:text-5xl">
                About the event
              </h2>
              <p className="mt-4 text-base font-medium leading-relaxed text-[#26262e]">
                Learn visual design, colour theory, typography and interactive
                prototyping, then put them straight to work. No boring slides —
                every concept turns into something on your screen.
              </p>
              <div className="mt-6 flex items-center gap-3">
                <PenNibIllustration
                  accent="#38E57C"
                  className="h-12 w-12 shrink-0"
                />
                <p className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#52515c]">
                  Beginner-friendly · Open to 1st, 2nd &amp; 3rd year students
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {LEARNING_PILLARS.map((pillar, i) => (
                <motion.article
                  key={pillar.index}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: i * 0.05, ease: easeOut }}
                  className="relative overflow-hidden rounded-2xl border-2 border-[#111115] bg-white p-5 studio-shadow-sm"
                >
                  <div
                    className="absolute top-0 left-0 right-0 h-2 border-b-2 border-[#111115]"
                    style={{ backgroundColor: pillar.swatch }}
                  />
                  <span className="mt-2 inline-block font-mono text-xs font-extrabold text-[#52515c]">
                    {pillar.index}
                  </span>
                  <h3 className="mt-1.5 text-xl font-extrabold text-[#111115]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52515c]">
                    {pillar.description}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. GOODIES + CERTIFICATE & SCHEDULE */}
      <section className="bg-[#f7f3e8] studio-graph-grid">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="relative grid grid-cols-1 gap-6 p-1 sm:p-2 lg:grid-cols-12">
            <StudioCropMarks />

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.35, ease: easeOut }}
              className="flex flex-col justify-between rounded-2xl border-2 border-[#111115] bg-[#ffb820] p-8 studio-shadow lg:col-span-7"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-[#111115] bg-white text-[#111115]">
                  <Gift className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-[#111115] bg-[#111115] text-[#ffb820]">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>
              <div className="mt-6">
                <h2 className="text-3xl font-extrabold leading-[1.08] tracking-[-0.03em] text-[#111115] sm:text-4xl">
                  Goodies + certificate for every participant
                </h2>
                <p className="mt-3 max-w-lg text-base font-medium leading-relaxed text-[#111115]/85">
                  Leave with finished workshop assets, an official MNTC
                  participation certificate, and exclusive club goodies.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.35, delay: 0.06, ease: easeOut }}
              className="flex flex-col justify-between rounded-2xl border-2 border-[#111115] bg-white p-8 studio-shadow lg:col-span-5"
            >
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#c81e6e]">
                  Schedule &amp; Venue
                </p>
                <p className="mt-4 flex items-start gap-3 text-lg font-extrabold text-[#111115]">
                  <CalendarClock
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#3b1e6d]"
                    aria-hidden="true"
                  />
                  <span>{SITE.scheduleLabel}</span>
                </p>
                <p className="mt-3 flex items-start gap-3 text-sm font-medium leading-relaxed text-[#52515c]">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#111115]"
                    aria-hidden="true"
                  />
                  <span>
                    NIT Durgapur campus — exact venue &amp; timings will be
                    shared directly on your registered mobile number.
                  </span>
                </p>
              </div>

              <Link
                href="/register"
                className="mt-8 inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-xl border-2 border-[#111115] bg-[#38e57c] px-6 text-base font-extrabold text-[#111115] studio-shadow-sm studio-press"
              >
                Register now
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
