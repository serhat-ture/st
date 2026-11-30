"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MotionConfig } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { CaseStudyInteractiveDemo } from "@/components/CaseStudyInteractiveDemo";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { DICTIONARY, type CaseStudyCopy, type Locale } from "@/lib/i18n";

const CASE_STUDY_IMAGES: Record<CaseStudyCopy["previewVariant"], string> = {
  employment: "/st/images/case-employment.webp",
  nursery: "/st/images/case-nursery.webp",
  sports: "/st/images/case-sports.webp",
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

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-white text-slate-900">
        <SiteHeader
          locale={locale}
          isSubpage
          trHref={trHref}
          enHref={enHref}
          isMobileMenuOpen={isMobileMenuOpen}
          setIsMobileMenuOpen={setIsMobileMenuOpen}
        />

        <main
          inert={isMobileMenuOpen || undefined}
          className="mx-auto max-w-5xl px-6 py-16 md:px-10 md:py-24"
        >
          <Link
            href={listHref}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden={true} />
            <span>{copy.caseStudies.backToListLabel}</span>
          </Link>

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
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-500">
            {study.summary}
          </p>

          <div className="mt-10 overflow-hidden rounded-3xl border border-slate-200 bg-slate-100">
            <Image
              src={CASE_STUDY_IMAGES[study.previewVariant]}
              alt={study.ariaLabel}
              width={960}
              height={720}
              priority
              className="aspect-[16/10] w-full object-cover"
            />
          </div>

          {/* Live Interactive Reference Demo */}
          <CaseStudyInteractiveDemo
            locale={locale}
            variant={study.previewVariant}
          />

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-[#FAFAFA] p-8">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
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

          {/* 4-Node Technical Delivery Architecture Flow */}
          <ArchitectureDiagram locale={locale} />

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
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
              <div className="mt-8">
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
            className="mt-14 grid grid-cols-1 gap-4 border-t border-slate-200/80 pt-10 sm:grid-cols-2"
          >
            <Link
              href={getCaseHref(prevStudy.slug)}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#FAFAFA] p-6 transition-colors hover:border-slate-300 hover:bg-white"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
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
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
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

        <SiteFooter locale={locale} inert={isMobileMenuOpen} />
      </div>
    </MotionConfig>
  );
}
