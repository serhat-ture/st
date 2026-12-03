"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MotionConfig } from "framer-motion";
import { ArrowLeft, CheckCircle2, Mail, MapPin, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { DICTIONARY, type Locale } from "@/lib/i18n";

const BRIEF_COPY: Record<
  Locale,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    printButtonLabel: string;
    backLabel: string;
    servicesHeading: string;
    guaranteesHeading: string;
    processHeading: string;
    ownershipHeading: string;
    ownershipPoints: string[];
    contactHeading: string;
  }
> = {
  tr: {
    eyebrow: "Kurumsal Tanıtım Föyü · Tek Sayfa Yönetici Özeti",
    title: "NormTürk — Kurumlar İçin Yeni Nesil Dijital Standartlar",
    subtitle:
      "Belediyeler, resmi kurumlar, eğitim ağları ve spor kulüpleri için yüksek hızlı, veritabanısız ve 6698 KVKK uyumlu web mimarileri.",
    printButtonLabel: "PDF Olarak Kaydet / Yazdır",
    backLabel: "Ana Sayfaya Dön",
    servicesHeading: "Temel Hizmet Alanları",
    guaranteesHeading: "Teknik Güven & Kalite Standartları",
    processHeading: "5 Adımda Öngörülebilir Teslimat (3–5 Hafta)",
    ownershipHeading: "Kurumsal Sahiplik & Mevzuat Taahhüdü",
    ownershipPoints: [
      ".gov.tr / .edu.tr / .com.tr alan adı ve kurumsal içerik kurum kontrolünde kalır; kod devri veya lisanslama sözleşmeye göre belirlenir.",
      "Sıfır veritabanı saldırı yüzeyi ve sıfır üçüncü parti izleyici çerez (6698 KVKK uyumlu).",
      "WCAG 2.1 AA erişilebilirlik, Core Web Vitals 100/100 hedefi ve TR/EN çift dilli destek.",
      "Resmi sözleşme, kurumsal faturalandırma ve teslim sonrası teknik devir dokümantasyonu.",
    ],
    contactHeading: "Doğrudan Kurumsal İletişim",
  },
  en: {
    eyebrow: "Executive Brief · One-Page Institutional Overview",
    title: "NormTürk — Next-Generation Digital Standards for Institutions",
    subtitle:
      "High-velocity, database-free, GDPR & KVKK-compliant web architectures tailored for municipalities, education networks, and sports clubs.",
    printButtonLabel: "Save as PDF / Print",
    backLabel: "Return to Home",
    servicesHeading: "Core Solution Pillars",
    guaranteesHeading: "Technical Trust & Quality Standards",
    processHeading: "5-Step Predictable Delivery (3–5 Weeks)",
    ownershipHeading: "Institutional Ownership & Compliance",
    ownershipPoints: [
      "Domain (.gov / .edu / .com) and institutional content remain under your control; code handover or licensing follows the agreement.",
      "Zero database attack surface and zero third-party tracking cookies (GDPR & KVKK ready).",
      "WCAG 2.1 AA accessibility, 100/100 Core Web Vitals target, and built-in TR/EN support.",
      "Formal institutional contracting, invoicing, and full technical handover documentation.",
    ],
    contactHeading: "Direct Institutional Contact",
  },
};

