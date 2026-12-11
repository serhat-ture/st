"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, MapPin, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { DICTIONARY, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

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
        "inline-flex items-center rounded-lg border border-slate-200 bg-white p-0.5 text-[13px] font-medium",
        className
      )}
    >
      <Link
        href={trHref}
        lang="tr"
        hrefLang="tr"
        aria-label="TR: Türkçe"
        aria-current={locale === "tr" ? "page" : undefined}
        onClick={onSelect}
        className={cn(
          "inline-flex min-h-8 items-center justify-center rounded-md px-2.5 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-900",
          locale === "tr"
            ? "bg-slate-900 text-white"
            : "text-slate-600 hover:text-slate-900"
        )}
      >
        TR
      </Link>
      <Link
        href={enHref}
        lang="en"
        hrefLang="en"
        aria-label="EN: English"
        aria-current={locale === "en" ? "page" : undefined}
        onClick={onSelect}
        className={cn(
          "inline-flex min-h-8 items-center justify-center rounded-md px-2.5 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-900",
          locale === "en"
            ? "bg-slate-900 text-white"
            : "text-slate-600 hover:text-slate-900"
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
  const [activeSection, setActiveSection] = useState<string>("");
  const mobileMenuButtonRef = useRef<HTMLButtonElement | null>(null);
  const mobileDrawerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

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
    window.scrollTo({ top: 0, behavior: "auto" });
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
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-slate-900 focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-900"
      >
        {skipToContentLabel}
      </a>

      <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:h-[72px] md:px-10">
          {isSubpage ? (
            <Link
              href={homeBase}
              className="group inline-flex items-baseline gap-0.5 rounded-sm text-xl font-medium tracking-tight text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-900 focus-visible:ring-offset-4"
            >
              <span>Norm</span>
              <span className="font-semibold text-slate-900">Türk</span>
              <span
                aria-hidden="true"
                className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-blue-900"
              />
            </Link>
          ) : (
            <a
              href="#top"
              onClick={handleLogoClick}
              className="group inline-flex items-baseline gap-0.5 rounded-sm text-xl font-medium tracking-tight text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-900 focus-visible:ring-offset-4"
            >
              <span>Norm</span>
              <span className="font-semibold text-slate-900">Türk</span>
              <span
                aria-hidden="true"
                className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-blue-900"
              />
            </a>
          )}

          <nav
            aria-label={copy.header.navLabel}
            className="hidden items-center gap-7 md:flex lg:gap-8"
          >
            {copy.header.navItems.map((item) => {
              const isActive = !isSubpage && activeSection === item.href;
              return isSubpage ? (
                <Link
                  key={item.href}
                  href={resolveHref(item.href)}
                  className="group relative py-1 text-[15px] font-medium text-slate-600 transition-colors duration-150 hover:text-slate-900 focus:outline-none focus-visible:text-slate-900"
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-slate-900 transition-transform duration-150 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
                  />
                </Link>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "group relative py-1 text-[15px] font-medium transition-colors duration-150 focus:outline-none focus-visible:text-slate-900",
                    isActive
                      ? "text-slate-900"
                      : "text-slate-600 hover:text-slate-900"
                  )}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-0 -bottom-0.5 origin-left bg-slate-900 transition-transform duration-150 ease-[cubic-bezier(0.2,0.8,0.2,1)]",
                      isActive
                        ? "h-0.5 scale-x-100"
                        : "h-px scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100"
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

            <div className="hidden sm:block">
              <Button
                asChild
                className="nt-btn h-11 rounded-lg bg-slate-900 px-5 text-[15px] font-medium text-white hover:bg-slate-800"
              >
                <a
                  href="mailto:info@normturk.dev"
                  className="inline-flex items-center gap-2"
                >
                  <span>{copy.header.ctaLabel}</span>
                  <ArrowUpRight
                    className="nt-arrow h-4 w-4 opacity-85"
                    aria-hidden={true}
                  />
                </a>
              </Button>
            </div>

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
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-900 transition-colors hover:border-slate-300 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-900 md:hidden"
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden={true} />
              ) : (
                <Menu className="h-5 w-5" aria-hidden={true} />
              )}
            </button>
          </div>
        </div>
      </header>

      {isMobileMenuOpen && (
        <>
          <div
            onClick={() => closeMobileMenu(true)}
            aria-hidden="true"
            className="fixed inset-0 top-16 z-40 bg-slate-950/25 md:hidden"
          />
          <div
            id="mobile-nav-drawer"
            ref={mobileDrawerRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label={copy.header.mobileDialogLabel}
            className="fixed inset-x-0 top-16 z-50 border-b border-slate-200 bg-white px-6 pb-8 pt-4 focus:outline-none md:hidden"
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
                    className="flex min-h-14 items-center justify-between border-b border-slate-100 text-base font-medium text-slate-900 transition-colors hover:text-blue-900"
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
                      "flex min-h-14 items-center justify-between border-b border-slate-100 text-base font-medium transition-colors hover:text-blue-900",
                      isActive ? "font-semibold text-blue-900" : "text-slate-900"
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
                className="nt-btn h-12 flex-1 rounded-lg bg-slate-900 text-base font-medium text-white hover:bg-slate-800"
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
          </div>
        </>
      )}
    </>
  );
}

export function SiteFooter({
  locale,
  inert,
  closingSlot,
}: {
  locale: Locale;
  inert?: boolean;
  closingSlot?: React.ReactNode;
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
      <div className="mx-auto max-w-7xl px-6 pb-14 pt-20 md:px-10 md:pt-28">
        {closingSlot ? (
          <div className="border-b border-slate-800/80 pb-16">{closingSlot}</div>
        ) : (
          <div className="flex flex-col justify-between gap-10 border-b border-slate-800/80 pb-14 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="text-[13px] font-medium text-blue-300">
                {copy.footer.eyebrow}
              </p>
              <p className="mt-3 text-3xl font-medium tracking-tight text-white md:text-4xl">
                {copy.footer.tagline}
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
                  <ArrowUpRight className="nt-arrow h-4 w-4" aria-hidden={true} />
                </a>
              </Button>
              <CopyEmailButton locale={locale} variant="dark" className="h-11 px-4 text-sm" />
            </div>
          </div>
        )}

        {/* Directory & Direct Contact Row */}
        <div className="mt-12 flex flex-col justify-between gap-8 border-b border-slate-800/80 pb-10 md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <a
              href="mailto:info@normturk.dev"
              className="inline-flex items-center gap-2 font-medium text-white transition-colors hover:text-blue-300"
            >
              <Mail className="h-4 w-4 text-slate-400" aria-hidden={true} />
              <span>info@normturk.dev</span>
            </a>
            <span className="inline-flex items-center gap-2 text-slate-400">
              <MapPin className="h-4 w-4 text-slate-500" aria-hidden={true} />
              <span>{copy.footer.location}</span>
            </span>
          </div>

          <nav
            aria-label={copy.footer.eyebrow}
            className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-sm"
          >
            <Link
              href={trustHref}
              className="font-medium text-blue-300 transition-colors hover:text-white"
            >
              {trustLabel}
            </Link>
            <Link
              href={a11yHref}
              className="font-medium text-slate-300 transition-colors hover:text-white"
            >
              {a11yLabel}
            </Link>
            <Link
              href={briefHref}
              className="font-medium text-slate-300 transition-colors hover:text-white"
            >
              {copy.footer.briefLinkLabel}
            </Link>
            <Link
              href={legalHref}
              className="font-medium text-slate-400 transition-colors hover:text-white"
            >
              {copy.footer.legalLinkLabel}
            </Link>
            <a
              href={`mailto:info@normturk.dev?subject=${encodeURIComponent(
                securitySubject
              )}`}
              className="font-medium text-slate-400 transition-colors hover:text-white"
            >
              {securityLabel}
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 text-[13px] text-slate-400 sm:flex-row sm:items-center">
          <p>{copy.footer.copyright}</p>
          <p>{copy.footer.subline}</p>
        </div>
      </div>
    </footer>
  );
}
