"use client";

import React, { useState } from "react";
import { Building2, Pause, Play } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** Subtle CSS-only marquee strip of target public & institutional sectors with WCAG 2.2.2 pause control. */
export function MarqueeStrip({
  label,
  items,
  locale = "tr",
}: {
  label: string;
  items: string[];
  locale?: Locale;
}) {
  const [isPaused, setIsPaused] = useState(false);
  const repeated = [...items, ...items];

  const skipLabel =
    locale === "tr" ? "Kurum şeridini atla" : "Skip institution strip";
  const pauseLabel = locale === "tr" ? "Duraklat" : "Pause";
  const playLabel = locale === "tr" ? "Oynat" : "Resume";

  return (
    <section
      aria-label={label}
      className={cn(
        "marquee-container relative overflow-hidden border-b border-slate-200/80 bg-[#FAFAFA] py-6",
        isPaused && "marquee-paused"
      )}
    >
      <a
        href="#hizmetler"
        className="sr-only focus:not-sr-only focus:absolute focus:left-6 focus:top-2 focus:z-20 focus:rounded-lg focus:bg-slate-900 focus:px-3 focus:py-1.5 focus:text-xs font-medium focus:text-white"
      >
        {skipLabel}
      </a>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 pb-3 md:px-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
          {label}
        </p>

        <button
          type="button"
          aria-pressed={isPaused}
          aria-label={isPaused ? playLabel : pauseLabel}
          onClick={() => setIsPaused((prev) => !prev)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
        >
          {isPaused ? (
            <Play className="h-3 w-3" aria-hidden={true} />
          ) : (
            <Pause className="h-3 w-3" aria-hidden={true} />
          )}
          <span>{isPaused ? playLabel : pauseLabel}</span>
        </button>
      </div>

      <div className="relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="animate-marquee flex shrink-0 items-center gap-10 pr-10">
          {repeated.map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              className="inline-flex shrink-0 items-center gap-2.5 text-sm font-medium tracking-tight text-slate-600"
            >
              <Building2
                className="h-4 w-4 text-slate-400"
                aria-hidden={true}
              />
              <span>{item}</span>
              <span
                aria-hidden="true"
                className="ml-6 h-1 w-1 rounded-full bg-slate-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
