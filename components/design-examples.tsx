"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { CLUB_POSTERS } from "@/lib/constants";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type PosterItem = (typeof CLUB_POSTERS)[number];

const easeOut = [0.22, 1, 0.36, 1] as const;

export function DesignExamples() {
  const [selected, setSelected] = React.useState<PosterItem | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {CLUB_POSTERS.map((poster, i) => (
          <motion.button
            key={poster.src}
            type="button"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: i * 0.04, ease: easeOut }}
            onClick={() => setSelected(poster)}
            aria-label={`View poster: ${poster.title}`}
            className="group relative overflow-hidden rounded-2xl border-2 border-[#111115] bg-[#111115] text-left cursor-pointer studio-shadow transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-3 focus-visible:outline-[#ff3b9a]"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src={poster.src}
                alt={`${poster.title} poster by MNTC NIT Durgapur`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex items-center justify-between border-t-2 border-[#111115] bg-white px-4 py-2.5">
              <span className="truncate text-sm font-bold text-[#111115]">
                {poster.title}
              </span>
              <span className="ml-2 shrink-0 font-mono text-[10px] font-bold uppercase tracking-wider text-[#52515c]">
                MNTC
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      <Dialog
        open={Boolean(selected)}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent className="max-w-lg p-3 sm:p-4">
          {selected ? (
            <>
              <DialogHeader className="px-1 pb-3">
                <DialogTitle className="text-base font-extrabold">
                  {selected.title}
                </DialogTitle>
              </DialogHeader>
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border-2 border-[#111115] bg-[#111115]">
                <Image
                  src={selected.src}
                  alt={`${selected.title} poster by MNTC NIT Durgapur`}
                  fill
                  sizes="(max-width: 640px) 92vw, 480px"
                  className="object-contain"
                />
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
