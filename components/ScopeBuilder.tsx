"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Layers, Mail, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MagneticWrapper } from "@/components/MagneticWrapper";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const EMAIL = "info@normturk.dev";

interface ModuleOption {
  code: string;
  label: string;
}

interface ScopeCopy {
  badge: string;
  institutionLabel: string;
  institutions: string[];
  needLabel: string;
  needs: string[];
  modulesLabel: string;
  modules: ModuleOption[];
  languageLabel: string;
  languages: string[];
  timelineLabel: string;
  timelines: string[];
  recommendedHeading: string;
  previewLabel: string;
  openMailLabel: string;
  copyDraftLabel: string;
  copiedDraftLabel: string;
  privacyNote: string;
  recommendPackage: (moduleCount: number, timeline: string) => {
    name: string;
    detail: string;
  };
  buildSubject: (inst: string, need: string) => string;
  buildBody: (
    inst: string,
    need: string,
    modules: string[],
    lang: string,
    timeline: string,
    pkgName: string
  ) => string;
}

const SCOPE_COPY: Record<Locale, ScopeCopy> = {
  tr: {
    badge: "5 Adımlı Rehberli Çözüm Bulucu (KVKK Uyumlu)",
    institutionLabel: "1. Kurum Tipi",
    institutions: [
      "Belediye / İştirak",
      "Eğitim / Kreş Ağı",
      "Spor Kulübü / Tesis",
      "Diğer Kurum",
    ],
    needLabel: "2. Öncelikli İhtiyaç",
    needs: [
      "Kurumsal Portal",
      "İstihdam & Kariyer Vitrini",
      "Mevcut Site Yenileme",
      "Açık Bütçe & Şeffaflık",
    ],
    modulesLabel: "3. Hazır Modül Seçimi (Çoklu)",
    modules: [
      { code: "İS-01", label: "İstihdam Vitrini" },
      { code: "KR-02", label: "Kreş & Şube Rehberi" },
      { code: "SP-03", label: "Spor & Tesis Takvimi" },
      { code: "AB-04", label: "Açık Bütçe Panosu" },
      { code: "KV-05", label: "KVKK & WCAG Paketi" },
    ],
    languageLabel: "4. Dil Kapsamı",
    languages: ["Yalnızca Türkçe", "Türkçe + İngilizce"],
    timelineLabel: "5. Hedef Yayın Takvimi",
    timelines: [
      "Hızlı Pilot (2–3 Hafta)",
      "Standart (4–5 Hafta)",
      "Çoklu Birim (6–8 Hafta)",
    ],
    recommendedHeading: "Önerilen Mimari Paketi",
    previewLabel: "Hazır Kurumsal E-Posta Taslağı (Tarayıcınızda)",
    openMailLabel: "E-Posta ile Gönder",
    copyDraftLabel: "Taslağı Kopyala",
    copiedDraftLabel: "Taslak Kopyalandı",
    privacyNote:
      "Seçimleriniz hiçbir sunucuya gönderilmez; yalnızca kendi e-posta istemciniz için hazır taslak üretir.",
    recommendPackage: (moduleCount, timeline) => {
      if (timeline.includes("Pilot") && moduleCount <= 2) {
        return {
          name: "Hızlı Pilot Paketi (2–3 Hafta)",
          detail: "Tek birim veya ilçe kurumu için önceden doğrulanan çekirdek mimari.",
        };
      }
      if (moduleCount >= 4 || timeline.includes("Çoklu")) {
        return {
          name: "Çoklu Birim Kurumsal Ağı (6–8 Hafta)",
          detail: "Birden fazla müdürlük, şube veya tesis için bütünleşik modül ekosistemi.",
        };
      }
      return {
        name: "Standart Kurumsal Mimari (4–5 Hafta)",
        detail: "WCAG 2.1 AA, KVKK sıfır-izleyici ve seçili hazır modüllerle tam teslimat.",
      };
    },
    buildSubject: (inst, need) =>
      `NormTürk Kurumsal Kapsam Talebi — ${inst} (${need})`,
    buildBody: (inst, need, modules, lang, timeline, pkgName) =>
      `Merhaba NormTürk Ekibi,\n\nKurum Tipi: ${inst}\nÖncelikli İhtiyaç: ${need}\nSeçilen Modüller: ${modules.join(", ")}\nDil Kapsamı: ${lang}\nHedef Takvim: ${timeline}\nÖnerilen Paket: ${pkgName}\n\nProjemiz için teknik kapsam değerlendirmesi ve kurumsal teklif görüşmesi talep ediyoruz.\n\nSaygılarımızla,`,
  },
  en: {
    badge: "5-Step Guided Solution Finder (GDPR & KVKK-Safe)",
    institutionLabel: "1. Institution Type",
    institutions: [
      "Municipality / Public Body",
      "Education / Daycare Network",
      "Sports Club / Venue",
      "Other Organization",
    ],
    needLabel: "2. Primary Need",
    needs: [
      "Enterprise Portal",
      "Employment Showcase",
      "Legacy Site Modernization",
      "Open Budget & Transparency",
    ],
    modulesLabel: "3. Ready Modules (Multi-Select)",
    modules: [
      { code: "JB-01", label: "Career Showcase" },
      { code: "DC-02", label: "Daycare Directory" },
      { code: "SP-03", label: "Sports Timetable" },
      { code: "OB-04", label: "Open Budget Hub" },
      { code: "TR-05", label: "Privacy & WCAG Pack" },
    ],
    languageLabel: "4. Language Scope",
    languages: ["English Only", "Turkish + English"],
    timelineLabel: "5. Target Launch Window",
    timelines: [
      "Rapid Pilot (2–3 Weeks)",
      "Standard (4–5 Weeks)",
      "Multi-Unit (6–8 Weeks)",
    ],
    recommendedHeading: "Recommended Architecture Tier",
    previewLabel: "Generated Institutional Draft (100% Client-Side)",
    openMailLabel: "Open in Email Client",
    copyDraftLabel: "Copy Draft",
    copiedDraftLabel: "Draft Copied",
    privacyNote:
      "Your selections never leave your browser; this tool simply drafts a ready-to-send email.",
    recommendPackage: (moduleCount, timeline) => {
      if (timeline.includes("Pilot") && moduleCount <= 2) {
        return {
          name: "Rapid Pilot Tier (2–3 Weeks)",
          detail: "Streamlined launch footprint tailored for single departments or district clubs.",
        };
      }
      if (moduleCount >= 4 || timeline.includes("Multi-Unit")) {
        return {
          name: "Multi-Unit Institutional Suite (6–8 Weeks)",
          detail: "Unified multi-branch portal architecture spanning several directorates.",
        };
      }
      return {
        name: "Standard Enterprise Architecture (4–5 Weeks)",
        detail: "Full WCAG 2.1 AA, zero-tracker privacy, and selected pre-engineered modules.",
      };
    },
    buildSubject: (inst, need) =>
      `NormTürk Enterprise Scope Request — ${inst} (${need})`,
    buildBody: (inst, need, modules, lang, timeline, pkgName) =>
      `Hello NormTürk Team,\n\nInstitution Type: ${inst}\nPrimary Need: ${need}\nSelected Modules: ${modules.join(", ")}\nLanguage Scope: ${lang}\nTarget Window: ${timeline}\nRecommended Tier: ${pkgName}\n\nWe would like to request a technical scoping review and institutional proposal.\n\nBest regards,`,
  },
};