/** Print-ready 1-page A4 executive brief for institutional stakeholders. */
export function ExecutiveBriefView({ locale }: { locale: Locale }) {
  const dict = DICTIONARY[locale];
  const brief = BRIEF_COPY[locale];
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const homeHref = locale === "tr" ? "/" : "/en";

  const servicesList = [
    dict.services.card1,
    dict.services.card2,
    dict.services.card3,
    dict.services.card4,
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-slate-50 text-slate-900 print:bg-white">
        <div className="print:hidden">
          <SiteHeader
            locale={locale}
            isSubpage
            trHref="/kurumsal-ozet"
            enHref="/en/executive-brief"
            isMobileMenuOpen={isMobileMenuOpen}
            setIsMobileMenuOpen={setIsMobileMenuOpen}
          />
        </div>

        <main
          id="main-content"
          tabIndex={-1}
          inert={isMobileMenuOpen || undefined}
          className="mx-auto max-w-4xl px-6 py-12 focus:outline-none md:px-10 md:py-16 print:max-w-none print:p-0"
        >
          {/* Non-printed top toolbar */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 print:hidden">
            <Link
              href={homeHref}
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-slate-900"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden={true} />
              <span>{brief.backLabel}</span>
            </Link>

            <Button
              type="button"
              size="lg"
              onClick={() => window.print()}
              className="h-11 rounded-xl bg-slate-900 px-6 text-sm font-medium text-white hover:bg-slate-800"
            >
              <Printer className="h-4 w-4" aria-hidden={true} />
              <span>{brief.printButtonLabel}</span>
            </Button>
          </div>

          {/* Printable A4 Executive Sheet */}
          <article className="executive-sheet rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:p-12 print:rounded-none print:border-0 print:p-0 print:shadow-none">
            {/* Sheet Header */}
            <header className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-6 sm:flex-row sm:items-end print:pb-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-blue-900">
                  {brief.eyebrow}
                </p>
                <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 md:text-3xl print:text-2xl">
                  {brief.title}
                </h1>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 print:text-xs">
                  {brief.subtitle}
                </p>
              </div>
              <div className="shrink-0 text-left text-xs text-slate-600 sm:text-right">
                <p className="text-lg font-bold tracking-tighter text-slate-900">
                  NormTürk<span className="text-blue-900">.</span>
                </p>
                <p className="mt-1 font-medium text-slate-800">
                  info@normturk.dev
                </p>
                <p className="text-slate-500">{dict.footer.location}</p>
              </div>
            </header>

            {/* Core Services 2x2 */}
            <section className="mt-7 print:mt-5">
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                {brief.servicesHeading}
              </h2>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {servicesList.map((svc) => (
                  <div
                    key={svc.title}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 print:p-3"
                  >
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-blue-900">
                      {svc.badge}
                    </p>
                    <h3 className="mt-1 text-sm font-semibold text-slate-900">
                      {svc.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {svc.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Standards 4-col */}
            <section className="mt-7 print:mt-5">
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                {brief.guaranteesHeading}
              </h2>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {dict.standards.items.map((st) => (
                  <div
                    key={st.id}
                    className="rounded-xl border border-slate-200 bg-white p-3.5 print:p-2.5"
                  >
                    <p className="font-mono text-xs font-bold text-blue-900">
                      {st.metricPrefix}
                      {st.metricNumber}
                      {st.metricSuffix}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-slate-900">
                      {st.title}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Delivery Process Strip */}
            <section className="mt-7 print:mt-5">
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                {brief.processHeading}
              </h2>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-5">
                {dict.process.steps.map((step) => (
                  <div
                    key={step.step}
                    className="rounded-xl border border-slate-200 bg-slate-50/50 p-3 print:p-2.5"
                  >
                    <span className="font-mono text-[10px] font-bold text-blue-900">
                      {step.step} · {step.duration}
                    </span>
                    <p className="mt-1 text-xs font-semibold text-slate-900">
                      {step.title}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Ownership & Contact Band */}
            <section className="mt-7 grid grid-cols-1 gap-6 rounded-2xl border border-slate-200 bg-slate-950 p-6 text-white sm:grid-cols-12 print:mt-5 print:p-4">
              <div className="sm:col-span-8">
                <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">
                  {brief.ownershipHeading}
                </h2>
                <ul className="mt-3 space-y-2">
                  {brief.ownershipPoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-xs leading-relaxed text-slate-200"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-400"
                        aria-hidden={true}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col justify-between border-t border-slate-800 pt-4 sm:col-span-4 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                    {brief.contactHeading}
                  </h2>
                  <p className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-white">
                    <Mail className="h-4 w-4 text-blue-400" aria-hidden={true} />
                    <span>info@normturk.dev</span>
                  </p>
                  <p className="mt-2 inline-flex items-center gap-2 text-xs text-slate-300">
                    <MapPin
                      className="h-3.5 w-3.5 text-slate-400"
                      aria-hidden={true}
                    />
                    <span>{dict.footer.location}</span>
                  </p>
                </div>
                <p className="mt-4 font-mono text-[10px] text-slate-400">
                  serhat-ture.github.io/st
                </p>
              </div>
            </section>
          </article>
        </main>

        <div className="print:hidden">
          <SiteFooter locale={locale} inert={isMobileMenuOpen} />
        </div>
      </div>
    </MotionConfig>
  );
}

