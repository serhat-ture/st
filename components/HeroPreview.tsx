"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Lock, ShieldCheck, Zap } from "lucide-react";
import type { SiteDictionary } from "@/lib/i18n";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

/** Architectural browser-framed preview rendered alongside the Hero copy. */
export function HeroPreview({
  preview,
}: {
  preview: SiteDictionary["hero"]["preview"];
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.18, ease: EASE_OUT_EXPO }}
      className="relative"
    >
      {/* Subtle Midnight Blue ambient aura behind frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-[32px] bg-gradient-to-br from-blue-900/[0.08] via-slate-300/20 to-transparent blur-2xl"
      />

      <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-[0_24px_60px_-20px_rgba(15,23,42,0.16)]">
        {/* Browser Chrome Bar */}
        <div className="flex items-center justify-between border-b border-slate-200/80 bg-slate-50/90 px-4 py-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          </div>

          <div className="flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white px-3 py-1 text-[11px] font-medium text-slate-500">
            <Lock className="h-3 w-3 text-blue-900" aria-hidden={true} />
            <span>{preview.browserUrl}</span>
          </div>

          <span className="hidden items-center gap-1.5 rounded-full bg-blue-950/5 px-2.5 py-0.5 text-[10px] font-semibold text-blue-900 sm:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
            {preview.statusBadge}
          </span>
        </div>

        {/* Showcase Image */}
        <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
          <Image
            src="/st/images/case-employment.webp"
            alt={preview.caption}
            width={960}
            height={720}
            priority
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent"
          />
          <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-end justify-between gap-2">
            <span className="rounded-lg border border-white/20 bg-slate-950/70 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
              {preview.caption}
            </span>
          </div>
        </div>

        {/* Bottom Architectural Telemetry Strip */}
        <div className="grid grid-cols-2 divide-x divide-slate-200/80 border-t border-slate-200/80 bg-white">
          <div className="flex items-center gap-3 p-4">
            <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-blue-900">
              <Zap className="h-4 w-4" aria-hidden={true} />
            </div>
            <div>
              <p className="text-[11px] text-slate-400">{preview.cwvLabel}</p>
              <p className="text-sm font-semibold tracking-tight text-slate-900">
                {preview.cwvScore}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4">
            <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-blue-900">
              <ShieldCheck className="h-4 w-4" aria-hidden={true} />
            </div>
            <div>
              <p className="text-[11px] text-slate-400">{preview.kvkkLabel}</p>
              <p className="text-sm font-semibold tracking-tight text-slate-900">
                {preview.kvkkStatus}
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

