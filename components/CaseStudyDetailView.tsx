"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MotionConfig } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Monitor,
  Printer,
  ShieldCheck,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { CaseStudyInteractiveDemo } from "@/components/CaseStudyInteractiveDemo";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { DICTIONARY, type CaseStudyCopy, type Locale } from "@/lib/i18n";

const CASE_STUDY_IMAGES: Record<CaseStudyCopy["previewVariant"], string> = {
  employment: "/st/images/case-employment.webp",
  nursery: "/st/images/case-nursery.webp",
  sports: "/st/images/case-sports.webp",
  budget: "/st/images/case-budget.webp",
  museum: "/st/images/case-museum.webp",
};

export function CaseStudyDetailView({
  locale,
  slug,
}: {
  locale: Locale;
  slug: string;
}) {
  const copy = DICTIONARY[locale];
  const items = copy.caseStudies.items;
  const currentIndex = Math.max(
    0,
    items.findIndex((item) => item.slug === slug)
  );
  const study = items[currentIndex] ?? items[0];
  const prevStudy = items[(currentIndex - 1 + items.length) % items.length];
  const nextStudy = items[(currentIndex + 1) % items.length];

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const listHref =
    locale === "tr" ? "/#vaka-calismalari" : "/en/#vaka-calismalari";
  const getCaseHref = (targetSlug: string) =>
    locale === "tr" ? `/vaka/${targetSlug}` : `/en/case/${targetSlug}`;
  const trHref = `/vaka/${study.slug}`;
  const enHref = `/en/case/${study.slug}`;

  const hasProductionGallery =
    Array.isArray(study.productionScreens) && study.productionScreens.length > 0;

  const anchorLinks = [
    { href: "#vaka-ozet", label: copy.caseStudies.anchorNav.overview },
    ...(hasProductionGallery
      ? [{ href: "#uretim-ekranlari", label: copy.caseStudies.anchorNav.gallery }]
      : []),
    { href: "#canli-demo", label: copy.caseStudies.anchorNav.demo },
    { href: "#faydalar", label: copy.caseStudies.anchorNav.benefits },
    { href: "#mimari-akis", label: copy.caseStudies.anchorNav.architecture },
    { href: "#teslimatlar", label: copy.caseStudies.anchorNav.deliverables },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-white text-slate-900">
        <div className="print:hidden">
          <SiteHeader
            locale={locale}
            isSubpage
            trHref={trHref}
            enHref={enHref}
            isMobileMenuOpen={isMobileMenuOpen}
            setIsMobileMenuOpen={setIsMobileMenuOpen}
          />
        </div>

        <main
          id="main-content"
          tabIndex={-1}
          inert={isMobileMenuOpen || undefined}
          className="mx-auto max-w-5xl px-6 py-16 focus:outline-none md:px-10 md:py-20"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
            <Link
              href={listHref}
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-slate-900"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden={true} />
              <span>{copy.caseStudies.backToListLabel}</span>
            </Link>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden={true} />
              <span>{copy.caseStudies.printCaseLabel}</span>
            </button>
          </div>

          <section id="vaka-ozet" className="scroll-mt-28">
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-blue-900/15 bg-blue-950/5 px-3 py-1 text-xs font-semibold text-blue-900">
                {study.badge}
              </span>
              <span className="text-xs font-medium text-slate-500">
                {study.category} · {study.clientType}
              </span>
            </div>

            <h1 className="mt-4 text-4xl font-semibold tracking-tighter text-slate-900 md:text-6xl">
              {study.title}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-600">
              {study.summary}
            </p>
          </section>

          {/* Compact Sticky In-Page Table of Contents (COI / XXLLNC / Granicus pattern) */}
          <nav
            aria-label={copy.caseStudies.anchorNav.overview}
            className="sticky top-16 z-30 mt-8 -mx-2 flex items-center gap-1.5 overflow-x-auto rounded-2xl border border-slate-200/90 bg-white/95 p-1.5 shadow-xs backdrop-blur-md md:top-20 print:hidden"
          >
            {anchorLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="shrink-0 rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-slate-100">
            <Image
              src={CASE_STUDY_IMAGES[study.previewVariant]}
              alt={study.ariaLabel}
              width={960}
              height={720}
              priority
              className="aspect-[16/10] w-full object-cover"
            />
          </div>

          {/* Anonymized Real Production UI Screenshots Gallery */}
          {hasProductionGallery && study.productionScreens && (
            <section
              id="uretim-ekranlari"
              className="mt-14 scroll-mt-32 rounded-3xl border border-slate-200/90 bg-[#FAFAFA] p-6 md:p-8"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-6 md:flex-row md:items-end">
                <div className="max-w-2xl">
                  <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-900">
                    <Monitor className="h-3.5 w-3.5" aria-hidden={true} />
                    <span>{copy.caseStudies.galleryHeading}</span>
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {copy.caseStudies.gallerySubtitle}
                  </p>
                </div>
                <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-800">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden={true} />
                  <span>{copy.caseStudies.galleryPrivacyBadge}</span>
                </span>
              </div>

              <div className="mt-6 space-y-8">
                {study.productionScreens.map((screen) => (
                  <figure
                    key={screen.src}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                  >
                    <div className="flex items-center justify-between gap-2 border-b border-slate-200/80 bg-slate-50 px-4 py-2.5">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                      </div>
                      <span className="font-mono text-[11px] font-semibold text-slate-600">
                        {screen.badge}
                      </span>
                    </div>
                    <div className="bg-slate-950/5">
                      <Image
                        src={screen.src}
                        alt={screen.alt}
                        width={screen.width}
                        height={screen.height}
                        className="h-auto w-full object-contain"
                      />
                    </div>
                    <figcaption className="border-t border-slate-200/80 bg-white p-5">
                      <h3 className="text-base font-semibold tracking-tight text-slate-900">
                        {screen.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {screen.caption}
                      </p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          {/* Live Interactive Reference Demo */}
          <div id="canli-demo" className="scroll-mt-32">
            <CaseStudyInteractiveDemo
              locale={locale}
              variant={study.previewVariant}
            />
          </div>

          {/* Problem & Architectural Solution */}
          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-[#FAFAFA] p-8">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                {copy.caseStudies.problemHeading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-700">
                {study.problem}
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-slate-950 p-8 text-white">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-blue-300">
                {copy.caseStudies.solutionHeading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-200">
                {study.solution}
              </p>
            </div>
          </div>

          {/* Dual Citizen & Institution Value Cards (PagoPA App IO pattern) */}
          <section
            id="faydalar"
            className="mt-8 grid scroll-mt-32 grid-cols-1 gap-6 md:grid-cols-2"
          >
            <div className="rounded-3xl border border-blue-900/15 bg-blue-950/[0.03] p-8">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-900">
                <User className="h-4 w-4" aria-hidden={true} />
                <h2>{copy.caseStudies.citizenBenefitsHeading}</h2>
              </div>
              <ul className="mt-5 space-y-3">
                {study.citizenBenefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-blue-900"
                      aria-hidden={true}
                    />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-8">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-700">
                <Building2 className="h-4 w-4 text-slate-900" aria-hidden={true} />
                <h2>{copy.caseStudies.institutionBenefitsHeading}</h2>
              </div>
              <ul className="mt-5 space-y-3">
                {study.institutionBenefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-slate-900"
                      aria-hidden={true}
                    />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* 4-Node Technical Delivery Architecture Flow */}
          <div id="mimari-akis" className="scroll-mt-32">
            <ArchitectureDiagram locale={locale} />
          </div>

          <div
            id="teslimatlar"
            className="mt-8 grid scroll-mt-32 grid-cols-1 gap-8 md:grid-cols-2"
          >
            <div className="rounded-3xl border border-slate-200 bg-white p-8">
              <h2 className="text-lg font-semibold tracking-tight text-slate-900">
                {copy.caseStudies.architectureHeading}
              </h2>
              <ul className="mt-5 space-y-3">
                {study.architectureHighlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-blue-900"
                      aria-hidden={true}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-8">
              <h2 className="text-lg font-semibold tracking-tight text-slate-900">
                {copy.caseStudies.deliverablesHeading}
              </h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {study.deliverables.map((del) => (
                  <span
                    key={del}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700"
                  >
                    {del}
                  </span>
                ))}
              </div>
              <div className="mt-8 print:hidden">
                <Button
                  asChild
                  size="lg"
                  className="h-12 w-full rounded-xl bg-slate-900 text-sm font-medium text-white hover:bg-slate-800"
                >
                  <a
                    href={`mailto:info@normturk.dev?subject=${encodeURIComponent(
                      study.title
                    )}`}
                    className="inline-flex items-center justify-center gap-2"
                  >
                    <span>{copy.caseStudies.requestCtaLabel}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden={true} />
                  </a>
                </Button>
              </div>
            </div>
          </div>

          {/* Previous / Next Case Study Navigation */}
          <nav
            aria-label={copy.caseStudies.eyebrow}
            className="mt-14 grid grid-cols-1 gap-4 border-t border-slate-200/80 pt-10 sm:grid-cols-2 print:hidden"
          >
            <Link
              href={getCaseHref(prevStudy.slug)}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#FAFAFA] p-6 transition-colors hover:border-slate-300 hover:bg-white"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                <ArrowLeft
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1"
                  aria-hidden={true}
                />
                <span>{copy.caseStudies.prevCaseLabel}</span>
              </span>
              <span className="mt-3 text-base font-semibold tracking-tight text-slate-900 group-hover:text-blue-900">
                {prevStudy.title}
              </span>
            </Link>

            <Link
              href={getCaseHref(nextStudy.slug)}
              className="group flex flex-col items-end justify-between rounded-2xl border border-slate-200 bg-[#FAFAFA] p-6 text-right transition-colors hover:border-slate-300 hover:bg-white"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                <span>{copy.caseStudies.nextCaseLabel}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden={true}
                />
              </span>
              <span className="mt-3 text-base font-semibold tracking-tight text-slate-900 group-hover:text-blue-900">
                {nextStudy.title}
              </span>
            </Link>
          </nav>
        </main>

        <div className="print:hidden">
          <SiteFooter locale={locale} inert={isMobileMenuOpen} />
        </div>
      </div>
    </MotionConfig>
  );
}
