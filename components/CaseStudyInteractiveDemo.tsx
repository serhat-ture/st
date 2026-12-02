"use client";

import React, { useMemo, useState } from "react";
import { Download, Printer, RotateCcw, Search, Sparkles, X } from "lucide-react";
import { CASE_DEMOS } from "@/lib/caseDemos";
import type { CaseStudyCopy, Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface CaseStudyInteractiveDemoProps {
  locale: Locale;
  variant: CaseStudyCopy["previewVariant"];
}

function escapeCsvCell(value: string | number): string {
  const str = String(value).replace(/"/g, '""');
  return `"${str}"`;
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
      <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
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

/** Zero-backend client-side interactive reference demo with instant search, CSV export, and A4 print support. */
export function CaseStudyInteractiveDemo({
  locale,
  variant,
}: CaseStudyInteractiveDemoProps) {
  const dict = CASE_DEMOS[locale];
  const [filterA, setFilterA] = useState(dict.allLabel);
  const [filterB, setFilterB] = useState(dict.allLabel);
  const [searchQuery, setSearchQuery] = useState("");

  const normalizedQuery = searchQuery.trim().toLocaleLowerCase(locale);
  const isFiltered =
    filterA !== dict.allLabel ||
    filterB !== dict.allLabel ||
    normalizedQuery.length > 0;

  const resetFilters = () => {
    setFilterA(dict.allLabel);
    setFilterB(dict.allLabel);
    setSearchQuery("");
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
      dict.employment.items.filter((item) => {
        const matchesFilters =
          (filterA === dict.allLabel || item.district === filterA) &&
          (filterB === dict.allLabel || item.sector === filterB);
        if (!matchesFilters) return false;
        if (!normalizedQuery) return true;
        return `${item.title} ${item.department} ${item.district} ${item.sector} ${item.workType}`
          .toLocaleLowerCase(locale)
          .includes(normalizedQuery);
      }),
    [dict.employment.items, dict.allLabel, filterA, filterB, normalizedQuery, locale]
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
      dict.nursery.items.filter((item) => {
        const matchesFilters =
          (filterA === dict.allLabel || item.district === filterA) &&
          (filterB === dict.allLabel || item.ageGroup === filterB);
        if (!matchesFilters) return false;
        if (!normalizedQuery) return true;
        return `${item.name} ${item.district} ${item.ageGroup} ${item.statusLabel}`
          .toLocaleLowerCase(locale)
          .includes(normalizedQuery);
      }),
    [dict.nursery.items, dict.allLabel, filterA, filterB, normalizedQuery, locale]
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
      dict.sports.items.filter((item) => {
        const matchesFilters =
          (filterA === dict.allLabel || item.discipline === filterA) &&
          (filterB === dict.allLabel || item.day === filterB);
        if (!matchesFilters) return false;
        if (!normalizedQuery) return true;
        return `${item.discipline} ${item.day} ${item.time} ${item.venue} ${item.ageRange} ${item.availability}`
          .toLocaleLowerCase(locale)
          .includes(normalizedQuery);
      }),
    [dict.sports.items, dict.allLabel, filterA, filterB, normalizedQuery, locale]
  );

  const budgetDirectorates = useMemo(
    () => Array.from(new Set(dict.budget.items.map((i) => i.directorate))),
    [dict.budget.items]
  );
  const budgetYears = useMemo(
    () => Array.from(new Set(dict.budget.items.map((i) => i.year))),
    [dict.budget.items]
  );
  const filteredBudget = useMemo(
    () =>
      dict.budget.items.filter((item) => {
        const matchesFilters =
          (filterA === dict.allLabel || item.directorate === filterA) &&
          (filterB === dict.allLabel || item.year === filterB);
        if (!matchesFilters) return false;
        if (!normalizedQuery) return true;
        return `${item.directorate} ${item.year} ${item.program} ${item.kpiSummary} ${item.statusLabel}`
          .toLocaleLowerCase(locale)
          .includes(normalizedQuery);
      }),
    [dict.budget.items, dict.allLabel, filterA, filterB, normalizedQuery, locale]
  );

  const museumGalleries = useMemo(
    () => Array.from(new Set(dict.museum.items.map((i) => i.gallery))),
    [dict.museum.items]
  );
  const museumFormats = useMemo(
    () => Array.from(new Set(dict.museum.items.map((i) => i.format))),
    [dict.museum.items]
  );
  const filteredMuseum = useMemo(
    () =>
      dict.museum.items.filter((item) => {
        const matchesFilters =
          (filterA === dict.allLabel || item.gallery === filterA) &&
          (filterB === dict.allLabel || item.format === filterB);
        if (!matchesFilters) return false;
        if (!normalizedQuery) return true;
        return `${item.gallery} ${item.era} ${item.title} ${item.format} ${item.audioDuration} ${item.accessibilityTag}`
          .toLocaleLowerCase(locale)
          .includes(normalizedQuery);
      }),
    [dict.museum.items, dict.allLabel, filterA, filterB, normalizedQuery, locale]
  );

  const heading =
    variant === "employment"
      ? dict.employment.heading
      : variant === "nursery"
      ? dict.nursery.heading
      : variant === "sports"
      ? dict.sports.heading
      : variant === "budget"
      ? dict.budget.heading
      : dict.museum.heading;

  const subtitle =
    variant === "employment"
      ? dict.employment.subtitle
      : variant === "nursery"
      ? dict.nursery.subtitle
      : variant === "sports"
      ? dict.sports.subtitle
      : variant === "budget"
      ? dict.budget.subtitle
      : dict.museum.subtitle;

  const resultCount =
    variant === "employment"
      ? filteredEmployment.length
      : variant === "nursery"
      ? filteredNursery.length
      : variant === "sports"
      ? filteredSports.length
      : variant === "budget"
      ? filteredBudget.length
      : filteredMuseum.length;

  const handleExportCsv = () => {
    let headers: string[] = [];
    let rows: (string | number)[][] = [];

    if (variant === "employment") {
      headers =
        locale === "tr"
          ? ["Pozisyon", "Birim", "İlçe", "Sektör", "Çalışma Türü"]
          : ["Role", "Department", "District", "Sector", "Work Type"];
      rows = filteredEmployment.map((r) => [
        r.title,
        r.department,
        r.district,
        r.sector,
        r.workType,
      ]);
    } else if (variant === "nursery") {
      headers =
        locale === "tr"
          ? ["Şube", "Bölge", "Yaş Grubu", "Durum", "Kontenjan"]
          : ["Branch", "District", "Age Group", "Status", "Capacity"];
      rows = filteredNursery.map((b) => [
        b.name,
        b.district,
        b.ageGroup,
        b.statusLabel,
        b.capacityLabel,
      ]);
    } else if (variant === "sports") {
      headers =
        locale === "tr"
          ? ["Branş", "Gün", "Saat", "Tesis", "Yaş Aralığı", "Durum"]
          : ["Discipline", "Day", "Time", "Venue", "Age Range", "Status"];
      rows = filteredSports.map((s) => [
        s.discipline,
        s.day,
        s.time,
        s.venue,
        s.ageRange,
        s.availability,
      ]);
    } else if (variant === "budget") {
      headers =
        locale === "tr"
          ? ["Müdürlük", "Yıl", "Program", "Bütçe", "Gerçekleşme (%)", "Hedef Özeti", "Durum"]
          : ["Directorate", "Year", "Program", "Allocated", "Execution (%)", "KPI Summary", "Status"];
      rows = filteredBudget.map((b) => [
        b.directorate,
        b.year,
        b.program,
        b.allocatedLabel,
        b.executionPercent,
        b.kpiSummary,
        b.statusLabel,
      ]);
    } else {
      headers =
        locale === "tr"
          ? ["Galeri", "Dönem", "Sergi Başlığı", "Deneyim Türü", "Sesli Rehber", "Erişilebilirlik"]
          : ["Gallery", "Era", "Exhibit Title", "Format", "Audio Guide", "Accessibility"];
      rows = filteredMuseum.map((m) => [
        m.gallery,
        m.era,
        m.title,
        m.format,
        m.audioDuration,
        m.accessibilityTag,
      ]);
    }

    // UTF-8 BOM ensures Turkish diacritics display properly in Microsoft Excel.
    const csvContent =
      "\uFEFF" +
      [headers, ...rows]
        .map((row) => row.map(escapeCsvCell).join(","))
        .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `normturk-${variant}-${locale}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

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
            <p className="mt-1.5 text-sm text-slate-600">{subtitle}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span
              aria-live="polite"
              className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700 tabular-nums"
            >
              {resultCount} {dict.resultsSuffix}
            </span>
            <button
              type="button"
              onClick={handleExportCsv}
              disabled={resultCount === 0}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-40 print:hidden"
            >
              <Download className="h-3.5 w-3.5" aria-hidden={true} />
              <span>{dict.exportCsvLabel}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 print:hidden"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden={true} />
              <span>{dict.printTableLabel}</span>
            </button>
            {isFiltered && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900 print:hidden"
              >
                <RotateCcw className="h-3 w-3" aria-hidden={true} />
                <span>{dict.resetLabel}</span>
              </button>
            )}
          </div>
        </div>

        {/* Instant Natural-Language Search + Filter Controls */}
        <div className="mt-6 space-y-3.5 rounded-2xl border border-slate-200/80 bg-[#FAFAFA] p-4 print:hidden">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden={true}
            />
            <input
              id="case-demo-search"
              name="case-demo-search"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder={dict.searchPlaceholder}
              aria-label={dict.searchAriaLabel}
              className="h-10 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/15 [&::-webkit-search-cancel-button]:appearance-none"
            />
            {searchQuery.length > 0 && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label={dict.resetLabel}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:text-slate-700"
              >
                <X className="h-3.5 w-3.5" aria-hidden={true} />
              </button>
            )}
          </div>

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

          {variant === "budget" && (
            <>
              <FilterRow
                label={dict.budget.directorateFilterLabel}
                options={budgetDirectorates}
                selected={filterA}
                allLabel={dict.allLabel}
                onChange={setFilterA}
              />
              <FilterRow
                label={dict.budget.yearFilterLabel}
                options={budgetYears}
                selected={filterB}
                allLabel={dict.allLabel}
                onChange={setFilterB}
              />
            </>
          )}

          {variant === "museum" && (
            <>
              <FilterRow
                label={dict.museum.galleryFilterLabel}
                options={museumGalleries}
                selected={filterA}
                allLabel={dict.allLabel}
                onChange={setFilterA}
              />
              <FilterRow
                label={dict.museum.formatFilterLabel}
                options={museumFormats}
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
            <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 p-8 text-center text-sm text-slate-600">
              <p>{dict.emptyState}</p>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden={true} />
                <span>{dict.resetLabel}</span>
              </button>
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
                          ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
                          : branch.status === "limited"
                          ? "border border-amber-200 bg-amber-50 text-amber-800"
                          : "border border-slate-200 bg-slate-100 text-slate-600"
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
          ) : variant === "sports" ? (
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
          ) : variant === "budget" ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {filteredBudget.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold text-blue-900">
                        {item.directorate} · {item.year}
                      </span>
                      <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                        {item.statusLabel}
                      </span>
                    </div>
                    <h3 className="mt-2 text-base font-semibold tracking-tight text-slate-900">
                      {item.program}
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-600">
                      {item.kpiSummary}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-slate-100 pt-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-900">
                        {item.allocatedLabel}
                      </span>
                      <span className="font-mono font-semibold text-blue-900">
                        {dict.budget.executionLabel}:{" "}
                        {locale === "tr"
                          ? `%${item.executionPercent}`
                          : `${item.executionPercent}%`}
                      </span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-slate-900 to-blue-800"
                        style={{ width: `${item.executionPercent}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {filteredMuseum.map((exhibit) => (
                <div
                  key={exhibit.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold text-amber-800">
                        {exhibit.gallery} · {exhibit.era}
                      </span>
                      <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                        {exhibit.format}
                      </span>
                    </div>
                    <h3 className="mt-2 text-base font-semibold tracking-tight text-slate-900">
                      {exhibit.title}
                    </h3>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs">
                    <span className="font-mono font-medium text-slate-700">
                      {exhibit.audioDuration}
                    </span>
                    <span className="rounded-md border border-blue-900/15 bg-blue-950/5 px-2 py-0.5 text-[11px] font-semibold text-blue-900">
                      {exhibit.accessibilityTag}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
