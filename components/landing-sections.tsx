"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  CalendarClock,
  Gift,
  Layers,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  LEARNING_PILLARS,
  MARQUEE_ITEMS,
  SITE,
  WORKSHOP_TOOLS,
} from "@/lib/constants";
import {
  CornerCropMarks,
  HeroBezierCanvas,
  MathGlyphsLayer,
  ToolMonogramSvg,
} from "@/components/workshop-svgs";

const easeOut = [0.22, 1, 0.36, 1] as const;

function MarqueeStar() {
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
        fill="#08070d"
      />
    </svg>
  );
}

export function LandingSections() {
  const repeatedItems = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <main id="main" className="flex-1">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/8">
        {/* Background drafting grid + radial ambient glow */}
        <div
          className="pointer-events-none absolute inset-0 mntc-grid-bg mntc-grid-mask"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-28 -left-24 h-80 w-80 rounded-full bg-[#7c3aed]/28 blur-[110px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -right-20 h-80 w-80 rounded-full bg-[#00ffdf]/16 blur-[110px]"
          aria-hidden="true"
        />
        <MathGlyphsLayer />

        <div className="relative mx-auto flex max-w-5xl flex-col items-center px-4 pt-14 pb-16 text-center sm:px-6 sm:pt-20 sm:pb-24 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: easeOut }}
            className="inline-flex items-center gap-2 rounded-full border border-[#00ffdf]/35 bg-[#0c0b14]/90 px-4 py-1.5 text-xs font-mono font-medium uppercase tracking-[0.14em] text-[#00ffdf] shadow-[0_0_24px_-8px_rgba(0,255,223,0.45)]"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#00ffdf] opacity-60 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00ffdf]" />
            </span>
            {SITE.statusLabel}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06, ease: easeOut }}
            className="mt-7 text-[2.65rem] font-bold leading-[1.03] tracking-[-0.03em] text-[#f4f4f7] sm:text-6xl lg:text-7xl"
          >
            Graphic Design
            <span className="block mt-1">
              <span className="mntc-gradient-text">&amp; UI/UX</span>
            </span>
            <span className="block mt-1">Workshop</span>
          </motion.h1>

          {/* Bespoke Pen-Tool Bezier + Calculus Curve SVG */}
          <div className="mt-6 w-full max-w-lg sm:mt-8">
            <HeroBezierCanvas />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.16, ease: easeOut }}
            className="mt-5 max-w-xl text-base leading-relaxed text-[#c7c9d4] sm:text-lg"
          >
            Create posters, logos, layouts and app screens from scratch.
            Hands-on and beginner-friendly — hosted by{" "}
            <span className="font-semibold text-[#f4f4f7]">{SITE.clubFull}</span>,{" "}
            {SITE.institute}.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.22, ease: easeOut }}
            className="mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center"
          >
            <Link
              href="/register"
              className="mntc-btn-primary inline-flex min-h-13 items-center justify-center gap-2 rounded-xl px-8 text-base font-semibold text-white"
            >
              Register now
              <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
            </Link>
            <a
              href="#tools"
              className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl border border-white/14 bg-[#0c0b14]/80 px-6 text-base font-medium text-[#f4f4f7] transition-colors hover:border-[#00ffdf]/50 hover:text-[#00ffdf]"
            >
              <Layers className="h-4 w-4" aria-hidden="true" />
              Explore four tools
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.3, ease: easeOut }}
            className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-mono text-[#99a1af]"
          >
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-[#00ffdf]" aria-hidden="true" />
              {SITE.editionLabel}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-[#a78bfa]" aria-hidden="true" />
              Free · Phone OTP Sign-In
            </span>
          </motion.div>
        </div>
      </section>

      {/* MARQUEE RIBBON */}
      <div
        className="mntc-marquee relative overflow-hidden border-y border-[#00ffdf]/40 bg-[#00ffdf] py-3 text-[#08070d]"
        aria-label="Workshop software and topics"
      >
        <div className="mntc-marquee-track">
          {repeatedItems.map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="mx-5 inline-flex items-center gap-5 text-xs font-mono font-bold tracking-[0.18em] sm:text-sm"
            >
              <span>{item}</span>
              <MarqueeStar />
            </span>
          ))}
        </div>
      </div>

      {/* ABOUT THE EVENT */}
      <section
        id="about"
        className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
      >
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#00ffdf]">
            {SITE.tagline} · 01
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-[#f4f4f7] sm:text-4xl">
            About the event
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#c7c9d4] sm:text-lg">
            Learn visual design, colour theory, typography and interactive
            prototyping, then put them to work. Ideas will breathe, colours
            will speak, and screens will come alive — no prior experience
            required.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {LEARNING_PILLARS.map((pillar, i) => (
            <motion.article
              key={pillar.index}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.35, delay: i * 0.05, ease: easeOut }}
              className="group relative rounded-2xl border border-white/8 bg-[#0c0b14] p-5 transition-colors duration-200 hover:border-[#00ffdf]/35 hover:bg-[#0e0d19]"
            >
              <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[#a78bfa]">
                {pillar.index}
              </span>
              <h3 className="mt-3 text-lg font-bold text-[#f4f4f7]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#99a1af]">
                {pillar.description}
              </p>
            </motion.article>
          ))}
        </div>
      </section>

      {/* FOUR TOOLS */}
      <section
        id="tools"
        className="border-y border-white/8 bg-[#0a0912]/70 scroll-mt-20"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#a78bfa]">
                Creative Stack · 02
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-[#f4f4f7] sm:text-4xl">
                Four tools
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#99a1af]">
              Every session builds toward a real asset — from posters and
              vector logos to magazine layouts and interactive app flows.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {WORKSHOP_TOOLS.map((tool, i) => (
              <motion.article
                key={tool.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: i * 0.06, ease: easeOut }}
                className="group relative flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#0c0b14] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/22 hover:bg-[#0e0d19]"
              >
                <div className="flex items-start gap-4">
                  <ToolMonogramSvg
                    id={tool.id}
                    accent={tool.accent}
                    surfaceTint={tool.surfaceTint}
                    borderTint={tool.borderTint}
                  />
                  <div className="min-w-0 flex-1">
                    <h3 className="text-xl font-bold text-[#f4f4f7]">
                      {tool.name}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[#c7c9d4]">
                      {tool.subtitle}
                    </p>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-[#99a1af]">
                  {tool.description}
                </p>
                <div className="mt-auto flex flex-wrap gap-2 pt-1">
                  {tool.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/10 bg-white/4 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[#c7c9d4]"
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

      {/* GOODIES + CERTIFICATE & SCHEDULE */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, ease: easeOut }}
            className="relative flex flex-col justify-between rounded-2xl border border-dashed border-[#a78bfa]/55 bg-gradient-to-br from-[#7c3aed]/12 via-[#0c0b14] to-[#00ffdf]/6 p-8 lg:col-span-7"
          >
            <CornerCropMarks color="rgba(0,255,223,0.55)" />
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00ffdf]/35 bg-[#00ffdf]/10 text-[#00ffdf]">
                <Gift className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#a78bfa]/35 bg-[#7c3aed]/15 text-[#a78bfa]">
                <Award className="h-5 w-5" aria-hidden="true" />
              </span>
            </div>
            <div className="mt-6">
              <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#f4f4f7] sm:text-3xl">
                Goodies + certificate for every participant
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#c7c9d4] sm:text-base">
                Walk away with hands-on workshop projects, an official MNTC
                participation certificate, and exclusive club goodies.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, delay: 0.08, ease: easeOut }}
            className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0c0b14] p-8 lg:col-span-5"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00ffdf]">
                Schedule &amp; Venue
              </p>
              <p className="mt-4 flex items-start gap-3 text-base font-semibold text-[#f4f4f7]">
                <CalendarClock
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#a78bfa]"
                  aria-hidden="true"
                />
                <span>{SITE.scheduleLabel}</span>
              </p>
              <p className="mt-3 flex items-start gap-3 text-sm leading-relaxed text-[#99a1af]">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#00ffdf]"
                  aria-hidden="true"
                />
                <span>
                  NIT Durgapur campus (exact hall &amp; timings will be shared
                  on your registered mobile number).
                </span>
              </p>
            </div>

            <Link
              href="/register"
              className="mntc-btn-primary mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-6 text-base font-semibold text-white"
            >
              Register now
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
