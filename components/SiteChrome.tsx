"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { ArrowRight, ArrowUpRight, Mail, MapPin, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { MagneticWrapper } from "@/components/MagneticWrapper";
import { DICTIONARY, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function LanguageSwitcher({
  locale,
  label,
  trHref = "/",
  enHref = "/en",
  onSelect,
  className,
}: {
  locale: Locale;
  label: string;
  trHref?: string;
  enHref?: string;
  onSelect?: () => void;
  className?: string;
}) {
  return (
    <nav
      aria-label={label}
      className={cn(
        "inline-flex items-center rounded-xl border border-slate-200/90 bg-white/85 p-0.5 text-xs font-medium backdrop-blur-sm",
        className
      )}
    >
      <Link
        href={trHref}
        lang="tr"
        hrefLang="tr"
        aria-label="TR — Türkçe"
        aria-current={locale === "tr" ? "page" : undefined}
        onClick={onSelect}
        className={cn(
          "inline-flex min-h-8 items-center justify-center rounded-[10px] px-2.5 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900",
          locale === "tr"
            ? "bg-slate-900 text-white"
            : "text-slate-500 hover:text-slate-900"
        )}
      >
        TR
      </Link>
      <Link
        href={enHref}
        lang="en"
        hrefLang="en"
        aria-label="EN — English"
        aria-current={locale === "en" ? "page" : undefined}
        onClick={onSelect}
        className={cn(
          "inline-flex min-h-8 items-center justify-center rounded-[10px] px-2.5 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900",
          locale === "en"
            ? "bg-slate-900 text-white"
            : "text-slate-500 hover:text-slate-900"
        )}
      >
        EN
      </Link>
    </nav>
  );
}

interface SiteHeaderProps {
  locale: Locale;
  isSubpage?: boolean;
  trHref?: string;
  enHref?: string;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export function SiteHeader({
  locale,
  isSubpage = false,
  trHref = "/",
  enHref = "/en",
  isMobileMenuOpen,
  setIsMobileMenuOpen,
}: SiteHeaderProps) {
  const copy = DICTIONARY[locale];
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const topSentinelRef = useRef<HTMLDivElement | null>(null);
  const mobileMenuButtonRef = useRef<HTMLButtonElement | null>(null);
  const mobileDrawerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    const sentinel = topSentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsScrolled(!entry.isIntersecting),
      { threshold: 0 }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isSubpage) return;

    const sectionIds = copy.header.navItems.map((item) =>
      item.href.replace(/^#/, "")
    );
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.2, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isSubpage, copy.header.navItems]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    mobileDrawerRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
        mobileMenuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen, setIsMobileMenuOpen]);

  const homeBase = locale === "tr" ? "/" : "/en";
  const resolveHref = (hashHref: string) =>
    isSubpage ? `${homeBase}${hashHref}` : hashHref;

  const handleLogoClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (isSubpage) return;
    event.preventDefault();
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (window.location.hash) {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      );
    }
  };

  const closeMobileMenu = (restoreFocus = false) => {
    setIsMobileMenuOpen(false);
    if (restoreFocus) {
      mobileMenuButtonRef.current?.focus();
    }
  };

  const skipToContentLabel =
    locale === "tr" ? "İçeriğe Atla" : "Skip to main content";

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-slate-950 focus:px-4 focus:py-2.5 focus:text-xs focus:font-semibold focus:text-white focus:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
      >
        {skipToContentLabel}
      </a>

      <div
        ref={topSentinelRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 h-6 w-full"
      />

      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-colors duration-300",
          isScrolled || isMobileMenuOpen || isSubpage
            ? "border-b border-slate-200/80 bg-white/95 backdrop-blur-md shadow-[0_1px_24px_-12px_rgba(15,23,42,0.12)]"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:h-20 md:px-10">
          {isSubpage ? (
            <Link
              href={homeBase}
              className="group inline-flex items-baseline gap-0.5 rounded-sm text-xl font-semibold tracking-tighter text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-4"
            >
              <span>Norm</span>
              <span className="font-bold text-slate-900">Türk</span>
              <span
                aria-hidden="true"
                className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-blue-900 transition-transform duration-300 group-hover:scale-125"
              />
            </Link>
          ) : (
            <a
              href="#top"
              onClick={handleLogoClick}
              className="group inline-flex items-baseline gap-0.5 rounded-sm text-xl font-semibold tracking-tighter text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-4"
            >
              <span>Norm</span>
              <span className="font-bold text-slate-900">Türk</span>
              <span
                aria-hidden="true"
                className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-blue-900 transition-transform duration-300 group-hover:scale-125"
              />
            </a>
          )}

          <nav
            aria-label={copy.header.navLabel}
            className="hidden items-center gap-7 lg:gap-9 md:flex"
          >
            {copy.header.navItems.map((item) => {
              const isActive = !isSubpage && activeSection === item.href;
              return isSubpage ? (
                <Link
                  key={item.href}
                  href={resolveHref(item.href)}
                  className="group relative py-1 text-sm font-medium text-slate-500 transition-colors duration-200 hover:text-slate-900 focus:outline-none focus-visible:text-slate-900"
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-slate-900 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
                  />
                </Link>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "group relative py-1 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:text-slate-900",
                    isActive
                      ? "text-slate-900"
                      : "text-slate-500 hover:text-slate-900"
                  )}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-0 bottom-0 h-px origin-left bg-slate-900 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100"
                    )}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <LanguageSwitcher
              locale={locale}
              label={copy.header.languageNavLabel}
              trHref={trHref}
              enHref={enHref}
            />

            <MagneticWrapper className="hidden sm:inline-block">
              <Button
                asChild
                size="sm"
                className="relative h-10 rounded-xl border border-slate-800/80 bg-slate-900 px-5 text-sm font-medium text-white shadow-[0_0_24px_-6px_rgba(30,58,138,0.45)] transition-all duration-300 hover:bg-slate-800 hover:shadow-[0_0_32px_-4px_rgba(30,58,138,0.65)]"
              >
                <a
                  href="mailto:info@normturk.dev"
                  className="inline-flex items-center gap-2"
                >
                  <span>{copy.header.ctaLabel}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 opacity-80"
                    aria-hidden={true}
                  />
                </a>
              </Button>
            </MagneticWrapper>

            <button
              ref={mobileMenuButtonRef}
              type="button"
              aria-label={
                isMobileMenuOpen
                  ? copy.header.closeMenuLabel
                  : copy.header.openMenuLabel
              }
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/90 text-slate-800 transition-colors hover:border-slate-300 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 md:hidden"
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden={true} />
              ) : (
                <Menu className="h-5 w-5" aria-hidden={true} />
              )}
            </button>
          </div>
        </div>
        {!isSubpage && !prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ scaleX: scrollYProgress }}
            className="h-px w-full origin-left bg-gradient-to-r from-slate-900 via-blue-800 to-blue-600"
          />
        )}
      </header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              onClick={() => closeMobileMenu(true)}
              aria-hidden="true"
              className="fixed inset-0 top-16 z-40 bg-slate-950/25 backdrop-blur-xs md:hidden"
            />
            <motion.div
              key="mobile-drawer"
              id="mobile-nav-drawer"
              ref={mobileDrawerRef}
              tabIndex={-1}
              role="dialog"
              aria-modal="true"
              aria-label={copy.header.mobileDialogLabel}
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
              className="fixed inset-x-0 top-16 z-50 border-b border-slate-200 bg-white/95 px-6 pb-8 pt-4 shadow-xl backdrop-blur-md focus:outline-none md:hidden"
            >
              <nav
                aria-label={copy.header.mobileNavLabel}
                className="flex flex-col"
              >
                {copy.header.navItems.map((item) => {
                  const isActive = !isSubpage && activeSection === item.href;
                  return isSubpage ? (
                    <Link
                      key={item.href}
                      href={resolveHref(item.href)}
                      onClick={() => closeMobileMenu(false)}
                      className="flex items-center justify-between border-b border-slate-100 py-4 text-base font-medium text-slate-800 transition-colors hover:text-blue-900"
                    >
                      <span>{item.label}</span>
                      <ArrowRight
                        className="h-4 w-4 text-slate-400"
                        aria-hidden={true}
                      />
                    </Link>
                  ) : (
                    <a
                      key={item.href}
                      href={item.href}
                      aria-current={isActive ? "location" : undefined}
                      onClick={() => closeMobileMenu(false)}
                      className={cn(
                        "flex items-center justify-between border-b border-slate-100 py-4 text-base font-medium transition-colors hover:text-blue-900",
                        isActive ? "text-blue-900 font-semibold" : "text-slate-800"
                      )}
                    >
                      <span>{item.label}</span>
                      <ArrowRight
                        className={cn(
                          "h-4 w-4",
                          isActive ? "text-blue-900" : "text-slate-400"
                        )}
                        aria-hidden={true}
                      />
                    </a>
                  );
                })}
              </nav>
              <div className="mt-6 flex items-center justify-between gap-3">
                <LanguageSwitcher
                  locale={locale}
                  label={copy.header.languageNavLabel}
                  trHref={trHref}
                  enHref={enHref}
                  onSelect={() => closeMobileMenu(false)}
                />
                <Button
                  asChild
                  size="lg"
                  className="h-12 flex-1 rounded-xl bg-slate-900 text-sm font-medium text-white hover:bg-slate-800"
                >
                  <a
                    href="mailto:info@normturk.dev"
                    onClick={() => closeMobileMenu(false)}
                    className="inline-flex items-center justify-center gap-2"
                  >
                    <span>{copy.header.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden={true} />
                  </a>
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export function SiteFooter({
  locale,
  inert,
}: {
  locale: Locale;
  inert?: boolean;
}) {
  const copy = DICTIONARY[locale];
  const legalHref = locale === "tr" ? "/kvkk" : "/en/privacy";
  const briefHref = locale === "tr" ? "/kurumsal-ozet" : "/en/executive-brief";
  const trustHref = locale === "tr" ? "/guven-merkezi" : "/en/trust-center";
  const a11yHref = locale === "tr" ? "/erisilebilirlik" : "/en/accessibility";
  const trustLabel = locale === "tr" ? "Güven Merkezi" : "Trust Center";
  const a11yLabel =
    locale === "tr" ? "Erişilebilirlik Beyanı" : "Accessibility";
  const securityLabel =
    locale === "tr" ? "Güvenlik Bildirimi" : "Report Security Issue";
  const securitySubject =
    locale === "tr"
      ? "NormTürk Güvenlik Bildirimi"
      : "NormTürk Security Disclosure";

  return (
    <footer
      id="iletisim"
      inert={inert || undefined}
      className="scroll-mt-20 border-t border-slate-900 bg-slate-950 text-slate-300"
    >
      <div className="mx-auto max-w-7xl px-6 pb-14 pt-24 md:px-10 md:pt-28">
        <div className="flex flex-col justify-between gap-12 border-b border-slate-800/80 pb-16 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              {copy.footer.eyebrow}
            </p>
            <p className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-4xl">
              {copy.footer.tagline}
            </p>
          </div>

          <div className="flex flex-col gap-4 text-sm">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="mailto:info@normturk.dev"
                className="inline-flex items-center gap-2.5 font-medium text-white transition-colors hover:text-blue-300"
              >
                <Mail className="h-4 w-4 text-slate-400" aria-hidden={true} />
                <span>info@normturk.dev</span>
              </a>
              <CopyEmailButton locale={locale} variant="dark" />
            </div>
            <div className="inline-flex items-center gap-2.5 text-slate-400">
              <MapPin className="h-4 w-4 text-slate-500" aria-hidden={true} />
              <span>{copy.footer.location}</span>
            </div>
            <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2">
              <Link
                href={trustHref}
                className="text-xs font-medium text-blue-300 underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                {trustLabel}
              </Link>
              <span aria-hidden="true" className="text-slate-700">
                ·
              </span>
              <Link
                href={a11yHref}
                className="text-xs font-medium text-slate-300 underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                {a11yLabel}
              </Link>
              <span aria-hidden="true" className="text-slate-700">
                ·
              </span>
              <Link
                href={briefHref}
                className="text-xs font-medium text-slate-300 underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                {copy.footer.briefLinkLabel}
              </Link>
              <span aria-hidden="true" className="text-slate-700">
                ·
              </span>
              <Link
                href={legalHref}
                className="text-xs font-medium text-slate-400 underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                {copy.footer.legalLinkLabel}
              </Link>
              <span aria-hidden="true" className="text-slate-700">
                ·
              </span>
              <a
                href={`mailto:info@normturk.dev?subject=${encodeURIComponent(
                  securitySubject
                )}`}
                className="text-xs font-medium text-slate-400 underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                {securityLabel}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>{copy.footer.copyright}</p>
          <p>{copy.footer.subline}</p>
        </div>
      </div>
    </footer>
  );
}

