"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MotionConfig } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Cookie,
  Lock,
  Mail,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { DigitalReadinessQuiz } from "@/components/DigitalReadinessQuiz";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import type { Locale } from "@/lib/i18n";

interface TrustPillar {
  icon: "privacy" | "security" | "ownership" | "cookies";
  badge: string;
  title: string;
  summary: string;
  checks: string[];
}

const TRUST_COPY: Record<
  Locale,
  {
    backHomeLabel: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    updatedAt: string;
    statusBadge: string;
    pillars: TrustPillar[];
    standardsHeading: string;
    standards: { label: string; value: string; note: string }[];
    disclosureHeading: string;
    disclosureBody: string;
    disclosureCta: string;
    disclosureSubject: string;
    relatedLinksHeading: string;
    kvkkLinkLabel: string;
    accessibilityLinkLabel: string;
    briefLinkLabel: string;
  }
> = {
  tr: {
    backHomeLabel: "Ana Sayfaya Dön",
    eyebrow: "Kurumsal Güven & Uyumluluk Merkezi",
    title: "Denetlenebilir güvenlik, sıfır veri riski ve şeffaf sözleşme modelleri.",
    subtitle:
      "Kamu kurumları, belediyeler, eğitim ağları ve spor kulüplerinin teknik değerlendirme ve mevzuat inceleme süreçleri için tüm güvenlik, gizlilik ve sözleşme taahhütlerimiz tek sayfada.",
    updatedAt: "Son güncelleme: Aralık 2026",
    statusBadge: "0 Veritabanı · 0 İzleyici Çerez",
    pillars: [
      {
        icon: "privacy",
        badge: "6698 KVKK",
        title: "Veri Minimizasyonu & İzole Mimari",
        summary:
          "Ziyaretçi verisi toplayan harici form servisleri veya davranışsal takip betikleri kullanılmaz.",
        checks: [
          "Arka planda çalışan veritabanı veya oturum deposu bulunmaz.",
          "İletişim yalnızca kurumun kendi resmi e-posta adresi üzerinden yürütülür.",
          "Yurt dışı üçüncü parti form/CRM sunucularına kişisel veri aktarımı yapılmaz.",
        ],
      },
      {
        icon: "security",
        badge: "OWASP & HTTPS",
        title: "Salt Okunur Güvenlik Sınırı",
        summary:
          "Önceden derlenmiş yayın modeliyle SQL enjeksiyonu ve eklenti zafiyet yüzeyi kapatılır.",
        checks: [
          "Yönetici giriş paneli veya kırılgan eklenti zinciri barındırmaz.",
          "Zorunlu HTTPS/TLS ile kenar düğümlerinden güvenli dağıtım yapılır.",
          "Her sürüm sıkı TypeScript tip kontrolü ve otomatik çıktı denetiminden geçer.",
        ],
      },
      {
        icon: "ownership",
        badge: "Sözleşmeye Göre Esnek",
        title: "Kurumsal Sahiplik & Lisans Seçenekleri",
        summary:
          "Alan adı ve kurumsal içerik her zaman kurumda kalır; kod ve lisans modeli anlaşmaya göre şekillenir.",
        checks: [
          ".gov.tr, .edu.tr, .com.tr alan adı, DNS yönetimi ve içerikler kurum kontrolünde kalır.",
          "Sözleşmeye göre tam kaynak kod devri veya yönetilen kullanım lisansı tercih edilebilir.",
          "Açık web standartları sayesinde kapalı bir platforma zorunlu bağımlılık oluşmaz.",
        ],
      },
      {
        icon: "cookies",
        badge: "Şeffaf Yayın",
        title: "Sıfır Reklam & İzleme Çerezi",
        summary:
          "Vatandaşın karşısına 1.000 reklam ortaklı çerez duvarı çıkaran yapıların aksine temiz erişim.",
        checks: [
          "Reklam pikseli, yeniden pazarlama veya üçüncü parti analitik çerezi içermez.",
          "Kapsam seçici ve demolar %100 kullanıcının tarayıcısında çalışır.",
          "Tüm harici iletişim adımları kullanıcının açık onayıyla başlar.",
        ],
      },
    ],
    standardsHeading: "Doğrulanabilir Kalite & Mevzuat Göstergeleri",
    standards: [
      {
        label: "Veri Koruma",
        value: "6698 KVKK & GDPR",
        note: "Sıfır takipçi ve açık aydınlatma metni",
      },
      {
        label: "Erişilebilirlik",
        value: "WCAG 2.1 AA",
        note: "Klavye, ekran okuyucu ve yüksek kontrast",
      },
      {
        label: "Saldırı Yüzeyi",
        value: "0 Veritabanı / 0 Eklenti",
        note: "Salt okunur önceden derlenmiş yayın",
      },
      {
        label: "Sahiplik & Devir",
        value: "Sözleşmeye Göre Esnek",
        note: "Tam kod devri veya yönetilen lisans",
      },
    ],
    disclosureHeading: "Sorumlu Güvenlik Bildirimi (Responsible Disclosure)",
    disclosureBody:
      "NormTürk altyapısında veya yayınlanan bir kurumsal arayüzde güvenlik, gizlilik ya da yapılandırma hatası fark ederseniz doğrudan teknik ekibimize bildirebilirsiniz. Tüm bildirimler öncelikli olarak incelenir.",
    disclosureCta: "Güvenlik Bildirimi Gönder",
    disclosureSubject: "NormTürk Güvenlik Bildirimi",
    relatedLinksHeading: "İlgili Kurumsal Belgeler",
    kvkkLinkLabel: "KVKK Aydınlatma Metni",
    accessibilityLinkLabel: "Erişilebilirlik Beyanı",
    briefLinkLabel: "Kurumsal Tanıtım Föyü (PDF)",
  },
  en: {
    backHomeLabel: "Return to Home",
    eyebrow: "Institutional Trust & Compliance Center",
    title: "Auditable security, zero data risk, and transparent contracting models.",
    subtitle:
      "All security, privacy, accessibility, and flexible ownership commitments gathered on one clear page for procurement teams and public-sector IT reviewers.",
    updatedAt: "Last updated: December 2026",
    statusBadge: "0 Databases · 0 Tracking Cookies",
    pillars: [
      {
        icon: "privacy",
        badge: "GDPR & KVKK",
        title: "Data Minimization & Isolated Delivery",
        summary:
          "No third-party form processors or behavioral tracking scripts collecting visitor data.",
        checks: [
          "Zero runtime database or exposed session store.",
          "Direct institutional inquiries stay strictly within official email channels.",
          "No cross-border transmission of visitor form records to third-party servers.",
        ],
      },
      {
        icon: "security",
        badge: "OWASP & HTTPS",
        title: "Read-Only Security Boundary",
        summary:
          "Pre-compiled delivery eliminates SQL injection and vulnerable plugin chains by design.",
        checks: [
          "No exposed CMS admin login endpoint or fragile third-party plugins.",
          "Served over HTTPS/TLS from globally distributed edge nodes.",
          "Every release passes strict TypeScript checks and automated output audits.",
        ],
      },
      {
        icon: "ownership",
        badge: "Flexible Contracting",
        title: "Institutional Control & Licensing Options",
        summary:
          "Domain DNS and content always stay with your institution; code handover or licensing follows the agreement.",
        checks: [
          "Full DNS, domain (.gov, .edu, .com), and content control stays with your team.",
          "Supports either full source-code handover or managed licensing per agreement terms.",
          "Built on open web standards to avoid mandatory proprietary platform lock-in.",
        ],
      },
      {
        icon: "cookies",
        badge: "Clean Browsing",
        title: "Zero Ad & Tracking Cookies",
        summary:
          "Clean citizen access free of intrusive ad-tech consent walls or hidden trackers.",
        checks: [
          "No ad pixels, retargeting beacons, or behavioral analytics cookies.",
          "Interactive demos and scope tools run 100% inside the visitor's browser.",
          "All outbound communications require explicit user action.",
        ],
      },
    ],
    standardsHeading: "Verifiable Quality & Compliance Indicators",
    standards: [
      {
        label: "Data Protection",
        value: "GDPR & Law 6698",
        note: "Zero trackers and plain-language privacy notice",
      },
      {
        label: "Accessibility",
        value: "WCAG 2.1 AA",
        note: "Keyboard navigation, screen readers, high contrast",
      },
      {
        label: "Attack Surface",
        value: "0 Databases / 0 Plugins",
        note: "Read-only pre-compiled delivery architecture",
      },
      {
        label: "Handover & Model",
        value: "Contract-Defined",
        note: "Full code handover or managed license",
      },
    ],
    disclosureHeading: "Responsible Security Disclosure",
    disclosureBody:
      "If you discover a security, privacy, or configuration issue on NormTürk infrastructure or any published showcase, please report it directly to our engineering team for priority review.",
    disclosureCta: "Report a Security Issue",
    disclosureSubject: "NormTürk Security Disclosure",
    relatedLinksHeading: "Related Institutional Documents",
    kvkkLinkLabel: "Privacy & KVKK Notice",
    accessibilityLinkLabel: "Accessibility Statement",
    briefLinkLabel: "Executive Brief (PDF)",
  },
};

