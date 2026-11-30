"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  GraduationCap,
  Lock,
  ShieldCheck,
  Trophy,
  Zap,
} from "lucide-react";
import type { Locale, SiteDictionary } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

type SectorKey = "employment" | "nursery" | "sports";

interface PreviewSector {
  id: SectorKey;
  slug: string;
  label: string;
  url: string;
  headline: string;
  metricBadge: string;
  rows: { primary: string; secondary: string; pill: string }[];
}

const PREVIEW_SECTORS: Record<Locale, PreviewSector[]> = {
  tr: [
    {
      id: "employment",
      slug: "belediye-istihdam",
      label: "İstihdam",
      url: "istihdam.belediye.gov.tr",
      headline: "Aktif Kurumsal İlan Vitrini",
      metricBadge: "0.8ms Filtre",
      rows: [
        {
          primary: "Ağ & Sistem Uzmanı",
          secondary: "Çankaya · Bilişim",
          pill: "Tam Zamanlı",
        },
        {
          primary: "CNC Otomasyon Operatörü",
          secondary: "Yenimahalle · Sanayi",
          pill: "Aktif",
        },
        {
          primary: "Ön Yüz Geliştirici",
          secondary: "Akıllı Kent Ofisi",
          pill: "Hibrit",
        },
      ],
    },
    {
      id: "nursery",
      slug: "kres-akademi-agi",
      label: "Kreş Ağı",
      url: "kres.belediye.gov.tr",
      headline: "Şube & Kontenjan Rehberi",
      metricBadge: "Canlı Durum",
      rows: [
        {
          primary: "Atatürk Orman Yerleşkesi",
          secondary: "Yenimahalle · 3–4 Yaş",
          pill: "14 / 20 Açık",
        },
        {
          primary: "Ayrancı Çocuk Akademisi",
          secondary: "Çankaya · 4–5 Yaş",
          pill: "Son 2 Yer",
        },
        {
          primary: "Eryaman Gündüz Bakımevi",
          secondary: "Etimesgut · 5–6 Yaş",
          pill: "12 / 20 Açık",
        },
      ],
    },
    {
      id: "sports",
      slug: "spor-kompleksi-portali",
      label: "Spor Portalı",
      url: "spor.belediye.gov.tr",
      headline: "Branş & Tesis Programı",
      metricBadge: "Çift Dilli",
      rows: [
        {
          primary: "Yüzme · Olimpik Havuz",
          secondary: "Pazartesi · 17:00",
          pill: "Kayıt Açık",
        },
        {
          primary: "Basketbol · Parke A",
          secondary: "Cumartesi · Altyapı",
          pill: "Seçme Açık",
        },
        {
          primary: "Atletizm · Kapalı Pist",
          secondary: "Çarşamba · 16:30",
          pill: "Son 4 Yer",
        },
      ],
    },
  ],
  en: [
    {
      id: "employment",
      slug: "belediye-istihdam",
      label: "Careers",
      url: "careers.municipality.gov",
      headline: "Live Public Career Board",
      metricBadge: "0.8ms Filter",
      rows: [
        {
          primary: "Network & Systems Specialist",
          secondary: "Central · IT Affiliate",
          pill: "Full-Time",
        },
        {
          primary: "CNC Automation Operator",
          secondary: "North Zone · Industry",
          pill: "Open",
        },
        {
          primary: "Frontend Interface Engineer",
          secondary: "Smart City Office",
          pill: "Hybrid",
        },
      ],
    },
    {
      id: "nursery",
      slug: "kres-akademi-agi",
      label: "Daycare",
      url: "daycare.municipality.gov",
      headline: "Branch & Quota Directory",
      metricBadge: "Real-Time",
      rows: [
        {
          primary: "Park Campus Daycare",
          secondary: "North Zone · Ages 3–4",
          pill: "14 / 20 Open",
        },
        {
          primary: "Central Children’s Academy",
          secondary: "Central · Ages 4–5",
          pill: "2 Seats Left",
        },
        {
          primary: "Westside Early Learning",
          secondary: "West · Ages 5–6",
          pill: "12 / 20 Open",
        },
      ],
    },
    {
      id: "sports",
      slug: "spor-kompleksi-portali",
      label: "Sports",
      url: "sports.municipality.gov",
      headline: "Venue & Discipline Schedule",
      metricBadge: "Bilingual",
      rows: [
        {
          primary: "Swimming · Olympic Pool",
          secondary: "Monday · 17:00",
          pill: "Open",
        },
        {
          primary: "Basketball · Court A",
          secondary: "Saturday · Tryouts",
          pill: "Tryouts Open",
        },
        {
          primary: "Athletics · Indoor Track",
          secondary: "Wednesday · 16:30",
          pill: "4 Spots Left",
        },
      ],
    },
  ],
};

