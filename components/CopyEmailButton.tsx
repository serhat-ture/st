"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { DICTIONARY, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const EMAIL_ADDRESS = "info@normturk.dev";

interface CopyEmailButtonProps {
  locale: Locale;
  variant?: "dark" | "light";
  className?: string;
}

/** Copies the corporate contact email to the clipboard with accessible status feedback. */
export function CopyEmailButton({
  locale,
  variant = "dark",
  className,
}: CopyEmailButtonProps) {
  const { copyEmailLabel, copiedEmailLabel, copyEmailAriaLabel } =
    DICTIONARY[locale].common;
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(EMAIL_ADDRESS);
      } else {
        const helper = document.createElement("textarea");
        helper.value = EMAIL_ADDRESS;
        helper.setAttribute("readonly", "");
        helper.style.position = "absolute";
        helper.style.left = "-9999px";
        document.body.appendChild(helper);
        helper.select();
        document.execCommand("copy");
        document.body.removeChild(helper);
      }

      setCopied(true);
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2200);
    } catch {
      // Silently ignore clipboard denial; mailto link remains available beside it.
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copyEmailAriaLabel}
      className={cn(
        "inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        variant === "dark"
          ? "border-slate-700 bg-slate-900/80 text-slate-200 hover:border-slate-500 hover:bg-slate-800 hover:text-white focus-visible:ring-white focus-visible:ring-offset-slate-950"
          : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 focus-visible:ring-slate-900 focus-visible:ring-offset-white",
        copied &&
          (variant === "dark"
            ? "border-emerald-500/60 text-emerald-300"
            : "border-emerald-600/50 text-emerald-700"),
        className
      )}
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 shrink-0" aria-hidden={true} />
      ) : (
        <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden={true} />
      )}
      <span aria-live="polite">
        {copied ? copiedEmailLabel : copyEmailLabel}
      </span>
    </button>
  );
}

