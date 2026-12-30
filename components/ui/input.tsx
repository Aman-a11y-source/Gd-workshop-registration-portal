import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type = "text", ...props }, ref) => (
  <input
    ref={ref}
    type={type}
    className={cn(
      "min-h-12 w-full rounded-xl border border-white/12 bg-[#07060b] px-4 text-base text-[#f4f4f7] placeholder:text-[#6a7282] transition-colors duration-200 hover:border-white/22 focus:border-[#00ffdf]/70 focus:outline-none focus:ring-2 focus:ring-[#00ffdf]/25 disabled:cursor-not-allowed disabled:opacity-60",
      className
    )}
    {...props}
  />
));
Input.displayName = "Input";
