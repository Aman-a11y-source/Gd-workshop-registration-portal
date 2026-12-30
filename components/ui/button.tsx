import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "cyan" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", type = "button", ...props }, ref) => {
    const base =
      "inline-flex items-center justify-center gap-2 rounded-xl font-semibold cursor-pointer select-none whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#00ffdf] focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

    const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
      primary: "mntc-btn-primary text-white",
      cyan: "bg-[#00ffdf] text-[#08070d] hover:bg-[#33ffe6] shadow-[0_0_24px_-6px_rgba(0,255,223,0.45)] active:scale-[0.985]",
      outline:
        "border border-white/14 bg-[#0c0b14]/80 text-[#f4f4f7] hover:border-[#00ffdf]/50 hover:bg-[#0e0d19]",
      ghost:
        "text-[#c7c9d4] hover:text-[#f4f4f7] hover:bg-white/6",
      danger:
        "bg-[#ef4444]/15 border border-[#ef4444]/35 text-[#fca5a5] hover:bg-[#ef4444]/25 hover:text-white",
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
