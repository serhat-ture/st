"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import type { SiteDictionary } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const EASE_UI: [number, number, number, number] = [0.2, 0.8, 0.2, 1];

/** Accessible tabbed showcase matching institutional types to architectural outcomes. */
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
      className="scroll-mt-20 bg-[#F8FAFC] py-24 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-blue-900">
              {solutions.eyebrow}
            </p>
            <h2 className="mt-2.5 text-3xl font-medium tracking-tight text-slate-900 md:text-5xl">
              {solutions.title}
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-slate-600">
            {solutions.subtitle}
          </p>
        </div>

        {/* Accessible Tablist with sliding transform indicator */}
        <div
          role="tablist"
          aria-label={solutions.eyebrow}
          className="mb-8 inline-flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-white p-1.5"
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
                  "relative rounded-lg px-4 py-2.5 text-sm font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-900",
                  isSelected
                    ? "text-white"
                    : "text-slate-600 hover:text-slate-900"
                )}
              >
                {isSelected && (
                  <motion.span
                    layoutId="solution-tab-indicator"
                    transition={{ duration: 0.24, ease: EASE_UI }}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-lg bg-slate-900"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Single-layer Active Tabpanel (no nested card-in-card clutter) */}
        <div
          id={`solution-panel-${activeTab.id}`}
          role="tabpanel"
          aria-labelledby={`solution-tab-${activeTab.id}`}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="border-b border-slate-200 p-8 lg:col-span-5 lg:border-b-0 lg:border-r md:p-10">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-md bg-slate-900 px-2.5 py-1 font-mono text-[13px] font-medium text-white">
                  {activeTab.moduleCode}
                </span>
                <span className="rounded-md border border-blue-900/15 bg-blue-950/5 px-2.5 py-1 font-mono text-[13px] font-medium text-blue-900">
                  {activeTab.deliveryEstimate}
                </span>
              </div>
              <p className="mt-5 text-[13px] font-medium text-blue-900">
                {activeTab.eyebrow}
              </p>
              <h3 className="mt-2 text-2xl font-medium tracking-tight text-slate-900 md:text-3xl">
                {activeTab.headline}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {activeTab.description}
              </p>
            </div>

            <div className="grid grid-cols-1 divide-y divide-slate-200 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:col-span-7">
              <div className="p-8 md:p-10">
                <p className="text-[13px] font-medium text-slate-500">
                  {solutions.needsHeading}
                </p>
                <ul className="mt-5 space-y-3.5">
                  {activeTab.needs.map((need) => (
                    <li
                      key={need}
                      className="flex items-start gap-2.5 text-base leading-relaxed text-slate-700"
                    >
                      <AlertCircle
                        className="mt-1 h-4 w-4 shrink-0 text-slate-400"
                        aria-hidden={true}
                      />
                      <span>{need}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-slate-950 p-8 text-white md:p-10">
                <p className="text-[13px] font-medium text-blue-300">
                  {solutions.outcomesHeading}
                </p>
                <ul className="mt-5 space-y-3.5">
                  {activeTab.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-2.5 text-base leading-relaxed text-slate-200"
                    >
                      <CheckCircle2
                        className="mt-1 h-4 w-4 shrink-0 text-blue-400"
                        aria-hidden={true}
                      />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
