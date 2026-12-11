"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion, type Variants } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Cpu,
  Gauge,
  GraduationCap,
  Layers,
  Mail,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ArchitectureComparison } from "@/components/ArchitectureComparison";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { HeroPreview } from "@/components/HeroPreview";
import { NirengiPattern } from "@/components/NirengiPattern";
import { ScopeBuilder } from "@/components/ScopeBuilder";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { SolutionsTabs } from "@/components/SolutionsTabs";
import { cn } from "@/lib/utils";
import {
  DICTIONARY,
  type CaseStudyCopy,
  type Locale,
  type TeamPillarCopy,
} from "@/lib/i18n";

const EASE_ENTER: [number, number, number, number] = [0.22, 1, 0.36, 1];

const heroContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.02,
    },
  },
};

const heroItemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: EASE_ENTER,
    },
  },
};

const TEAM_ICONS: Record<
  TeamPillarCopy["id"],
  React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>
> = {
  architecture: Cpu,
  ux: Layers,
  security: ShieldCheck,
};

const CASE_STUDY_IMAGES: Record<CaseStudyCopy["previewVariant"], string> = {
  employment: "/st/images/case-employment.webp",
  nursery: "/st/images/case-nursery.webp",
  sports: "/st/images/case-sports.webp",
  budget: "/st/images/case-budget.webp",
  museum: "/st/images/case-museum.webp",
};

type CaseFilterKey = "all" | CaseStudyCopy["filterGroup"];

