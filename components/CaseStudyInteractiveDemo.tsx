"use client";

import React, { useMemo, useState } from "react";
import { RotateCcw, Sparkles } from "lucide-react";
import { CASE_DEMOS } from "@/lib/caseDemos";
import type { CaseStudyCopy, Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface CaseStudyInteractiveDemoProps {
  locale: Locale;
  variant: CaseStudyCopy["previewVariant"];
}

function FilterRow({
  label,
  options,
  selected,
  allLabel,
  onChange,
}: {
  label: string;
  options: string[];
  selected: string;
  allLabel: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
        {label}:
      </span>
      {[allLabel, ...options].map((option) => {
        const isActive = selected === option;
        return (
          <button
            key={option}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(option)}
            className={cn(
              "rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900",
              isActive
                ? "border-slate-900 bg-slate-900 text-white"
                : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
            )}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}

/** Zero-backend client-side interactive reference demo embedded in each case study detail page. */
export function CaseStudyInteractiveDemo({
  locale,
  variant,
}: CaseStudyInteractiveDemoProps) {
  const dict = CASE_DEMOS[locale];
  const [filterA, setFilterA] = useState(dict.allLabel);
  const [filterB, setFilterB] = useState(dict.allLabel);

  const isFiltered = filterA !== dict.allLabel || filterB !== dict.allLabel;

  const resetFilters = () => {
    setFilterA(dict.allLabel);
    setFilterB(dict.allLabel);
  };

  const employmentDistricts = useMemo(
    () => Array.from(new Set(dict.employment.items.map((i) => i.district))),
    [dict.employment.items]
  );
  const employmentSectors = useMemo(
    () => Array.from(new Set(dict.employment.items.map((i) => i.sector))),
    [dict.employment.items]
  );
  const filteredEmployment = useMemo(
    () =>
      dict.employment.items.filter(
        (item) =>
          (filterA === dict.allLabel || item.district === filterA) &&
          (filterB === dict.allLabel || item.sector === filterB)
      ),
    [dict.employment.items, dict.allLabel, filterA, filterB]
  );

  const nurseryDistricts = useMemo(
    () => Array.from(new Set(dict.nursery.items.map((i) => i.district))),
    [dict.nursery.items]
  );
  const nurseryAges = useMemo(
    () => Array.from(new Set(dict.nursery.items.map((i) => i.ageGroup))),
    [dict.nursery.items]
  );
  const filteredNursery = useMemo(
    () =>
      dict.nursery.items.filter(
        (item) =>
          (filterA === dict.allLabel || item.district === filterA) &&
          (filterB === dict.allLabel || item.ageGroup === filterB)
      ),
    [dict.nursery.items, dict.allLabel, filterA, filterB]
  );

  const sportsDisciplines = useMemo(
    () => Array.from(new Set(dict.sports.items.map((i) => i.discipline))),
    [dict.sports.items]
  );
  const sportsDays = useMemo(
    () => Array.from(new Set(dict.sports.items.map((i) => i.day))),
    [dict.sports.items]
  );
  const filteredSports = useMemo(
    () =>
      dict.sports.items.filter(
        (item) =>
          (filterA === dict.allLabel || item.discipline === filterA) &&
          (filterB === dict.allLabel || item.day === filterB)
      ),
    [dict.sports.items, dict.allLabel, filterA, filterB]
  );

  const heading =
    variant === "employment"
      ? dict.employment.heading
      : variant === "nursery"
      ? dict.nursery.heading
      : dict.sports.heading;

  const subtitle =
    variant === "employment"
      ? dict.employment.subtitle
      : variant === "nursery"
      ? dict.nursery.subtitle
      : dict.sports.subtitle;

  const resultCount =
    variant === "employment"
      ? filteredEmployment.length
      : variant === "nursery"
      ? filteredNursery.length
      : filteredSports.length;

  return (
    <section className="mt-14 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_18px_48px_-24px_rgba(15,23,42,0.14)]">
      {/* Top Interactive Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-950 px-6 py-4 text-white">
        <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide">
          <Sparkles className="h-3.5 w-3.5 text-blue-400" aria-hidden={true} />
          <span>{dict.liveBadge}</span>
        </div>
        <span className="font-mono text-[11px] text-slate-300">
          {dict.latencyTag}
        </span>
      </div>

      <div className="p-6 md:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-6 md:flex-row md:items-end">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-slate-900 md:text-2xl">
              {heading}
            </h2>
            <p className="mt-1.5 text-sm text-slate-500">{subtitle}</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700 tabular-nums">
              {resultCount} {dict.resultsSuffix}
            </span>
            {isFiltered && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900"
              >
                <RotateCcw className="h-3 w-3" aria-hidden={true} />
                <span>{dict.resetLabel}</span>
              </button>
            )}
          </div>
        </div>

        {/* Filter Controls */}
        <div className="mt-6 space-y-3 rounded-2xl border border-slate-200/80 bg-[#FAFAFA] p-4">
          {variant === "employment" && (
            <>
              <FilterRow
                label={dict.employment.districtFilterLabel}
                options={employmentDistricts}
                selected={filterA}
                allLabel={dict.allLabel}
                onChange={setFilterA}
              />
              <FilterRow
                label={dict.employment.sectorFilterLabel}
                options={employmentSectors}
                selected={filterB}
                allLabel={dict.allLabel}
                onChange={setFilterB}
              />
            </>
          )}

          {variant === "nursery" && (
            <>
              <FilterRow
                label={dict.nursery.districtFilterLabel}
                options={nurseryDistricts}
                selected={filterA}
                allLabel={dict.allLabel}
                onChange={setFilterA}
              />
              <FilterRow
                label={dict.nursery.ageFilterLabel}
                options={nurseryAges}
                selected={filterB}
                allLabel={dict.allLabel}
                onChange={setFilterB}
              />
            </>
          )}

          {variant === "sports" && (
            <>
              <FilterRow
                label={dict.sports.disciplineFilterLabel}
                options={sportsDisciplines}
                selected={filterA}
                allLabel={dict.allLabel}
                onChange={setFilterA}
              />
              <FilterRow
                label={dict.sports.dayFilterLabel}
                options={sportsDays}
                selected={filterB}
                allLabel={dict.allLabel}
                onChange={setFilterB}
              />
            </>
          )}
        </div>

        {/* Live Filtered Results */}
        <div className="mt-6">
          {resultCount === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 p-8 text-center text-sm text-slate-500">
              {dict.emptyState}
            </div>
          ) : variant === "employment" ? (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {filteredEmployment.map((role) => (
                <div
                  key={role.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 transition-colors hover:border-slate-300"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-900">
                        {role.sector}
                      </span>
                      <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                        {role.workType}
                      </span>
                    </div>
                    <h3 className="mt-2 text-base font-semibold tracking-tight text-slate-900">
                      {role.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      {role.department} · {role.district}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : variant === "nursery" ? (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {filteredNursery.map((branch) => (
                <div
                  key={branch.id}
                  className="rounded-2xl border border-slate-200/90 bg-white p-5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-base font-semibold tracking-tight text-slate-900">
                        {branch.name}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500">
                        {branch.district} · {branch.ageGroup}
                      </p>
                    </div>
                    <span
                      className={cn(
                        "shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                        branch.status === "open"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : branch.status === "limited"
                          ? "bg-amber-50 text-amber-800 border border-amber-200"
                          : "bg-slate-100 text-slate-600 border border-slate-200"
                      )}
                    >
                      {branch.statusLabel}
                    </span>
                  </div>
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-[11px] font-medium text-slate-500">
                      <span>{branch.ageGroup}</span>
                      <span className="font-mono text-slate-700">
                        {branch.capacityLabel}
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-slate-900"
                        style={{ width: `${branch.fillPercent}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="divide-y divide-slate-200/80 overflow-hidden rounded-2xl border border-slate-200/90 bg-white">
              {filteredSports.map((session) => (
                <div
                  key={session.id}
                  className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-slate-900 px-2 py-0.5 text-[11px] font-semibold text-white">
                        {session.discipline}
                      </span>
                      <span className="text-sm font-semibold text-slate-900">
                        {session.day} · {session.time}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500">
                      {session.venue} · {session.ageRange}
                    </p>
                  </div>
                  <span className="w-fit rounded-full border border-blue-900/15 bg-blue-950/5 px-3 py-1 text-[11px] font-semibold text-blue-900">
                    {session.availability}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

