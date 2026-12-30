"use client";

import { MotionConfig } from "framer-motion";
import { Toaster } from "sonner";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      {children}
      <Toaster
        position="top-center"
        theme="dark"
        toastOptions={{
          style: {
            background: "#0e0d19",
            border: "1px solid rgba(0, 255, 223, 0.25)",
            color: "#f4f4f7",
            fontFamily: "var(--font-sans)",
          },
        }}
      />
    </MotionConfig>
  );
}
