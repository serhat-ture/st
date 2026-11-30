"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MotionConfig } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { DICTIONARY, type Locale } from "@/lib/i18n";

export function LegalView({ locale }: { locale: Locale }) {
  const copy = DICTIONARY[locale];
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
          inert={isMobileMenuOpen || undefined}
          className="mx-auto max-w-3xl px-6 py-16 md:px-10 md:py-24"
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

