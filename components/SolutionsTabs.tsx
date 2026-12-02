"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import type { SiteDictionary } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

/** Accessible tabbed view matching institutional types to architectural outcomes. */
export function SolutionsTabs({
  solutions,
}: {
  solutions: SiteDictionary["solutions"];
}) {
  const [activeId, setActiveId] = useState(solutions.tabs[0].id);
  const activeTab =
    solutions.tabs.find((tab) => tab.id === activeId) ?? solutions.tabs[0];

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const delta = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex =
      (index + delta + solutions.tabs.length) % solutions.tabs.length;
    const nextTab = solutions.tabs[nextIndex];
    setActiveId(nextTab.id);
    document.getElementById(`solution-tab-${nextTab.id}`)?.focus();
  };

  return (
    <section
      id="cozumler"
      className="scroll-mt-20 border-t border-slate-200/80 bg-[#FAFAFA] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-900">
              {solutions.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 md:text-5xl">
              {solutions.title}
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-slate-500">
            {solutions.subtitle}
          </p>
        </div>

        {/* Accessible Tablist */}
        <div
          role="tablist"
          aria-label={solutions.eyebrow}
          className="mb-8 inline-flex flex-wrap gap-2 rounded-2xl border border-slate-200/90 bg-white p-1.5"
        >
          {solutions.tabs.map((tab, index) => {
            const isSelected = tab.id === activeId;
            return (
              <button
                key={tab.id}
                id={`solution-tab-${tab.id}`}
                role="tab"
                type="button"
                aria-selected={isSelected}
                aria-controls={`solution-panel-${tab.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveId(tab.id)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className={cn(
                  "rounded-xl px-4 py-2.5 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900",
                  isSelected
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Active Tabpanel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab.id}
            id={`solution-panel-${activeTab.id}`}
            role="tabpanel"
            aria-labelledby={`solution-tab-${activeTab.id}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
            className="rounded-3xl border border-slate-200/90 bg-white p-8 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.9)] md:p-12"
          >
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-slate-900 px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                    {activeTab.moduleCode}
                  </span>
                  <span className="rounded-full border border-blue-900/15 bg-blue-950/5 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-blue-900">
                    {activeTab.deliveryEstimate}
                  </span>
                </div>
                <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-blue-900">
                  {activeTab.eyebrow}
                </p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
                  {activeTab.headline}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-slate-500 md:text-base">
                  {activeTab.description}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {solutions.needsHeading}
                  </p>
                  <ul className="mt-4 space-y-3">
                    {activeTab.needs.map((need) => (
                      <li
                        key={need}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600"
                      >
                        <AlertCircle
                          className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                          aria-hidden={true}
                        />
                        <span>{need}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-slate-200/80 bg-slate-900 p-6 text-white">
                  <p className="text-xs font-semibold uppercase tracking-wider text-blue-300">
                    {solutions.outcomesHeading}
                  </p>
                  <ul className="mt-4 space-y-3">
                    {activeTab.outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                          aria-hidden={true}
                        />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

