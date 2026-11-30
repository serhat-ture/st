"use client";

import React from "react";
import { Building2 } from "lucide-react";

/** Subtle CSS-only marquee strip of target public & institutional sectors. */
export function MarqueeStrip({
  label,
  items,
}: {
  label: string;
  items: string[];
}) {
  const repeated = [...items, ...items];

  return (
    <section
      aria-label={label}
      className="marquee-container overflow-hidden border-b border-slate-200/80 bg-[#FAFAFA] py-6"
    >
      <div className="mx-auto max-w-7xl px-6 pb-3 md:px-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
          {label}
        </p>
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

