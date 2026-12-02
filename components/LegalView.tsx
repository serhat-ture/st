"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MotionConfig } from "framer-motion";
import { ArrowLeft, CheckCircle2, Sparkles } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { DICTIONARY, type Locale } from "@/lib/i18n";

const PLAIN_SUMMARY: Record<
  Locale,
  { heading: string; points: string[] }
> = {
  tr: {
    heading: "Yalın Türkçe Özeti (4 Maddede)",
    points: [
      "Bu site arka planda sizi takip eden reklam veya analitik çerezleri yerleştirmez.",
      "Web sitesinde kişisel veri toplayan gizli form veya veritabanı bulunmaz.",
      "Bizimle iletişime geçmek istediğinizde yalnızca kendi e-postanızdan info@normturk.dev adresine yazarsınız.",
      "İstediğiniz zaman verilerinizin silinmesini veya bilgi verilmesini e-posta ile talep edebilirsiniz.",
    ],
  },
  en: {
    heading: "Plain-Language Summary (4 Key Points)",
    points: [
      "This website sets zero advertising, profiling, or third-party tracking cookies.",
      "No hidden web forms or background databases store your visit.",
      "You only share data if you choose to email info@normturk.dev from your own mail client.",
      "You can request access, updates, or deletion of your correspondence at any time.",
    ],
  },
};

export function LegalView({ locale }: { locale: Locale }) {
  const copy = DICTIONARY[locale];
  const plainSummary = PLAIN_SUMMARY[locale];
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const homeHref = locale === "tr" ? "/" : "/en";

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-white text-slate-900">
        <SiteHeader
          locale={locale}
          isSubpage
          trHref="/kvkk"
          enHref="/en/privacy"
          isMobileMenuOpen={isMobileMenuOpen}
          setIsMobileMenuOpen={setIsMobileMenuOpen}
        />

        <main
          id="main-content"
          tabIndex={-1}
          inert={isMobileMenuOpen || undefined}
          className="mx-auto max-w-3xl px-6 py-16 focus:outline-none md:px-10 md:py-24"
        >
          <Link
            href={homeHref}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden={true} />
            <span>{copy.legal.backHomeLabel}</span>
          </Link>

          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-blue-900">
            {copy.legal.eyebrow}
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 md:text-5xl">
            {copy.legal.title}
          </h1>
          <p className="mt-3 text-xs font-medium text-slate-400">
            {copy.legal.updatedAt}
          </p>
          <p className="mt-6 text-base leading-relaxed text-slate-600">
            {copy.legal.intro}
          </p>

          {/* Plain-Language Summary inspired by Dataport Leichte Sprache */}
          <section
            aria-label={plainSummary.heading}
            className="mt-8 rounded-2xl border border-blue-900/15 bg-blue-950/[0.03] p-6"
          >
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-900">
              <Sparkles className="h-3.5 w-3.5" aria-hidden={true} />
              <span>{plainSummary.heading}</span>
            </div>
            <ul className="mt-4 space-y-2.5">
              {plainSummary.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-900"
                    aria-hidden={true}
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="mt-12 space-y-8 border-t border-slate-200 pt-10">
            {copy.legal.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-lg font-semibold tracking-tight text-slate-900">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-600 md:text-base">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </main>

        <SiteFooter locale={locale} inert={isMobileMenuOpen} />
      </div>
    </MotionConfig>
  );
}