export function LandingPage({ locale }: { locale: Locale }) {
  const copy = DICTIONARY[locale];
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [caseFilter, setCaseFilter] = useState<CaseFilterKey>("all");

  const getCaseHref = (slug: string) =>
    locale === "tr" ? `/vaka/${slug}` : `/en/case/${slug}`;

  const visibleCases =
    caseFilter === "all"
      ? copy.caseStudies.items
      : copy.caseStudies.items.filter((item) => item.filterGroup === caseFilter);

  const caseFilterOptions: { key: CaseFilterKey; label: string }[] = [
    { key: "all", label: copy.caseStudies.filterLabels.all },
    { key: "municipality", label: copy.caseStudies.filterLabels.municipality },
    { key: "culture", label: copy.caseStudies.filterLabels.culture },
    { key: "sports", label: copy.caseStudies.filterLabels.sports },
    { key: "education", label: copy.caseStudies.filterLabels.education },
    { key: "transparency", label: copy.caseStudies.filterLabels.transparency },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div
        id="top"
        className="relative min-h-screen bg-white text-slate-900 selection:bg-slate-900 selection:text-white"
      >
        <SiteHeader
          locale={locale}
          isMobileMenuOpen={isMobileMenuOpen}
          setIsMobileMenuOpen={setIsMobileMenuOpen}
        />

        <main
          id="main-content"
          tabIndex={-1}
          inert={isMobileMenuOpen || undefined}
          className="focus:outline-none"
        >
          {/* ============================================================== */}
          {/* 1. HERO SECTION (Single load-once entrance, clean split)       */}
          {/* ============================================================== */}
          <section className="relative overflow-hidden bg-white">
            <NirengiPattern
              variant="light"
              className="absolute inset-0 h-full w-full opacity-60"
            />

            <div className="relative mx-auto max-w-7xl px-6 pb-16 pt-12 md:px-10 md:pb-24 md:pt-16">
              <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
                <motion.div
                  variants={heroContainerVariants}
                  initial="hidden"
                  animate="visible"
                  className="lg:col-span-7"
                >
                  <motion.p
                    variants={heroItemVariants}
                    className="mb-5 text-[13px] font-medium text-blue-900"
                  >
                    {copy.hero.eyebrow}
                  </motion.p>

                  <motion.h1
                    variants={heroItemVariants}
                    className="text-4xl font-medium leading-[1.06] tracking-[-0.03em] text-slate-900 sm:text-5xl md:text-6xl"
                  >
                    {copy.hero.headlineStart} {copy.hero.headlineAccent}
                  </motion.h1>

                  <motion.p
                    variants={heroItemVariants}
                    className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 md:text-lg"
                  >
                    {copy.hero.subtitle}
                  </motion.p>

                  <motion.div
                    variants={heroItemVariants}
                    className="mt-8 flex flex-wrap items-center gap-3"
                  >
                    <Button
                      asChild
                      className="nt-btn h-11 rounded-lg bg-slate-900 px-6 text-[15px] font-medium text-white hover:bg-slate-800"
                    >
                      <a
                        href={`mailto:info@normturk.dev?subject=${copy.hero.primaryCtaSubject}`}
                        className="inline-flex items-center gap-2"
                      >
                        <span>{copy.hero.primaryCta}</span>
                        <ArrowRight
                          className="nt-arrow h-4 w-4"
                          aria-hidden={true}
                        />
                      </a>
                    </Button>

                    <Button
                      asChild
                      variant="outline"
                      className="nt-btn h-11 rounded-lg border-slate-300 bg-white px-6 text-[15px] font-medium text-slate-900 hover:border-slate-400 hover:bg-slate-50"
                    >
                      <a href="#vaka-calismalari">{copy.hero.secondaryCta}</a>
                    </Button>
                  </motion.div>

                  <motion.div
                    variants={heroItemVariants}
                    className="mt-12 grid grid-cols-2 gap-6 border-t border-slate-200 pt-6 sm:grid-cols-4"
                  >
                    {copy.hero.specs.map((spec) => (
                      <div key={spec.label} className="space-y-1">
                        <p className="text-[13px] font-medium text-slate-500">
                          {spec.label}
                        </p>
                        <p className="text-sm font-semibold tracking-tight text-slate-900">
                          {spec.value}
                        </p>
                      </div>
                    ))}
                  </motion.div>
                </motion.div>

                <div className="lg:col-span-5">
                  <HeroPreview locale={locale} preview={copy.hero.preview} />
                </div>
              </div>
            </div>
          </section>

          {/* ============================================================== */}
          {/* 2. SOLUTIONS BY INSTITUTION TYPE (Interactive Tab Showcase)    */}
          {/* ============================================================== */}
          <SolutionsTabs solutions={copy.solutions} />

          {/* ============================================================== */}
          {/* 3. HİZMETLER / SERVICES — CLEAN 2x2 ARCHITECTURAL GRID         */}
          {/* ============================================================== */}
          <section
            id="hizmetler"
            className="scroll-mt-20 bg-white py-24 md:py-28"
          >
            <div className="mx-auto max-w-7xl px-6 md:px-10">
              <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <div className="max-w-2xl">
                  <p className="text-[13px] font-medium text-blue-900">
                    {copy.services.eyebrow}
                  </p>
                  <h2 className="mt-2.5 text-3xl font-medium tracking-tight text-slate-900 md:text-5xl">
                    {copy.services.title}
                  </h2>
                </div>
                <p className="max-w-md text-base leading-relaxed text-slate-600">
                  {copy.services.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
                {/* Card 1 */}
                <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-8 md:col-span-7">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <Building2
                        className="h-5 w-5 text-blue-900"
                        aria-hidden={true}
                      />
                      <span className="text-[13px] font-medium text-slate-500">
                        {copy.services.card1.badge}
                      </span>
                    </div>
                    <h3 className="mt-6 text-2xl font-medium tracking-tight text-slate-900">
                      {copy.services.card1.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600">
                      {copy.services.card1.description}
                    </p>
                  </div>

                  <div className="mt-8 grid grid-cols-1 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-3">
                    {copy.services.card1.nodes.map((node) => (
                      <div key={node.title}>
                        <p className="text-[13px] font-medium text-slate-500">
                          {node.title}
                        </p>
                        <p className="mt-1 text-sm font-semibold text-slate-900">
                          {node.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card 2 */}
                <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-8 md:col-span-5">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <Briefcase
                        className="h-5 w-5 text-blue-900"
                        aria-hidden={true}
                      />
                      <span className="text-[13px] font-medium text-slate-500">
                        {copy.services.card2.badge}
                      </span>
                    </div>
                    <h3 className="mt-6 text-2xl font-medium tracking-tight text-slate-900">
                      {copy.services.card2.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-slate-600">
                      {copy.services.card2.description}
                    </p>
                  </div>

                  <ul className="mt-8 space-y-2.5 border-t border-slate-200 pt-6">
                    {copy.services.card2.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2.5 text-sm font-medium text-slate-700"
                      >
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-blue-900"
                          aria-hidden={true}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card 3 */}
                <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-8 md:col-span-5">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <GraduationCap
                        className="h-5 w-5 text-blue-900"
                        aria-hidden={true}
                      />
                      <span className="text-[13px] font-medium text-slate-500">
                        {copy.services.card3.badge}
                      </span>
                    </div>
                    <h3 className="mt-6 text-2xl font-medium tracking-tight text-slate-900">
                      {copy.services.card3.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-slate-600">
                      {copy.services.card3.description}
                    </p>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-2 border-t border-slate-200 pt-6">
                    {copy.services.card3.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-slate-200 bg-white px-3 py-1 text-[13px] font-medium text-slate-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card 4 (Engineering Standards without stat-strip clutter) */}
                <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-8 md:col-span-7">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <Gauge
                        className="h-5 w-5 text-blue-900"
                        aria-hidden={true}
                      />
                      <span className="text-[13px] font-medium text-slate-500">
                        {copy.services.card4.badge}
                      </span>
                    </div>
                    <h3 className="mt-6 text-2xl font-medium tracking-tight text-slate-900">
                      {copy.services.card4.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600">
                      {copy.services.card4.description}
                    </p>
                  </div>

                  <div className="mt-8 grid grid-cols-1 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-2">
                    {copy.standards.items.map((standard) => (
                      <div key={standard.id} className="space-y-1">
                        <p className="text-sm font-semibold text-slate-900">
                          {standard.title}
                        </p>
                        <p className="text-sm leading-relaxed text-slate-600">
                          {standard.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ============================================================== */}
          {/* 4. VAKA ÇALIŞMALARI / CASE STUDIES                             */}
          {/* ============================================================== */}
          <section
            id="vaka-calismalari"
            className="scroll-mt-20 bg-[#F8FAFC] py-24 md:py-28"
          >
            <div className="mx-auto max-w-7xl px-6 md:px-10">
              <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <div className="max-w-2xl">
                  <p className="text-[13px] font-medium text-blue-900">
                    {copy.caseStudies.eyebrow}
                  </p>
                  <h2 className="mt-2.5 text-3xl font-medium tracking-tight text-slate-900 md:text-5xl">
                    {copy.caseStudies.title}
                  </h2>
                </div>
                <p className="max-w-md text-base leading-relaxed text-slate-600">
                  {copy.caseStudies.subtitle}
                </p>
              </div>

              {/* Filter Bar */}
              <div
                role="group"
                aria-label={copy.caseStudies.eyebrow}
                className="mb-10 flex flex-wrap items-center gap-2"
              >
                {caseFilterOptions.map((opt) => {
                  const isActive = caseFilter === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setCaseFilter(opt.key)}
                      className={cn(
                        "rounded-lg border px-4 py-2 text-sm font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-900",
                        isActive
                          ? "border-slate-900 bg-slate-900 text-white"
                          : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-900"
                      )}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                {visibleCases.map((study) => (
                  <article
                    key={study.slug}
                    className="nt-card-link group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white"
                  >
                    <div>
                      <Link
                        href={getCaseHref(study.slug)}
                        className="relative block aspect-[4/3] overflow-hidden bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-900"
                      >
                        <Image
                          src={CASE_STUDY_IMAGES[study.previewVariant]}
                          alt={study.ariaLabel}
                          width={960}
                          height={720}
                          loading="lazy"
                          className="nt-zoom h-full w-full object-cover"
                        />

                        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-md bg-slate-950/90 px-3 py-1 text-[13px] font-medium text-white">
                          {study.productionScreens && (
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                            />
                          )}
                          <span>{study.badge}</span>
                        </span>
                      </Link>

                      <div className="p-7 pb-0">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[13px]">
                          <span className="font-medium text-slate-500">
                            {study.category}
                          </span>
                          <span className="font-semibold text-blue-900">
                            {study.impact}
                          </span>
                        </div>
                        <h3 className="mt-2.5 text-xl font-medium tracking-tight text-slate-900">
                          <Link
                            href={getCaseHref(study.slug)}
                            className="hover:text-blue-900 focus:outline-none focus-visible:underline"
                          >
                            {study.title}
                          </Link>
                        </h3>
                        <p className="mt-2.5 text-base leading-relaxed text-slate-600">
                          {study.summary}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-slate-100 px-7 py-5">
                      <span className="text-[13px] font-medium text-slate-500">
                        {study.clientType}
                      </span>
                      <Link
                        href={getCaseHref(study.slug)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 transition-colors hover:text-blue-900"
                      >
                        <span>{copy.caseStudies.detailLinkLabel}</span>
                        <ArrowRight
                          className="nt-arrow h-4 w-4"
                          aria-hidden={true}
                        />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* ============================================================== */}
          {/* 5. MİMARİ KARŞILAŞTIRMA / LEGACY CMS VS NORMTÜRK               */}
          {/* ============================================================== */}
          <ArchitectureComparison locale={locale} />

          {/* ============================================================== */}
          {/* 6. ÇALIŞMA SÜRECİ / DELIVERY PROCESS TIMELINE                  */}
          {/* ============================================================== */}
          <section
            id="surec"
            className="scroll-mt-20 bg-[#F8FAFC] py-24 md:py-28"
          >
            <div className="mx-auto max-w-7xl px-6 md:px-10">
              <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <div className="max-w-2xl">
                  <p className="text-[13px] font-medium text-blue-900">
                    {copy.process.eyebrow}
                  </p>
                  <h2 className="mt-2.5 text-3xl font-medium tracking-tight text-slate-900 md:text-5xl">
                    {copy.process.title}
                  </h2>
                </div>
                <p className="max-w-md text-base leading-relaxed text-slate-600">
                  {copy.process.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-5">
                {copy.process.steps.map((item) => (
                  <div
                    key={item.step}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[13px] font-semibold text-blue-900">
                          {item.step}
                        </span>
                        <span className="text-[13px] font-medium text-slate-500">
                          {item.duration}
                        </span>
                      </div>
                      <h3 className="mt-5 text-lg font-medium tracking-tight text-slate-900">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-base leading-relaxed text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ============================================================== */}
          {/* 7. HAKKIMIZDA / CORPORATE ENGINEERING TEAM                     */}
          {/* ============================================================== */}
          <section
            id="hakkimizda"
            className="scroll-mt-20 bg-white py-24 md:py-28"
          >
            <div className="mx-auto max-w-7xl px-6 md:px-10">
              <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <p className="text-[13px] font-medium text-blue-900">
                    {copy.about.eyebrow}
                  </p>
                  <h2 className="mt-2.5 text-3xl font-medium tracking-tight text-slate-900 md:text-4xl">
                    {copy.about.title}
                  </h2>
                  <p className="mt-5 text-base font-medium leading-relaxed text-slate-800">
                    {copy.about.lead}
                  </p>
                  <p className="mt-4 text-base leading-relaxed text-slate-600">
                    {copy.about.body}
                  </p>
                  <div className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-slate-700">
                    <Users
                      className="h-4 w-4 text-blue-900"
                      aria-hidden={true}
                    />
                    <span>{copy.about.locationBadge}</span>
                  </div>
                </div>

                <div className="divide-y divide-slate-200 border-y border-slate-200 lg:col-span-7">
                  {copy.about.teamPillars.map((pillar) => {
                    const Icon = TEAM_ICONS[pillar.id];
                    return (
                      <div
                        key={pillar.id}
                        className="flex flex-col gap-4 py-6 sm:flex-row sm:items-start sm:justify-between"
                      >
                        <div className="flex items-start gap-4">
                          <Icon
                            className="mt-1 h-5 w-5 shrink-0 text-blue-900"
                            aria-hidden={true}
                          />
                          <div>
                            <h3 className="text-lg font-medium tracking-tight text-slate-900">
                              {pillar.role}
                            </h3>
                            <p className="mt-1.5 text-base leading-relaxed text-slate-600">
                              {pillar.description}
                            </p>
                          </div>
                        </div>
                        <span className="shrink-0 self-start text-[13px] font-medium text-slate-500">
                          {pillar.focus}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* ============================================================== */}
          {/* 8. SIK SORULAN SORULAR / OPEN FAQ (No hidden accordions)       */}
          {/* ============================================================== */}
          <section
            id="sss"
            className="scroll-mt-20 bg-[#F8FAFC] py-24 md:py-28"
          >
            <div className="mx-auto max-w-7xl px-6 md:px-10">
              <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <div className="max-w-2xl">
                  <p className="text-[13px] font-medium text-blue-900">
                    {copy.faq.eyebrow}
                  </p>
                  <h2 className="mt-2.5 text-3xl font-medium tracking-tight text-slate-900 md:text-4xl">
                    {copy.faq.title}
                  </h2>
                </div>
                <p className="max-w-md text-base leading-relaxed text-slate-600">
                  {copy.faq.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-x-12 gap-y-10 border-t border-slate-200 pt-10 md:grid-cols-2">
                {copy.faq.items.map((item) => (
                  <div key={item.question} className="space-y-2.5">
                    <h3 className="text-lg font-medium tracking-tight text-slate-900">
                      {item.question}
                    </h3>
                    <p className="text-base leading-relaxed text-slate-600">
                      {item.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>

        {/* ============================================================== */}
        {/* 9. UNIFIED CLOSING CTA & FOOTER (footer.closing)               */}
        {/* ============================================================== */}
        <SiteFooter
          locale={locale}
          inert={isMobileMenuOpen}
          closingSlot={
            <div>
              <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
                <div className="max-w-2xl">
                  <p className="text-[13px] font-medium text-blue-300">
                    {copy.closingCta.eyebrow}
                  </p>
                  <h2 className="mt-3 text-3xl font-medium tracking-tight text-white md:text-5xl">
                    {copy.closingCta.title}
                  </h2>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
                    {copy.closingCta.subtitle}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Button
                    asChild
                    className="nt-btn h-11 rounded-lg bg-white px-6 text-[15px] font-medium text-slate-950 hover:bg-slate-100"
                  >
                    <a
                      href="mailto:info@normturk.dev"
                      className="inline-flex items-center gap-2"
                    >
                      <Mail className="h-4 w-4" aria-hidden={true} />
                      <span>{copy.closingCta.primaryCta}</span>
                      <ArrowUpRight
                        className="nt-arrow h-4 w-4"
                        aria-hidden={true}
                      />
                    </a>
                  </Button>

                  <CopyEmailButton
                    locale={locale}
                    variant="dark"
                    className="h-11 px-4 text-sm"
                  />
                </div>
              </div>

              <ScopeBuilder locale={locale} />
            </div>
          }
        />
      </div>
    </MotionConfig>
  );
}