const SECTOR_ICONS: Record<
  SectorKey,
  React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>
> = {
  employment: Briefcase,
  nursery: GraduationCap,
  sports: Trophy,
};

/** Interactive 3-sector browser preview showcasing NormTürk institutional interfaces. */
export function HeroPreview({
  locale,
  preview,
}: {
  locale: Locale;
  preview: SiteDictionary["hero"]["preview"];
}) {
  const sectors = PREVIEW_SECTORS[locale];
  const [activeId, setActiveId] = useState<SectorKey>("employment");
  const activeSector = sectors.find((s) => s.id === activeId) ?? sectors[0];

  const demoHref =
    locale === "tr"
      ? `/vaka/${activeSector.slug}`
      : `/en/case/${activeSector.slug}`;

  const demoCtaLabel =
    locale === "tr" ? "Canlı Demoyu Aç" : "Open Live Demo";

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const delta = event.key === "ArrowRight" ? 1 : -1;
    const next = sectors[(index + delta + sectors.length) % sectors.length];
    setActiveId(next.id);
    document.getElementById(`hero-preview-tab-${next.id}`)?.focus();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.16, ease: EASE_OUT_EXPO }}
      className="relative"
    >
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

          <div className="flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white px-3 py-1 font-mono text-[11px] font-medium text-slate-500">
            <Lock className="h-3 w-3 text-blue-900" aria-hidden={true} />
            <span>{activeSector.url}</span>
          </div>

          <span className="hidden items-center gap-1.5 rounded-full bg-blue-950/5 px-2.5 py-0.5 text-[10px] font-semibold text-blue-900 sm:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
            {preview.statusBadge}
          </span>
        </div>

        {/* 3-Sector Interactive Tab Bar */}
        <div
          role="tablist"
          aria-label={preview.caption}
          className="grid grid-cols-3 gap-1 border-b border-slate-200/80 bg-slate-50/60 p-1.5"
        >
          {sectors.map((sector, index) => {
            const Icon = SECTOR_ICONS[sector.id];
            const isSelected = sector.id === activeId;
            return (
              <button
                key={sector.id}
                id={`hero-preview-tab-${sector.id}`}
                role="tab"
                type="button"
                aria-selected={isSelected}
                aria-controls={`hero-preview-panel-${sector.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveId(sector.id)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className={cn(
                  "inline-flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900",
                  isSelected
                    ? "bg-slate-900 text-white shadow-xs"
                    : "text-slate-600 hover:bg-white hover:text-slate-900"
                )}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden={true} />
                <span>{sector.label}</span>
              </button>
            );
          })}
        </div>

        {/* Live Interface Preview Panel */}
        <div className="bg-gradient-to-b from-white to-slate-50/70 p-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSector.id}
              id={`hero-preview-panel-${activeSector.id}`}
              role="tabpanel"
              aria-labelledby={`hero-preview-tab-${activeSector.id}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
            >
              <div className="mb-3.5 flex items-center justify-between gap-2">
                <p className="text-xs font-semibold tracking-tight text-slate-900">
                  {activeSector.headline}
                </p>
                <span className="rounded-md border border-blue-900/15 bg-blue-950/5 px-2 py-0.5 font-mono text-[10px] font-semibold text-blue-900">
                  {activeSector.metricBadge}
                </span>
              </div>

              <div className="space-y-2">
                {activeSector.rows.map((row) => (
                  <div
                    key={row.primary}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-slate-900">
                        {row.primary}
                      </p>
                      <p className="truncate text-[11px] text-slate-500">
                        {row.secondary}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[10px] font-semibold text-slate-700">
                      {row.pill}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-end">
                <Link
                  href={demoHref}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-900 transition-colors hover:text-slate-900"
                >
                  <span>{demoCtaLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden={true} />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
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
