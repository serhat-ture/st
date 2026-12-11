import React from "react";
import { cn } from "@/lib/utils";

interface BrandWordmarkProps {
  variant?: "light" | "dark";
  size?: "sm" | "md";
  className?: string;
}

/** Refined typographic NormTürk brand wordmark (NORM | TÜRK). */
export function BrandWordmark({
  variant = "light",
  size = "md",
  className,
}: BrandWordmarkProps) {
  const isDark = variant === "dark";

  return (
    <span
      className={cn(
        "inline-flex items-center tracking-[0.14em]",
        size === "sm" ? "gap-2 text-[14px]" : "gap-2.5 text-[16px]",
        isDark ? "text-white" : "text-slate-900",
        className
      )}
    >
      <span className="font-semibold">NORM</span>
      <span
        aria-hidden="true"
        className={cn(
          "w-[1.5px]",
          size === "sm" ? "h-3.5" : "h-4",
          isDark ? "bg-blue-400" : "bg-blue-900"
        )}
      />
      <span
        className={cn(
          "font-normal",
          isDark ? "text-slate-300" : "text-slate-600"
        )}
      >
        TÜRK
      </span>
    </span>
  );
}

