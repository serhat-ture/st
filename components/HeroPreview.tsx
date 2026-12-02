"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  Building2,
  GraduationCap,
  Lock,
  ShieldCheck,
  Trophy,
  User,
  Zap,
} from "lucide-react";
import type { Locale, SiteDictionary } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

type SectorKey = "employment" | "nursery" | "sports";
type PersonaView = "citizen" | "staff";

interface PreviewRow {
  primary: string;
  secondary: string;
  pill: string;
  refCode?: string;
}

interface PreviewSector {
  id: SectorKey;
  slug: string;
  label: string;
  url: string;
  staffUrl: string;
  citizenHeadline: string;
  staffHeadline: string;
  metricBadge: string;
  staffBadge: string;
  citizenRows: PreviewRow[];
  staffRows: PreviewRow[];
}

const PREVIEW_SECTORS: Record<Locale, PreviewSector[]> = {
  tr: [
    {
      id: "employment",
      slug: "belediye-istihdam",
      label: "İstihdam",
      url: "istihdam.belediye.gov.tr",
      staffUrl: "panel.istihdam.belediye.gov.tr",
      citizenHeadline: "Aktif Kurumsal İlan Vitrini",
      staffHeadline: "İlan Yayın & Denetim Kuyruğu",
      metricBadge: "0.8ms Filtre",
      staffBadge: "Sürüm Kontrollü",
      citizenRows: [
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
      staffRows: [
        {
          refCode: "NT-IST-041",
          primary: "Ağ & Sistem Uzmanı",
          secondary: "Bilgi İşlem Dairesi · 14 Gün Kaldı",
          pill: "Yayında",
        },
        {
          refCode: "NT-IST-042",
          primary: "CNC Otomasyon Operatörü",
          secondary: "Sanayi İş Birliği · WCAG Onaylı",
          pill: "Yayında",
        },
        {
          refCode: "NT-IST-043",
          primary: "Okul Öncesi Eğitim Uzmanı",
          secondary: "Sosyal Hizmetler · Ön İnceleme",
          pill: "Onay Bekliyor",
        },
      ],
    },
    {
      id: "nursery",
      slug: "kres-akademi-agi",
      label: "Kreş Ağı",
      url: "kres.belediye.gov.tr",
      staffUrl: "panel.kres.belediye.gov.tr",
      citizenHeadline: "Şube & Kontenjan Rehberi",
      staffHeadline: "Şube Doluluk & Dönem Kontrolü",
      metricBadge: "Canlı Durum",
      staffBadge: "Merkezi Takip",
      citizenRows: [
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
      staffRows: [
        {
          refCode: "KR-YNM-01",
          primary: "Atatürk Orman Yerleşkesi",
          secondary: "Doluluk %70 · Son Güncelleme 09:15",
          pill: "Açık",
        },
        {
          refCode: "KR-CNK-02",
          primary: "Ayrancı Çocuk Akademisi",
          secondary: "Doluluk %90 · Yedek Liste Hazır",
          pill: "Kritik Eşiğe Yakın",
        },
        {
          refCode: "KR-ETM-03",
          primary: "Eryaman Gündüz Bakımevi",
          secondary: "Doluluk %60 · Evrak Rehberi Güncel",
          pill: "Açık",
        },
      ],
    },
    {
      id: "sports",
      slug: "spor-kompleksi-portali",
      label: "Spor Portalı",
      url: "spor.belediye.gov.tr",
      staffUrl: "panel.spor.belediye.gov.tr",
      citizenHeadline: "Branş & Tesis Programı",
      staffHeadline: "Salon & Seans Yayın Programı",
      metricBadge: "Çift Dilli",
      staffBadge: "TR / EN Senkron",
      citizenRows: [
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
      staffRows: [
        {
          refCode: "SP-HVZ-11",
          primary: "Olimpik Havuz · Kulvar 1–4",
          secondary: "8–12 Yaş · Antrenör Atandı",
          pill: "Onaylandı",
        },
        {
          refCode: "SP-ARN-04",
          primary: "Ana Arena · Parke A",
          secondary: "Altyapı Seçme · EN Çeviri Tamam",
          pill: "Yayında",
        },
        {
          refCode: "SP-PST-07",
          primary: "Kapalı Tartan Pist",
          secondary: "Bakım Kontrolü Geçti · 4 Kontenjan",
          pill: "Yayında",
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
      staffUrl: "admin.careers.municipality.gov",
      citizenHeadline: "Live Public Career Board",
      staffHeadline: "Role Publishing & Audit Queue",
      metricBadge: "0.8ms Filter",
      staffBadge: "Version-Controlled",
      citizenRows: [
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
      staffRows: [
        {
          refCode: "NT-JOB-041",
          primary: "Network & Systems Specialist",
          secondary: "IT Directorate · 14 Days Left",
          pill: "Live",
        },
        {
          refCode: "NT-JOB-042",
          primary: "CNC Automation Operator",
          secondary: "Industry Office · WCAG Verified",
          pill: "Live",
        },
        {
          refCode: "NT-JOB-043",
          primary: "Early Childhood Educator",
          secondary: "Social Services · Pre-Check",
          pill: "Pending Sign-Off",
        },
      ],
    },
    {
      id: "nursery",
      slug: "kres-akademi-agi",
      label: "Daycare",
      url: "daycare.municipality.gov",
      staffUrl: "admin.daycare.municipality.gov",
      citizenHeadline: "Branch & Quota Directory",
      staffHeadline: "Branch Capacity & Term Control",
      metricBadge: "Real-Time",
      staffBadge: "Centralized",
      citizenRows: [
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
      staffRows: [
        {
          refCode: "DC-NRT-01",
          primary: "Park Campus Daycare",
          secondary: "70% Filled · Updated 09:15",
          pill: "Open",
        },
        {
          refCode: "DC-CNT-02",
          primary: "Central Children’s Academy",
          secondary: "90% Filled · Waitlist Ready",
          pill: "Near Capacity",
        },
        {
          refCode: "DC-WST-03",
          primary: "Westside Early Learning",
          secondary: "60% Filled · Checklist Verified",
          pill: "Open",
        },
      ],
    },
    {
      id: "sports",
      slug: "spor-kompleksi-portali",
      label: "Sports",
      url: "sports.municipality.gov",
      staffUrl: "admin.sports.municipality.gov",
      citizenHeadline: "Venue & Discipline Schedule",
      staffHeadline: "Court & Session Publishing Queue",
      metricBadge: "Bilingual",
      staffBadge: "TR / EN Synced",
      citizenRows: [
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
      staffRows: [
        {
          refCode: "SP-POL-11",
          primary: "Olympic Pool · Lanes 1–4",
          secondary: "Ages 8–12 · Coach Assigned",
          pill: "Approved",
        },
        {
          refCode: "SP-ARN-04",
          primary: "Main Arena · Court A",
          secondary: "Youth Tryouts · Bilingual Ready",
          pill: "Live",
        },
        {
          refCode: "SP-TRK-07",
          primary: "Indoor Tartan Track",
          secondary: "Safety Check Passed · 4 Spots",
          pill: "Live",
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

/** Interactive 3-sector browser preview with Citizen vs. Staff dual-perspective toggle. */
export function HeroPreview({
  locale,
  preview,
}: {
  locale: Locale;
  preview: SiteDictionary["hero"]["preview"];
}) {
  const sectors = PREVIEW_SECTORS[locale];
  const [activeId, setActiveId] = useState<SectorKey>("employment");
  const [persona, setPersona] = useState<PersonaView>("citizen");
  const activeSector = sectors.find((s) => s.id === activeId) ?? sectors[0];

  const demoHref =
    locale === "tr"
      ? `/vaka/${activeSector.slug}`
      : `/en/case/${activeSector.slug}`;

  const demoCtaLabel =
    locale === "tr" ? "Canlı Demoyu Aç" : "Open Live Demo";
  const citizenLabel = locale === "tr" ? "Vatandaş" : "Citizen";
  const staffLabel = locale === "tr" ? "Kurum Paneli" : "Staff View";
  const personaAriaLabel =
    locale === "tr" ? "Görünüm perspektifi" : "Interface perspective";

  const activeRows =
    persona === "citizen" ? activeSector.citizenRows : activeSector.staffRows;
  const activeHeadline =
    persona === "citizen"
      ? activeSector.citizenHeadline
      : activeSector.staffHeadline;
  const activeBadge =
    persona === "citizen" ? activeSector.metricBadge : activeSector.staffBadge;
  const activeUrl =
    persona === "citizen" ? activeSector.url : activeSector.staffUrl;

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
        <div className="flex items-center justify-between gap-2 border-b border-slate-200/80 bg-slate-50/90 px-4 py-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          </div>

          <div className="flex min-w-0 items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white px-3 py-1 font-mono text-[11px] font-medium text-slate-500">
            <Lock className="h-3 w-3 shrink-0 text-blue-900" aria-hidden={true} />
            <span className="truncate">{activeUrl}</span>
          </div>

          <span className="hidden items-center gap-1.5 rounded-full bg-blue-950/5 px-2.5 py-0.5 text-[10px] font-semibold text-blue-900 sm:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
            {preview.statusBadge}
          </span>
        </div>

        {/* 3-Sector Interactive Tab Bar + Citizen/Staff Dual Switch */}
        <div className="flex flex-col gap-2 border-b border-slate-200/80 bg-slate-50/60 p-2 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label={preview.caption}
            className="grid flex-1 grid-cols-3 gap-1"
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

          {/* Citizen vs. Staff perspective switch (Made Tech / Jadu / PagoPA inspired) */}
          <div
            role="group"
            aria-label={personaAriaLabel}
            className="inline-flex shrink-0 items-center rounded-xl border border-slate-200 bg-white p-0.5"
          >
            <button
              type="button"
              aria-pressed={persona === "citizen"}
              onClick={() => setPersona("citizen")}
              className={cn(
                "inline-flex items-center gap-1 rounded-[10px] px-2.5 py-1.5 text-[11px] font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900",
                persona === "citizen"
                  ? "bg-blue-900 text-white"
                  : "text-slate-500 hover:text-slate-900"
              )}
            >
              <User className="h-3 w-3" aria-hidden={true} />
              <span>{citizenLabel}</span>
            </button>
            <button
              type="button"
              aria-pressed={persona === "staff"}
              onClick={() => setPersona("staff")}
              className={cn(
                "inline-flex items-center gap-1 rounded-[10px] px-2.5 py-1.5 text-[11px] font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900",
                persona === "staff"
                  ? "bg-slate-900 text-white"
                  : "text-slate-500 hover:text-slate-900"
              )}
            >
              <Building2 className="h-3 w-3" aria-hidden={true} />
              <span>{staffLabel}</span>
            </button>
          </div>
        </div>

        {/* Live Interface Preview Panel */}
        <div
          className={cn(
            "p-5 transition-colors duration-300",
            persona === "staff"
              ? "bg-slate-950 text-white"
              : "bg-gradient-to-b from-white to-slate-50/70 text-slate-900"
          )}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeSector.id}-${persona}`}
              id={`hero-preview-panel-${activeSector.id}`}
              role="tabpanel"
              aria-labelledby={`hero-preview-tab-${activeSector.id}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
            >
              <div className="mb-3.5 flex items-center justify-between gap-2">
                <p
                  className={cn(
                    "text-xs font-semibold tracking-tight",
                    persona === "staff" ? "text-white" : "text-slate-900"
                  )}
                >
                  {activeHeadline}
                </p>
                <span
                  className={cn(
                    "rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold",
                    persona === "staff"
                      ? "border-blue-400/30 bg-blue-950/70 text-blue-300"
                      : "border-blue-900/15 bg-blue-950/5 text-blue-900"
                  )}
                >
                  {activeBadge}
                </span>
              </div>

              <div className="space-y-2">
                {activeRows.map((row) => (
                  <div
                    key={`${row.refCode ?? ""}-${row.primary}`}
                    className={cn(
                      "flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5",
                      persona === "staff"
                        ? "border-slate-800 bg-slate-900/80"
                        : "border-slate-200/80 bg-white"
                    )}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        {row.refCode && (
                          <span className="shrink-0 rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-blue-300">
                            {row.refCode}
                          </span>
                        )}
                        <p
                          className={cn(
                            "truncate text-xs font-semibold",
                            persona === "staff" ? "text-white" : "text-slate-900"
                          )}
                        >
                          {row.primary}
                        </p>
                      </div>
                      <p
                        className={cn(
                          "mt-0.5 truncate text-[11px]",
                          persona === "staff" ? "text-slate-400" : "text-slate-500"
                        )}
                      >
                        {row.secondary}
                      </p>
                    </div>
                    <span
                      className={cn(
                        "shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold",
                        persona === "staff"
                          ? "border-emerald-500/30 bg-emerald-950/50 text-emerald-300"
                          : "border-slate-200 bg-slate-50 text-slate-700"
                      )}
                    >
                      {row.pill}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-end">
                <Link
                  href={demoHref}
                  className={cn(
                    "inline-flex items-center gap-1 text-xs font-semibold transition-colors",
                    persona === "staff"
                      ? "text-blue-300 hover:text-white"
                      : "text-blue-900 hover:text-slate-900"
                  )}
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
              <p className="text-[11px] text-slate-500">{preview.cwvLabel}</p>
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
              <p className="text-[11px] text-slate-500">{preview.kvkkLabel}</p>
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
