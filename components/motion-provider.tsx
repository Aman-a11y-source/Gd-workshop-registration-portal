"use client";

import { MotionConfig } from "framer-motion";
import { Toaster } from "sonner";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      {children}
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: "#ffffff",
            border: "2px solid #111115",
            boxShadow: "4px 4px 0 #111115",
            color: "#111115",
            fontFamily: "var(--font-display)",
            fontWeight: 600,
          },
        }}
      />
    </MotionConfig>
  );
}
