"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  Check,
  Copy,
  Laptop,
  LogOut,
  PencilLine,
  Printer,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { toast } from "sonner";
import { SITE } from "@/lib/constants";
import type { RegistrationDTO } from "@/lib/types";
import { formatPhoneDisplay } from "@/lib/validation";
import { Button } from "@/components/ui/button";
import {
  PassBarcode,
  StudioCropMarks,
  StudioWordmarkLogo,
} from "@/components/studio-graphics";

interface WorkshopPassProps {
  registration: RegistrationDTO;
  onEdit: () => void;
  onSignOut: () => void;
}

export function WorkshopPass({
  registration,
  onEdit,
  onSignOut,
}: WorkshopPassProps) {
  const [copied, setCopied] = React.useState(false);

  // Subtle tactile 3D tilt (respects prefers-reduced-motion automatically via MotionConfig)
  const cardRef = React.useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const smoothX = useSpring(mx, { stiffness: 220, damping: 24 });
  const smoothY = useSpring(my, { stiffness: 220, damping: 24 });
  const rotateY = useTransform(smoothX, [0, 1], [-4, 4]);
  const rotateX = useTransform(smoothY, [0, 1], [4, -4]);

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse" || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width);
    my.set((e.clientY - rect.top) / rect.height);
  }

  function handlePointerLeave() {
    mx.set(0.5);
    my.set(0.5);
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(registration.regCode);
      setCopied(true);
      toast.success("Pass ID copied");
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Could not copy Pass ID");
    }
  }

  const deptShort =
    /\(([^)]+)\)$/.exec(registration.department)?.[1] ?? registration.department;

  const yearLabel = `${registration.year.toUpperCase()} YR`;

  return (
    <div className="space-y-6">
      {/* Studio Print Credential Ticket */}
      <div className="relative mx-auto w-full max-w-2xl p-2 sm:p-4 [perspective:1200px]">
        <StudioCropMarks className="no-print" />

        <motion.div
          ref={cardRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="relative overflow-hidden rounded-2xl border-2 border-[#111115] bg-white studio-shadow-lg"
        >
          {/* Foil Print-Proof Accent Band */}
          <div className="pass-foil h-2.5 w-full border-b-2 border-[#111115]" />

          {/* Top Dark Studio Header */}
          <div className="relative flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#111115] bg-[#111115] px-5 py-4 text-[#f7f3e8] sm:px-7">
            <StudioWordmarkLogo dark compact />
            <div className="flex items-center gap-2">
              <span className="rounded-full border border-[#38e57c] bg-[#38e57c] px-3 py-0.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#111115]">
                Verified Pass
              </span>
              <span className="hidden rounded-full border border-white/25 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#f7f3e8]/80 sm:inline-block">
                Free Entry
              </span>
            </div>
          </div>

          {/* Main Pass Content Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-12">
            {/* Left Main Credential */}
            <div className="relative studio-dot-grid p-5 sm:col-span-8 sm:p-7">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#c81e6e]">
                {SITE.clubFull} · {SITE.institute}
              </p>

              <h2 className="mt-1.5 text-2xl font-extrabold leading-[1.05] tracking-[-0.03em] text-[#111115] sm:text-3xl">
                Graphic Design{" "}
                <span className="font-serif text-[1.18em] font-normal italic text-[#3b1e6d]">
                  &amp; UI/UX
                </span>
              </h2>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="rounded-lg border-2 border-[#111115] bg-[#ffb820] px-2.5 py-1 font-mono text-xs font-bold text-[#111115]">
                  {deptShort}
                </span>
                <span className="rounded-lg border-2 border-[#111115] bg-[#38e57c] px-2.5 py-1 font-mono text-xs font-bold text-[#111115]">
                  {yearLabel}
                </span>
                <span className="rounded-lg border-2 border-[#111115] bg-[#fff5db] px-2.5 py-1 font-mono text-xs font-bold text-[#111115]">
                  {registration.experience.toUpperCase()}
                </span>
                {registration.bringLaptop ? (
                  <span className="inline-flex items-center gap-1 rounded-lg border-2 border-[#111115] bg-[#e0fafc] px-2.5 py-1 font-mono text-xs font-bold text-[#0e3b43]">
                    <Laptop className="h-3.5 w-3.5" aria-hidden="true" />
                    LAPTOP
                  </span>
                ) : null}
              </div>

              {/* Attendee Name */}
              <div className="mt-6 border-t-2 border-dashed border-[#111115]/25 pt-5">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#52515c]">
                  Participant
                </p>
                <p className="mt-1 text-2xl font-extrabold tracking-[-0.025em] text-[#111115] sm:text-[1.9rem]">
                  {registration.fullName}
                </p>
              </div>

              {/* Key Fields Row (NO Email, NO College, NO consent text) */}
              <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#52515c]">
                    Mobile
                  </dt>
                  <dd className="mt-0.5 font-mono text-xs font-bold text-[#111115] sm:text-sm">
                    {formatPhoneDisplay(registration.phone)}
                  </dd>
                </div>

                <div>
                  <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#52515c]">
                    Roll No.
                  </dt>
                  <dd className="mt-0.5 font-mono text-xs font-bold text-[#111115] sm:text-sm">
                    {registration.rollNumber || "—"}
                  </dd>
                </div>

                <div className="col-span-2">
                  <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#52515c]">
                    Department
                  </dt>
                  <dd className="mt-0.5 text-sm font-bold text-[#111115]">
                    {registration.department}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Perforated Tear-Off Ticket Stub */}
            <div className="relative flex flex-col items-center justify-between gap-4 border-t-2 border-dashed border-[#111115] bg-[#f7f3e8] p-5 sm:col-span-4 sm:border-t-0 sm:border-l-2">
              {/* Ticket Punch Notches */}
              <span
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute -top-3 -left-3 h-5 w-5 rounded-full border-2 border-[#111115] bg-[#f7f3e8]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute -bottom-3 -left-3 h-5 w-5 rounded-full border-2 border-[#111115] bg-[#f7f3e8]"
              />

              <div className="text-center">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#52515c]">
                  Admit One · Scan
                </p>
                <div className="mt-2.5 inline-block rounded-xl border-2 border-[#111115] bg-white p-2.5 studio-shadow-sm">
                  <QRCodeSVG
                    value={`MNTC-GD|${registration.regCode}|${registration.fullName}|${deptShort}|${registration.year}`}
                    size={112}
                    level="M"
                    bgColor="#FFFFFF"
                    fgColor="#111115"
                  />
                </div>
              </div>

              <div className="w-full space-y-2 text-center">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#52515c]">
                  Pass ID
                </p>
                <div className="flex items-center justify-center gap-1.5">
                  <span className="font-mono text-base font-extrabold tracking-wider text-[#111115]">
                    {registration.regCode}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    aria-label="Copy pass ID"
                    className="no-print inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border-2 border-[#111115] bg-white text-[#111115] transition-colors hover:bg-[#38e57c]"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 stroke-[3]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                {/* Deterministic Studio Barcode */}
                <div className="mx-auto max-w-[160px] pt-1">
                  <PassBarcode code={registration.regCode} />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Proof Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t-2 border-[#111115] bg-[#111115] px-5 py-2.5 text-[#f7f3e8]">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#38e57c]">
              {SITE.dateLabel}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#f7f3e8]/80">
              Time &amp; venue to be announced
            </span>
          </div>
        </motion.div>
      </div>

      {/* Actions */}
      <div className="no-print mx-auto flex max-w-2xl flex-col gap-3 sm:flex-row">
        <Button
          variant="acid"
          size="lg"
          className="flex-1"
          onClick={() => window.print()}
        >
          <Printer className="h-4.5 w-4.5" aria-hidden="true" />
          Print / Save pass (PDF)
        </Button>
        <Button variant="outline" size="lg" onClick={onEdit}>
          <PencilLine className="h-4.5 w-4.5" aria-hidden="true" />
          Edit details
        </Button>
        <Button variant="outline" size="lg" onClick={onSignOut}>
          <LogOut className="h-4.5 w-4.5" aria-hidden="true" />
          Sign out
        </Button>
      </div>
    </div>
  );
}
