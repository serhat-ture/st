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
  ChevronDown,
  Cpu,
  FileText,
  Gauge,
  GraduationCap,
  Layers,
  Lock,
  Mail,
  Server,
  ShieldCheck,
  Users,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { ArchitectureComparison } from "@/components/ArchitectureComparison";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { DigitalReadinessQuiz } from "@/components/DigitalReadinessQuiz";
import { HeroPreview } from "@/components/HeroPreview";
import { MagneticWrapper } from "@/components/MagneticWrapper";
import { MarqueeStrip } from "@/components/MarqueeStrip";
import { NirengiPattern } from "@/components/NirengiPattern";
import { ScopeBuilder } from "@/components/ScopeBuilder";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { SolutionsTabs } from "@/components/SolutionsTabs";
import { SpotlightCard } from "@/components/SpotlightCard";
import { cn } from "@/lib/utils";
import {
  DICTIONARY,
  type CaseStudyCopy,
  type Locale,
  type TeamPillarCopy,
  type TrustStandardCopy,
} from "@/lib/i18n";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const heroContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

const heroHeadlineVariants: Variants = {
  hidden: { y: 16 },
  visible: {
    y: 0,
    transition: {
      duration: 0.75,
      ease: EASE_OUT_EXPO,
    },
  },
};

const heroItemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: EASE_OUT_EXPO,
    },
  },
};

const sectionRevealVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: EASE_OUT_EXPO,
    },
  },
};

const TRUST_ICONS: Record<
  TrustStandardCopy["id"],
  React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>
