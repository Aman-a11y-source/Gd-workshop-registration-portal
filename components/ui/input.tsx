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
      "min-h-12 w-full rounded-xl border-2 border-[#111115] bg-white px-4 text-base font-medium text-[#111115] placeholder:text-[#71707c] transition-shadow duration-150 focus:outline-none focus:shadow-[3px_3px_0_#38e57c] disabled:cursor-not-allowed disabled:bg-[#ede7d6] disabled:opacity-70",
      className
    )}
    {...props}
  />
));
Input.displayName = "Input";
