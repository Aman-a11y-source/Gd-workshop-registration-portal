import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "acid" | "magenta" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant = "primary", size = "md", type = "button", ...props },
    ref
  ) => {
    const base =
      "inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#111115] font-bold cursor-pointer select-none whitespace-nowrap studio-shadow-sm studio-press focus-visible:outline-3 focus-visible:outline-[#ff3b9a] focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none";

    const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
      primary: "bg-[#111115] text-[#f7f3e8] hover:bg-[#3b1e6d]",
      acid: "bg-[#38e57c] text-[#111115]",
      magenta: "bg-[#ff3b9a] text-[#111115]",
      outline: "bg-white text-[#111115] hover:bg-[#fff5db]",
      ghost:
        "border-transparent shadow-none bg-transparent text-[#26262e] hover:bg-[#111115]/8 hover:text-[#111115] hover:shadow-none hover:transform-none",
      danger: "bg-[#fee2e2] text-[#991b1b] hover:bg-[#ef4444] hover:text-white",
    };

    const sizes: Record<NonNullable<ButtonProps["size"]>, string> = {
      sm: "min-h-10 px-3.5 text-sm",
      md: "min-h-11 px-5 text-sm",
      lg: "min-h-13 px-7 text-base",
    };

    return (
      <button
        ref={ref}
        type={type}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