/** Zero-backend 5-step guided solution finder generating a recommended tier and ready email draft. */
export function ScopeBuilder({ locale }: { locale: Locale }) {
  const copy = SCOPE_COPY[locale];
  const [institution, setInstitution] = useState(copy.institutions[0]);
  const [need, setNeed] = useState(copy.needs[0]);
  const [selectedModules, setSelectedModules] = useState<string[]>([
    `${copy.modules[0].code} ${copy.modules[0].label}`,
    `${copy.modules[4].code} ${copy.modules[4].label}`,
  ]);
  const [languageScope, setLanguageScope] = useState(copy.languages[1]);
  const [timeline, setTimeline] = useState(copy.timelines[1]);
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const toggleModule = (label: string) => {
    setSelectedModules((prev) => {
      if (prev.includes(label)) {
        return prev.length > 1 ? prev.filter((item) => item !== label) : prev;
      }
      return [...prev, label];
    });
  };

  const recommendation = useMemo(
    () => copy.recommendPackage(selectedModules.length, timeline),
    [copy, selectedModules.length, timeline]
  );

  const subject = useMemo(
    () => copy.buildSubject(institution, need),
    [copy, institution, need]
  );
  const body = useMemo(
    () =>
      copy.buildBody(
        institution,
        need,
        selectedModules,
        languageScope,
        timeline,
        recommendation.name
      ),
    [
      copy,
      institution,
      need,
      selectedModules,
      languageScope,
      timeline,
      recommendation.name,
    ]
  );

  const mailtoHref = `mailto:${EMAIL}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;

  const handleCopyDraft = async () => {
    const fullText = `To: ${EMAIL}\nSubject: ${subject}\n\n${body}`;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(fullText);
      } else {
        const helper = document.createElement("textarea");
        helper.value = fullText;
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
      timeoutRef.current = window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Ignore clipboard denial; mailto remains directly usable.
    }
  };

  return (
    <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900/75 p-6 backdrop-blur-sm md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-blue-300">
          <ShieldCheck className="h-4 w-4" aria-hidden={true} />
          <span>{copy.badge}</span>
        </span>
        <span className="font-mono text-[11px] text-slate-400">{EMAIL}</span>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* 5 Guided Steps */}
        <div className="space-y-5 lg:col-span-7">
          <div>
            <p className="mb-2.5 text-xs font-semibold text-slate-300">
              {copy.institutionLabel}
            </p>
            <div className="flex flex-wrap gap-2">
              {copy.institutions.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  aria-pressed={institution === opt}
                  onClick={() => setInstitution(opt)}
                  className={cn(
                    "rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white",
                    institution === opt
                      ? "border-white bg-white text-slate-950"
                      : "border-slate-700 bg-slate-950/60 text-slate-300 hover:border-slate-500 hover:text-white"
                  )}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2.5 text-xs font-semibold text-slate-300">
              {copy.needLabel}
            </p>
            <div className="flex flex-wrap gap-2">
              {copy.needs.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  aria-pressed={need === opt}
                  onClick={() => setNeed(opt)}
                  className={cn(
                    "rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white",
                    need === opt
                      ? "border-white bg-white text-slate-950"
                      : "border-slate-700 bg-slate-950/60 text-slate-300 hover:border-slate-500 hover:text-white"
                  )}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2.5 text-xs font-semibold text-slate-300">
              {copy.modulesLabel}
            </p>
            <div className="flex flex-wrap gap-2">
              {copy.modules.map((mod) => {
                const fullLabel = `${mod.code} ${mod.label}`;
                const active = selectedModules.includes(fullLabel);
                return (
                  <button
                    key={mod.code}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleModule(fullLabel)}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white",
                      active
                        ? "border-blue-400 bg-blue-950/80 text-white"
                        : "border-slate-700 bg-slate-950/60 text-slate-300 hover:border-slate-500 hover:text-white"
                    )}
                  >
                    <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] font-bold text-blue-300">
                      {mod.code}
                    </span>
                    <span>{mod.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <p className="mb-2.5 text-xs font-semibold text-slate-300">
                {copy.languageLabel}
              </p>
              <div className="flex flex-wrap gap-2">
                {copy.languages.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    aria-pressed={languageScope === opt}
                    onClick={() => setLanguageScope(opt)}
                    className={cn(
                      "rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white",
                      languageScope === opt
                        ? "border-white bg-white text-slate-950"
                        : "border-slate-700 bg-slate-950/60 text-slate-300 hover:border-slate-500 hover:text-white"
                    )}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2.5 text-xs font-semibold text-slate-300">
                {copy.timelineLabel}
              </p>
              <div className="flex flex-wrap gap-2">
                {copy.timelines.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    aria-pressed={timeline === opt}
                    onClick={() => setTimeline(opt)}
                    className={cn(
                      "rounded-xl border px-3 py-2 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white",
                      timeline === opt
                        ? "border-white bg-white text-slate-950"
                        : "border-slate-700 bg-slate-950/60 text-slate-300 hover:border-slate-500 hover:text-white"
                    )}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Live Recommendation + Draft Preview */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-950/90 p-5 lg:col-span-5">
          <div>
            {/* Recommended Tier Callout */}
            <div className="rounded-xl border border-blue-500/30 bg-blue-950/40 p-4">
              <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-blue-300">
                <Layers className="h-3.5 w-3.5" aria-hidden={true} />
                <span>{copy.recommendedHeading}</span>
              </p>
              <p className="mt-1.5 text-sm font-semibold text-white">
                {recommendation.name}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                {recommendation.detail}
              </p>
            </div>

            <p className="mt-5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              {copy.previewLabel}
            </p>
            <p className="mt-2.5 text-xs font-semibold text-blue-300">
              {subject}
            </p>
            <pre className="mt-2 whitespace-pre-wrap font-sans text-xs leading-relaxed text-slate-300">
              {body}
            </pre>
          </div>

          <div className="mt-6 space-y-3 border-t border-slate-800 pt-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <MagneticWrapper className="flex-1">
                <Button
                  asChild
                  size="default"
                  className="h-11 w-full rounded-xl bg-white px-4 text-xs font-semibold text-slate-950 hover:bg-slate-100"
                >
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center justify-center gap-2"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden={true} />
                    <span>{copy.openMailLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden={true} />
                  </a>
                </Button>
              </MagneticWrapper>

              <button
                type="button"
                onClick={handleCopyDraft}
                className={cn(
                  "inline-flex h-11 items-center justify-center gap-2 rounded-xl border px-4 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white",
                  copied
                    ? "border-emerald-500/60 bg-emerald-950/40 text-emerald-300"
                    : "border-slate-700 bg-slate-900 text-slate-200 hover:border-slate-500 hover:text-white"
                )}
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5" aria-hidden={true} />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden={true} />
                )}
                <span aria-live="polite">
                  {copied ? copy.copiedDraftLabel : copy.copyDraftLabel}
                </span>
              </button>
            </div>

            <p className="text-[11px] leading-relaxed text-slate-400">
              {copy.privacyNote}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