const PILLAR_ICONS = {
  privacy: ShieldCheck,
  security: Lock,
  ownership: Code2,
  cookies: Cookie,
};

/** Single-page Trust & Compliance Center modeled after leading European GovTech vendors. */
export function TrustCenterView({ locale }: { locale: Locale }) {
  const copy = TRUST_COPY[locale];
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const homeHref = locale === "tr" ? "/" : "/en";
  const legalHref = locale === "tr" ? "/kvkk" : "/en/privacy";
  const a11yHref = locale === "tr" ? "/erisilebilirlik" : "/en/accessibility";
  const briefHref = locale === "tr" ? "/kurumsal-ozet" : "/en/executive-brief";

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-white text-slate-900">
        <SiteHeader
          locale={locale}
          isSubpage
          trHref="/guven-merkezi"
          enHref="/en/trust-center"
          isMobileMenuOpen={isMobileMenuOpen}
          setIsMobileMenuOpen={setIsMobileMenuOpen}
        />

        <main
          id="main-content"
          tabIndex={-1}
          inert={isMobileMenuOpen || undefined}
          className="mx-auto max-w-5xl px-6 py-16 focus:outline-none md:px-10 md:py-24"
        >
          <Link
            href={homeHref}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden={true} />
            <span>{copy.backHomeLabel}</span>
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-900">
              {copy.eyebrow}
            </span>
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-0.5 font-mono text-[11px] font-semibold text-emerald-800">
              {copy.statusBadge}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 md:text-5xl">
            {copy.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 md:text-lg">
            {copy.subtitle}
          </p>
          <p className="mt-3 text-xs font-medium text-slate-400">
            {copy.updatedAt}
          </p>

          {/* 4 Core Trust Pillars */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {copy.pillars.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.icon];
              return (
                <section
                  key={pillar.title}
                  className="rounded-3xl border border-slate-200/90 bg-[#FAFAFA] p-7"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-blue-900">
                      <Icon className="h-5 w-5" aria-hidden={true} />
                    </div>
                    <span className="rounded-full border border-slate-200 bg-white px-3 py-1 font-mono text-[11px] font-semibold text-slate-700">
                      {pillar.badge}
                    </span>
                  </div>
                  <h2 className="mt-5 text-xl font-semibold tracking-tight text-slate-900">
                    {pillar.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {pillar.summary}
                  </p>
                  <ul className="mt-5 space-y-2.5 border-t border-slate-200/80 pt-4">
                    {pillar.checks.map((check) => (
                      <li
                        key={check}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-blue-900"
                          aria-hidden={true}
                        />
                        <span>{check}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>

          {/* Verifiable Standards Grid */}
          <section className="mt-14">
            <h2 className="text-lg font-semibold tracking-tight text-slate-900">
              {copy.standardsHeading}
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {copy.standards.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    {item.label}
                  </p>
                  <p className="mt-2 font-mono text-sm font-bold text-slate-900">
                    {item.value}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                    {item.note}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Responsible Disclosure Band */}
          <section className="mt-14 rounded-3xl border border-slate-800 bg-slate-950 p-8 text-white md:p-10">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-blue-300">
                  <ShieldAlert className="h-4 w-4" aria-hidden={true} />
                  <span>{copy.disclosureHeading}</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 md:text-base">
                  {copy.disclosureBody}
                </p>
              </div>
              <Button
                asChild
                size="lg"
                className="h-12 shrink-0 rounded-xl bg-white px-6 text-sm font-semibold text-slate-950 hover:bg-slate-100"
              >
                <a
                  href={`mailto:info@normturk.dev?subject=${encodeURIComponent(
                    copy.disclosureSubject
                  )}`}
                  className="inline-flex items-center gap-2"
                >
                  <Mail className="h-4 w-4" aria-hidden={true} />
                  <span>{copy.disclosureCta}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden={true} />
                </a>
              </Button>
            </div>
          </section>

          {/* Institutional Digital Readiness Self-Checkup */}
          <div className="mt-14 overflow-hidden rounded-2xl border border-slate-200">
            <DigitalReadinessQuiz locale={locale} />
          </div>

          {/* Related Governance Docs */}
          <nav
            aria-label={copy.relatedLinksHeading}
            className="mt-12 border-t border-slate-200 pt-8"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              {copy.relatedLinksHeading}
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href={legalHref}
                className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-white hover:text-slate-900"
              >
                {copy.kvkkLinkLabel}
              </Link>
              <Link
                href={a11yHref}
                className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-white hover:text-slate-900"
              >
                {copy.accessibilityLinkLabel}
              </Link>
              <Link
                href={briefHref}
                className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-white hover:text-slate-900"
              >
                {copy.briefLinkLabel}
              </Link>
            </div>
          </nav>
        </main>

        <SiteFooter locale={locale} inert={isMobileMenuOpen} />
      </div>
    </MotionConfig>
  );
}