> = {
  uptime: Server,
  privacy: ShieldCheck,
  security: Lock,
  speed: Zap,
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

  const legalHref = locale === "tr" ? "/kvkk" : "/en/privacy";
  const briefHref = locale === "tr" ? "/kurumsal-ozet" : "/en/executive-brief";
  const trustHref = locale === "tr" ? "/guven-merkezi" : "/en/trust-center";
  const trustButtonLabel =
    locale === "tr" ? "Güven Merkezi" : "Trust Center";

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
          {/* 1. HERO SECTION                                                */}
          {/* ============================================================== */}
          <section className="relative overflow-hidden border-b border-slate-200/70 bg-white">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-grid-slate-100 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_55%,transparent_100%)]"
            />
            <NirengiPattern
              variant="light"
              className="absolute inset-0 h-full w-full opacity-75"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[860px] -translate-x-1/2 rounded-full bg-gradient-to-b from-blue-900/[0.07] via-slate-400/[0.06] to-transparent blur-3xl"
            />

            <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-16 md:px-10 md:pb-28 md:pt-24">
              <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
                <motion.div
                  variants={heroContainerVariants}
                  initial="hidden"
                  animate="visible"
                  className="lg:col-span-7"
                >
                  <motion.div
                    variants={heroItemVariants}
                    className="mb-7 inline-flex"
                  >
                    <span className="inline-flex items-center gap-2.5 rounded-full border border-slate-200/90 bg-white/90 px-4 py-1.5 text-xs font-medium tracking-wide text-slate-600 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.9)] backdrop-blur-sm">
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-900" />
                      {copy.hero.eyebrow}
                    </span>
                  </motion.div>

                  <motion.h1
                    variants={heroHeadlineVariants}
                    className="text-4xl font-semibold leading-[1.04] tracking-tighter text-slate-900 sm:text-5xl md:text-6xl xl:text-7xl"
                  >
                    {copy.hero.headlineStart}{" "}
                    <span className="bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 bg-clip-text text-transparent">
                      {copy.hero.headlineAccent}
                    </span>
                  </motion.h1>

                  <motion.p
                    variants={heroItemVariants}
                    className="mt-7 max-w-xl text-base leading-relaxed text-slate-500 md:text-lg"
                  >
                    {copy.hero.subtitle}
                  </motion.p>

                  <motion.div
                    variants={heroItemVariants}
                    className="mt-9 flex flex-wrap items-center gap-4"
                  >
                    <MagneticWrapper>
                      <Button
                        asChild
                        size="lg"
                        className="h-12 rounded-xl bg-slate-900 px-7 text-sm font-medium text-white shadow-[0_12px_30px_-10px_rgba(15,23,42,0.45)] transition-all duration-300 hover:bg-slate-800"
                      >
                        <a
                          href={`mailto:info@normturk.dev?subject=${copy.hero.primaryCtaSubject}`}
                          className="inline-flex items-center gap-2.5"
                        >
                          <span>{copy.hero.primaryCta}</span>
                          <ArrowRight className="h-4 w-4" aria-hidden={true} />
                        </a>
                      </Button>
                    </MagneticWrapper>

                    <Button
                      asChild
                      variant="outline"
                      size="lg"
                      className="h-12 rounded-xl border-slate-200 bg-white/80 px-7 text-sm font-medium text-slate-700 backdrop-blur-sm transition-colors duration-200 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
                    >
                      <a href="#hizmetler">{copy.hero.secondaryCta}</a>
                    </Button>
                  </motion.div>

                  <motion.div
                    variants={heroItemVariants}
                    className="mt-12 grid grid-cols-2 gap-5 border-t border-slate-200/80 pt-7 sm:grid-cols-4"
                  >
                    {copy.hero.specs.map((spec) => (
                      <div key={spec.label} className="space-y-1">
                        <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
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
          {/* 2. INSTITUTION TYPE MARQUEE STRIP                              */}
          {/* ============================================================== */}
          <MarqueeStrip
            label={copy.institutionStrip.label}
            items={copy.institutionStrip.items}
            locale={locale}
          />

          {/* ============================================================== */}
          {/* 3. HİZMETLER / SERVICES — BENTO GRID                           */}
          {/* ============================================================== */}
          <section
            id="hizmetler"
            className="scroll-mt-20 bg-white py-24 md:py-32"
          >
            <div className="mx-auto max-w-7xl px-6 md:px-10">
              <motion.div
                variants={sectionRevealVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="mb-14 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end"
              >
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-900">
                    {copy.services.eyebrow}
                  </p>
                  <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 md:text-5xl">
                    {copy.services.title}
                  </h2>
                </div>
                <p className="max-w-md text-base leading-relaxed text-slate-500">
                  {copy.services.subtitle}
                </p>
              </motion.div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
                {/* Bento Card 1 */}
                <SpotlightCard
                  variants={sectionRevealVariants}
                  className="md:col-span-7"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-blue-900/[0.04] blur-2xl"
                  />

                  <div className="relative flex items-start justify-between gap-4">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-800 shadow-xs">
                      <Building2 className="h-5 w-5" aria-hidden={true} />
                    </div>
                    <span className="rounded-full border border-slate-200/80 bg-white px-3 py-1 text-[11px] font-medium text-slate-500">
                      {copy.services.card1.badge}
                    </span>
                  </div>

                  <div className="relative mt-8">
                    <h3 className="text-2xl font-semibold tracking-tight text-slate-900">
                      {copy.services.card1.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-500 md:text-base">
                      {copy.services.card1.description}
                    </p>
                  </div>

                  <div className="relative mt-8 grid grid-cols-3 gap-3 rounded-2xl border border-slate-200/80 bg-white p-4">
                    {copy.services.card1.nodes.map((node) => (
                      <div
                        key={node.title}
                        className="rounded-xl border border-slate-100 bg-slate-50/70 p-3"
                      >
                        <p className="text-[11px] text-slate-400">
                          {node.title}
                        </p>
                        <p className="mt-1 text-xs font-semibold text-slate-800">
                          {node.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </SpotlightCard>

                {/* Bento Card 2 */}
                <SpotlightCard
                  variants={sectionRevealVariants}
                  className="md:col-span-5"
                >
                  <div className="relative flex items-start justify-between gap-4">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-800 shadow-xs">
                      <Briefcase className="h-5 w-5" aria-hidden={true} />
                    </div>
                    <span className="rounded-full border border-slate-200/80 bg-white px-3 py-1 text-[11px] font-medium text-slate-500">
                      {copy.services.card2.badge}
                    </span>
                  </div>

                  <div className="relative mt-8">
                    <h3 className="text-2xl font-semibold tracking-tight text-slate-900">
                      {copy.services.card2.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-500 md:text-base">
                      {copy.services.card2.description}
                    </p>
                  </div>

                  <div className="relative mt-8 space-y-2.5 rounded-2xl border border-slate-200/80 bg-white p-4">
                    {copy.services.card2.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-2.5 text-xs font-medium text-slate-700"
                      >
                        <CheckCircle2
                          className="h-3.5 w-3.5 shrink-0 text-blue-900"
                          aria-hidden={true}
                        />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </SpotlightCard>

                {/* Bento Card 3 */}
                <SpotlightCard
                  variants={sectionRevealVariants}
                  className="md:col-span-5"
                >
                  <div className="relative flex items-start justify-between gap-4">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-800 shadow-xs">
                      <GraduationCap className="h-5 w-5" aria-hidden={true} />
                    </div>
                    <span className="rounded-full border border-slate-200/80 bg-white px-3 py-1 text-[11px] font-medium text-slate-500">
                      {copy.services.card3.badge}
                    </span>
                  </div>

                  <div className="relative mt-8">
                    <h3 className="text-2xl font-semibold tracking-tight text-slate-900">
                      {copy.services.card3.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-500 md:text-base">
                      {copy.services.card3.description}
                    </p>
                  </div>

                  <div className="relative mt-8 flex flex-wrap gap-2">
                    {copy.services.card3.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>

                {/* Bento Card 4 */}
                <SpotlightCard
                  variants={sectionRevealVariants}
                  className="md:col-span-7"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-blue-900/[0.05] blur-2xl"
                  />

                  <div className="relative flex items-start justify-between gap-4">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-800 shadow-xs">
                      <Gauge className="h-5 w-5" aria-hidden={true} />
                    </div>
                    <span className="rounded-full border border-slate-200/80 bg-white px-3 py-1 text-[11px] font-medium text-slate-500">
                      {copy.services.card4.badge}
                    </span>
                  </div>

                  <div className="relative mt-8">
                    <h3 className="text-2xl font-semibold tracking-tight text-slate-900">
                      {copy.services.card4.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-500 md:text-base">
                      {copy.services.card4.description}
                    </p>
                  </div>

                  <div className="relative mt-8 grid grid-cols-2 gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 sm:grid-cols-4">
                    {copy.services.card4.metrics.map((item) => (
                      <div key={item.metric} className="space-y-2">
                        <div className="flex items-baseline justify-between">
                          <span className="text-[11px] font-medium text-slate-500">
                            {item.metric}
                          </span>
                          <span className="text-sm font-bold tracking-tight text-slate-900">
                            {item.score}
                          </span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                          <div className="h-full w-full rounded-full bg-gradient-to-r from-slate-900 to-blue-900" />
                        </div>
                      </div>
                    ))}
                  </div>
                </SpotlightCard>
              </div>
            </div>
          </section>

          {/* ============================================================== */}
          {/* 4. SOLUTIONS BY INSTITUTION TYPE (TABBED)                      */}
          {/* ============================================================== */}
          <SolutionsTabs solutions={copy.solutions} />

          {/* ============================================================== */}
          {/* 5. TEKNOLOJİK GÜVEN VE STANDARTLAR (ANIMATED COUNTERS)         */}
          {/* ============================================================== */}
          <section
            id="standartlar"
            className="scroll-mt-20 border-y border-slate-200/80 bg-white py-20 md:py-28"
          >
            <div className="mx-auto max-w-7xl px-6 md:px-10">
              <motion.div
                variants={sectionRevealVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="mb-12 max-w-2xl"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                  {copy.standards.eyebrow}
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
                  {copy.standards.title}
                </h2>
              </motion.div>

              <div className="grid grid-cols-1 divide-y divide-slate-200/80 rounded-3xl border border-slate-200/90 bg-[#FAFAFA] md:grid-cols-4 md:divide-x md:divide-y-0">
                {copy.standards.items.map((standard) => {
                  const Icon = TRUST_ICONS[standard.id];
                  return (
                    <motion.div
                      key={standard.title}
                      variants={sectionRevealVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, amount: 0.2 }}
                      className="flex flex-col justify-between p-8"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <Icon
                            className="h-5 w-5 text-slate-400"
                            aria-hidden={true}
                          />
                          <span className="text-xs font-semibold tracking-tight text-blue-900">
                            <AnimatedCounter
                              target={standard.metricNumber}
                              decimals={standard.metricDecimals}
                              prefix={standard.metricPrefix}
                              suffix={standard.metricSuffix}
                            />
                          </span>
                        </div>
                        <h3 className="mt-6 text-lg font-semibold tracking-tight text-slate-900">
                          {standard.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-slate-500">
                          {standard.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* ============================================================== */}
          {/* 6. ÇALIŞMA SÜRECİ / DELIVERY PROCESS TIMELINE                  */}
          {/* ============================================================== */}
          <section
            id="surec"
            className="scroll-mt-20 border-b border-slate-200/80 bg-[#FAFAFA] py-24 md:py-32"
          >
            <div className="mx-auto max-w-7xl px-6 md:px-10">
              <motion.div
                variants={sectionRevealVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
              >
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-900">
                    {copy.process.eyebrow}
                  </p>
                  <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 md:text-5xl">
                    {copy.process.title}
                  </h2>
                </div>
                <p className="max-w-md text-base leading-relaxed text-slate-500">
                  {copy.process.subtitle}
                </p>
              </motion.div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
                {copy.process.steps.map((item) => (
                  <motion.div
                    key={item.step}
                    variants={sectionRevealVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.9)]"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-semibold text-blue-900">
                          {item.step}
                        </span>
                        <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-medium text-slate-500">
                          {item.duration}
                        </span>
                      </div>
                      <h3 className="mt-5 text-base font-semibold tracking-tight text-slate-900">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-500">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* ============================================================== */}
          {/* 7. VAKA ÇALIŞMALARI / CASE STUDIES                             */}
          {/* ============================================================== */}
          <section
            id="vaka-calismalari"
            className="scroll-mt-20 bg-white py-24 md:py-32"
          >
            <div className="mx-auto max-w-7xl px-6 md:px-10">
              <motion.div
                variants={sectionRevealVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
              >
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-900">
                    {copy.caseStudies.eyebrow}
                  </p>
                  <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 md:text-5xl">
                    {copy.caseStudies.title}
                  </h2>
                </div>
                <p className="max-w-md text-base leading-relaxed text-slate-500">
                  {copy.caseStudies.subtitle}
                </p>
              </motion.div>

              {/* Multi-tag Case Study Filter (Abraxas-inspired quick filtering) */}
              <div
                role="group"
                aria-label={copy.caseStudies.eyebrow}
                className="mb-8 flex flex-wrap items-center gap-2"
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
                        "rounded-xl border px-4 py-2 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900",
                        isActive
                          ? "border-slate-900 bg-slate-900 text-white"
                          : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
                      )}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                {visibleCases.map((study) => (
                  <motion.article
                    key={study.slug}
                    variants={sectionRevealVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    className="group flex flex-col justify-between"
                  >
                    <div>
                      <Link
                        href={getCaseHref(study.slug)}
                        className="relative block aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-4"
                      >
                        <div className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-focus-within:scale-105">
                          <Image
                            src={CASE_STUDY_IMAGES[study.previewVariant]}
                            alt={study.ariaLabel}
                            width={960}
                            height={720}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        </div>

                        {/* Case Badge (distinguishing real anonymized builds vs concept blueprints) */}
                        <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-slate-950/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                          {study.productionScreens && (
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                            />
                          )}
                          <span>{study.badge}</span>
                        </span>

                        <div
                          className={cn(
                            "absolute inset-0 flex flex-col justify-end bg-gradient-to-t p-6 opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 group-focus-within:opacity-100",
                            study.scrimClass
                          )}
                        >
                          <span className="translate-y-2 text-[11px] font-medium uppercase tracking-widest text-slate-300 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-focus-within:translate-y-0">
                            {study.clientType}
                          </span>
                          <h3 className="mt-1 translate-y-3 text-xl font-semibold tracking-tight text-white transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-focus-within:translate-y-0">
                            {study.title}
                          </h3>
                        </div>
                      </Link>

                      <div className="mt-5 flex items-center justify-between gap-3">
                        <span className="text-xs font-medium text-slate-400">
                          {study.category}
                        </span>
                        <span className="text-xs font-semibold text-slate-700">
                          {study.impact}
                        </span>
                      </div>
                      <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-slate-900">
                        {study.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-500">
                        {study.summary}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {study.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 border-t border-slate-100 pt-4">
                      <Link
                        href={getCaseHref(study.slug)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 transition-colors hover:text-blue-900"
                      >
                        <span>{copy.caseStudies.detailLinkLabel}</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden={true}
                        />
                      </Link>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>

          {/* ============================================================== */}
          {/* 8. HAKKIMIZDA / CORPORATE ENGINEERING TEAM                     */}
          {/* ============================================================== */}
          <section
            id="hakkimizda"
            className="relative scroll-mt-20 overflow-hidden border-y border-slate-200/80 bg-[#FAFAFA] py-24 md:py-32"
          >
            <NirengiPattern
              variant="light"
              className="absolute inset-0 h-full w-full opacity-60"
            />
            <div className="relative mx-auto max-w-7xl px-6 md:px-10">
              <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
                <motion.div
                  variants={sectionRevealVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  className="lg:col-span-5"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-900">
                    {copy.about.eyebrow}
                  </p>
                  <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
                    {copy.about.title}
                  </h2>
                  <p className="mt-5 text-base font-medium leading-relaxed text-slate-700">
                    {copy.about.lead}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-500 md:text-base">
                    {copy.about.body}
                  </p>
                  <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-600">
                    <Users className="h-3.5 w-3.5 text-blue-900" aria-hidden={true} />
                    <span>{copy.about.locationBadge}</span>
                  </div>
                </motion.div>

                <div className="grid grid-cols-1 gap-4 lg:col-span-7">
                  {copy.about.teamPillars.map((pillar) => {
                    const Icon = TEAM_ICONS[pillar.id];
                    return (
                      <motion.div
                        key={pillar.id}
                        variants={sectionRevealVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        className="flex flex-col gap-4 rounded-2xl border border-slate-200/90 bg-white p-6 sm:flex-row sm:items-start sm:justify-between"
                      >
                        <div className="flex items-start gap-4">
                          <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-800">
                            <Icon className="h-5 w-5" aria-hidden={true} />
                          </div>
                          <div>
                            <h3 className="text-base font-semibold tracking-tight text-slate-900">
                              {pillar.role}
                            </h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
                              {pillar.description}
                            </p>
                          </div>
                        </div>
                        <span className="shrink-0 self-start rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-medium text-slate-600">
                          {pillar.focus}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* ============================================================== */}
          {/* 9. MİMARİ KARŞILAŞTIRMA / LEGACY CMS VS NORMTÜRK               */}
          {/* ============================================================== */}
          <ArchitectureComparison locale={locale} />

          {/* ============================================================== */}
          {/* 10. TEKNOLOJİ YIĞINI / TECHNOLOGY STACK                        */}
          {/* ============================================================== */}
          <section className="bg-white py-20 md:py-28">
            <div className="mx-auto max-w-7xl px-6 md:px-10">
              <motion.div
                variants={sectionRevealVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end"
              >
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                    {copy.techStack.eyebrow}
                  </p>
                  <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
                    {copy.techStack.title}
                  </h2>
                </div>
                <p className="max-w-md text-sm leading-relaxed text-slate-500 md:text-base">
                  {copy.techStack.subtitle}
                </p>
              </motion.div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {copy.techStack.items.map((tech) => (
                  <div
                    key={tech.name}
                    className="rounded-2xl border border-slate-200/80 bg-[#FAFAFA] p-6 transition-colors hover:border-slate-300"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-900">
                      {tech.category}
                    </p>
                    <h3 className="mt-2 text-base font-semibold tracking-tight text-slate-900">
                      {tech.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
                      {tech.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ============================================================== */}
          {/* 10. SIK SORULAN SORULAR / FAQ                                  */}
          {/* ============================================================== */}
          <section className="border-t border-slate-200/80 bg-[#FAFAFA] py-24 md:py-28">
            <div className="mx-auto max-w-4xl px-6 md:px-10">
              <motion.div
                variants={sectionRevealVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="mb-12 text-center"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-900">
                  {copy.faq.eyebrow}
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
                  {copy.faq.title}
                </h2>
                <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-slate-500">
                  {copy.faq.subtitle}
                </p>
              </motion.div>

              <div className="space-y-3">
                {copy.faq.items.map((item) => (
                  <details
                    key={item.question}
                    className="group rounded-2xl border border-slate-200/90 bg-white p-6 transition-colors open:border-slate-300"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-semibold tracking-tight text-slate-900 focus:outline-none">
                      <span>{item.question}</span>
                      <ChevronDown
                        className="h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180"
                        aria-hidden={true}
                      />
                    </summary>
                    <p className="mt-4 text-sm leading-relaxed text-slate-500 md:text-base">
                      {item.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          {/* ============================================================== */}
          {/* 11. DİJİTAL STANDART ÖZ-DEĞERLENDİRME / READINESS CHECKUP     */}
          {/* ============================================================== */}
          <DigitalReadinessQuiz locale={locale} />

          {/* ============================================================== */}
          {/* 12. CLOSING CTA BAND                                           */}
          {/* ============================================================== */}
          <section className="bg-white py-20 md:py-24">
            <div className="mx-auto max-w-7xl px-6 md:px-10">
              <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 p-10 text-white md:p-16">
                <NirengiPattern
                  variant="dark"
                  className="absolute inset-0 h-full w-full opacity-80"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-blue-800/20 blur-3xl"
                />

                <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
                  <div className="max-w-2xl">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
                      {copy.closingCta.eyebrow}
                    </p>
                    <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-5xl">
                      {copy.closingCta.title}
                    </h2>
                    <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
                      {copy.closingCta.subtitle}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <MagneticWrapper>
                      <Button
                        asChild
                        size="lg"
                        className="h-12 rounded-xl bg-white px-7 text-sm font-semibold text-slate-900 hover:bg-slate-100"
                      >
                        <a
                          href="mailto:info@normturk.dev"
                          className="inline-flex items-center gap-2.5"
                        >
                          <Mail className="h-4 w-4" aria-hidden={true} />
                          <span>{copy.closingCta.primaryCta}</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden={true} />
                        </a>
                      </Button>
                    </MagneticWrapper>

                    <CopyEmailButton
                      locale={locale}
                      variant="dark"
                      className="h-12 px-5 text-sm"
                    />

                    <Button
                      asChild
                      variant="outline"
                      size="lg"
                      className="h-12 rounded-xl border-slate-700 bg-slate-900/70 px-5 text-sm font-medium text-slate-200 hover:border-slate-600 hover:bg-slate-900 hover:text-white"
                    >
                      <Link href={briefHref}>
                        <FileText className="h-4 w-4" aria-hidden={true} />
                        <span>{copy.closingCta.briefCta}</span>
                      </Link>
                    </Button>

                    <Button
                      asChild
                      variant="outline"
                      size="lg"
                      className="h-12 rounded-xl border-slate-700 bg-slate-900/70 px-5 text-sm font-medium text-slate-200 hover:border-slate-600 hover:bg-slate-900 hover:text-white"
                    >
                      <Link href={trustHref}>
                        <ShieldCheck className="h-4 w-4" aria-hidden={true} />
                        <span>{trustButtonLabel}</span>
                      </Link>
                    </Button>

                    <Button
                      asChild
                      variant="outline"
                      size="lg"
                      className="h-12 rounded-xl border-slate-700 bg-slate-900/70 px-5 text-sm font-medium text-slate-200 hover:border-slate-600 hover:bg-slate-900 hover:text-white"
                    >
                      <Link href={legalHref}>
                        <Lock className="h-4 w-4" aria-hidden={true} />
                        <span>{copy.closingCta.secondaryCta}</span>
                      </Link>
                    </Button>
                  </div>
                </div>

                {/* Client-side GDPR/KVKK-safe quick scope builder */}
                <div className="relative">
                  <ScopeBuilder locale={locale} />
                </div>
              </div>
            </div>
          </section>
        </main>

        <SiteFooter locale={locale} inert={isMobileMenuOpen} />
      </div>
    </MotionConfig>
  );
}
