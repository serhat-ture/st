"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MagneticWrapper } from "@/components/MagneticWrapper";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const EMAIL = "info@normturk.dev";

interface ScopeCopy {
  badge: string;
  institutionLabel: string;
  institutions: string[];
  needLabel: string;
  needs: string[];
  languageLabel: string;
  languages: string[];
  previewLabel: string;
  openMailLabel: string;
  copyDraftLabel: string;
  copiedDraftLabel: string;
  privacyNote: string;
  buildSubject: (inst: string, need: string) => string;
  buildBody: (inst: string, need: string, lang: string) => string;
}

const SCOPE_COPY: Record<Locale, ScopeCopy> = {
  tr: {
    badge: "KVKK Uyumlu Hızlı Kapsam Seçici",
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
      "Çift Dilli Yayın",
    ],
    languageLabel: "3. Dil Kapsamı",
    languages: ["Yalnızca Türkçe", "Türkçe + İngilizce"],
    previewLabel: "Oluşturulan E-Posta Taslağı (Tamamen Tarayıcınızda)",
    openMailLabel: "E-Posta ile Gönder",
    copyDraftLabel: "Taslağı Kopyala",
    copiedDraftLabel: "Taslak Kopyalandı",
    privacyNote:
      "Bu seçim herhangi bir sunucuya kaydedilmez; yalnızca kendi e-posta istemciniz için taslak oluşturur.",
    buildSubject: (inst, need) => `NormTürk Kurumsal Teklif Talebi — ${inst} (${need})`,
    buildBody: (inst, need, lang) =>
      `Merhaba NormTürk Ekibi,\n\nKurum Tipi: ${inst}\nÖncelikli İhtiyaç: ${need}\nDil Kapsamı: ${lang}\n\nProjemiz için teknik kapsam değerlendirmesi ve kurumsal teklif görüşmesi talep ediyoruz.\n\nSaygılarımızla,`,
  },
  en: {
    badge: "GDPR & KVKK-Safe Quick Scope Builder",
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
      "Bilingual Platform",
    ],
    languageLabel: "3. Language Scope",
    languages: ["English Only", "Turkish + English"],
    previewLabel: "Generated Email Draft (100% Client-Side)",
    openMailLabel: "Open in Email Client",
    copyDraftLabel: "Copy Draft",
    copiedDraftLabel: "Draft Copied",
    privacyNote:
      "Selections are never sent to any external server; this simply prepares a ready-to-send email draft in your browser.",
    buildSubject: (inst, need) =>
      `NormTürk Enterprise Proposal Request — ${inst} (${need})`,
    buildBody: (inst, need, lang) =>
      `Hello NormTürk Team,\n\nInstitution Type: ${inst}\nPrimary Need: ${need}\nLanguage Scope: ${lang}\n\nWe would like to request a technical scoping discussion and institutional proposal.\n\nBest regards,`,
  },
};

/** Zero-backend interactive scope builder generating a pre-filled mailto link or copyable draft. */
export function ScopeBuilder({ locale }: { locale: Locale }) {
  const copy = SCOPE_COPY[locale];
  const [institution, setInstitution] = useState(copy.institutions[0]);
  const [need, setNeed] = useState(copy.needs[0]);
  const [languageScope, setLanguageScope] = useState(copy.languages[1]);
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const subject = useMemo(
    () => copy.buildSubject(institution, need),
    [copy, institution, need]
  );
  const body = useMemo(
    () => copy.buildBody(institution, need, languageScope),
    [copy, institution, need, languageScope]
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
        <span className="text-[11px] text-slate-400">{EMAIL}</span>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Selectors */}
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
        </div>

        {/* Live Draft Preview + Actions */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-950/90 p-5 lg:col-span-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              {copy.previewLabel}
            </p>
            <p className="mt-3 text-xs font-semibold text-blue-300">
              {subject}
            </p>
            <pre className="mt-2.5 whitespace-pre-wrap font-sans text-xs leading-relaxed text-slate-300">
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

            <p className="text-[11px] leading-relaxed text-slate-500">
              {copy.privacyNote}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

