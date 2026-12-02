"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MotionConfig } from "framer-motion";
import { ArrowLeft, CheckCircle2, Eye, Keyboard, Mail, Volume2 } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import type { Locale } from "@/lib/i18n";

const A11Y_COPY: Record<
  Locale,
  {
    backHomeLabel: string;
    eyebrow: string;
    title: string;
    updatedAt: string;
    conformanceBadge: string;
    intro: string;
    pillars: {
      icon: "keyboard" | "contrast" | "reader";
      title: string;
      description: string;
    }[];
    implementedHeading: string;
    implemented: string[];
    limitsHeading: string;
    limits: string[];
    feedbackHeading: string;
    feedbackBody: string;
    feedbackLinkLabel: string;
    feedbackSubject: string;
    trustLinkLabel: string;
  }
> = {
  tr: {
    backHomeLabel: "Ana Sayfaya Dön",
    eyebrow: "Erişilebilirlik Beyanı",
    title: "Herkes için erişilebilir kamu web standartları.",
    updatedAt: "Son değerlendirme: 2 Aralık 2026",
    conformanceBadge: "WCAG 2.1 Seviye AA Hedefi",
    intro:
      "NormTürk olarak tüm vatandaşların, engelli kullanıcıların ve yardımcı teknoloji kullanan bireylerin dijital hizmetlere eşit ve engelsiz biçimde ulaşabilmesini temel mühendislik sorumluluğu olarak görüyoruz.",
    pillars: [
      {
        icon: "keyboard",
        title: "Tam Klavye Gezintisi",
        description:
          "İçeriğe atla bağlantısı, görünür odak halkaları, sekmelerde ok tuşları ve ESC ile kapanan mobil çekmece.",
      },
      {
        icon: "contrast",
        title: "Yüksek Kontrast & Tipografi",
        description:
          "WCAG AA ≥ 4.5:1 metin kontrastı, Türkçe latin-ext karakter destekli okunaklı fontlar ve kayan şerit duraklatma kontrolü.",
      },
      {
        icon: "reader",
        title: "Anlamsal Yapı & Ekran Okuyucu",
        description:
          "Sayfa başına tek H1 hiyerarşisi, doğru dil bildirimi, aria-live durum bildirimleri ve açıklayıcı görsel metinleri.",
      },
    ],
    implementedHeading: "Uygulanan Erişilebilirlik Önlemleri",
    implemented: [
      "Her sayfanın başında klavye kullanıcıları için doğrudan ana içeriğe geçiş (“İçeriğe Atla”) bağlantısı bulunur.",
      "Hareketli kurum şeridinde WCAG 2.2.2 uyumlu Duraklat/Oynat düğmesi ve şeridi atlama bağlantısı sunulur.",
      "İşletim sistemi düzeyinde “hareketi azalt” (prefers-reduced-motion) tercihi tüm animasyonlarda otomatik olarak saygı görür.",
      "Pano kopyalama ve kapsam taslağı onayları aria-live=\"polite\" ile ekran okuyuculara anons edilir.",
      "Kurumsal tanıtım föyü yalnızca PDF değil, doğrudan erişilebilir ve A4 yazdırılabilir HTML sayfası olarak sunulur.",
      "Her derlemede otomatik erişilebilirlik kontrolleri (H1 bütünlüğü, lang bildirimi, alt metin doğrulaması) çalıştırılır.",
    ],
    limitsHeading: "Bilinen Sınırlar & Sürekli İyileştirme",
    limits: [
      "Harici e-posta bağlantıları (mailto:) kullanıcının cihazındaki varsayılan e-posta istemcisine bağlıdır; alternatif olarak tek tıkla kopyalama seçeneği her noktada sunulur.",
      "Erişilebilirlik değerlendirmesi düzenli dahili mühendislik testlerine dayanmaktadır; üçüncü taraf dış denetim talep eden kurumlarla birlikte test süreci yürütülür.",
    ],
    feedbackHeading: "Erişilebilirlik Geri Bildirimi",
    feedbackBody:
      "Bu web sitesinde herhangi bir erişilebilirlik engeliyle karşılaşırsanız veya içeriğe farklı bir formatta erişmek isterseniz lütfen bize yazın. Tüm erişilebilirlik bildirimlerine 2 iş günü içinde yanıt vermeyi hedefliyoruz.",
    feedbackLinkLabel: "info@normturk.dev adresine bildir",
    feedbackSubject: "NormTürk Erişilebilirlik Geri Bildirimi",
    trustLinkLabel: "Güven & Uyumluluk Merkezini İncele",
  },
  en: {
    backHomeLabel: "Return to Home",
    eyebrow: "Accessibility Statement",
    title: "Accessible public-sector web standards for everyone.",
    updatedAt: "Last reviewed: December 2, 2026",
    conformanceBadge: "WCAG 2.1 Level AA Target",
    intro:
      "At NormTürk, we treat equal digital access for all citizens—including people with disabilities and assistive-technology users—as a core engineering baseline rather than an afterthought.",
    pillars: [
      {
        icon: "keyboard",
        title: "Full Keyboard Navigation",
        description:
          "Skip-to-content links, visible focus rings, arrow-key tab navigation, and Escape-dismissable mobile drawer.",
      },
      {
        icon: "contrast",
        title: "High Contrast & Typography",
        description:
          "WCAG AA ≥ 4.5:1 text contrast, legible Latin-extended typography, and explicit pause control on moving strips.",
      },
      {
        icon: "reader",
        title: "Semantic HTML & Screen Readers",
        description:
          "Single H1 hierarchy per page, accurate language tags, aria-live announcements, and descriptive alt texts.",
      },
    ],
    implementedHeading: "Implemented Accessibility Measures",
    implemented: [
      "Every page provides a keyboard-accessible “Skip to main content” link at the top of the document.",
      "The moving institutional sector strip includes a WCAG 2.2.2 Pause/Play control and a dedicated skip link.",
      "All motion effects automatically respect the user's operating-system prefers-reduced-motion preference.",
      "Clipboard copy actions and draft confirmations announce status updates via aria-live=\"polite\".",
      "The Executive Brief is published as accessible, print-ready HTML rather than an inaccessible PDF-only file.",
      "Automated export checks verify heading hierarchy, language tags, link integrity, and image alt texts on every build.",
    ],
    limitsHeading: "Known Boundaries & Continuous Improvement",
    limits: [
      "Direct email links (mailto:) rely on the visitor's local mail client; one-click copy alternatives are provided alongside every email action.",
      "Accessibility conformance is verified through ongoing internal engineering audits; we also support independent third-party WCAG audits for client launches.",
    ],
    feedbackHeading: "Accessibility Feedback",
    feedbackBody:
      "If you encounter an accessibility barrier on this website or require information in an alternative format, please reach out directly. We aim to respond to all accessibility inquiries within 2 business days.",
    feedbackLinkLabel: "Report to info@normturk.dev",
    feedbackSubject: "NormTürk Accessibility Feedback",
    trustLinkLabel: "Visit Trust & Compliance Center",
  },
};

const PILLAR_ICONS = {
  keyboard: Keyboard,
  contrast: Eye,
  reader: Volume2,
};

/** Formal WCAG 2.1 AA Accessibility Statement page (TR + EN). */
export function AccessibilityStatementView({ locale }: { locale: Locale }) {
  const copy = A11Y_COPY[locale];
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const homeHref = locale === "tr" ? "/" : "/en";
  const trustHref = locale === "tr" ? "/guven-merkezi" : "/en/trust-center";

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-white text-slate-900">
        <SiteHeader
          locale={locale}
          isSubpage
          trHref="/erisilebilirlik"
          enHref="/en/accessibility"
          isMobileMenuOpen={isMobileMenuOpen}
          setIsMobileMenuOpen={setIsMobileMenuOpen}
        />

        <main
          id="main-content"
          tabIndex={-1}
          inert={isMobileMenuOpen || undefined}
          className="mx-auto max-w-4xl px-6 py-16 focus:outline-none md:px-10 md:py-24"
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
            <span className="rounded-full border border-blue-900/15 bg-blue-950/5 px-3 py-0.5 font-mono text-[11px] font-semibold text-blue-900">
              {copy.conformanceBadge}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 md:text-5xl">
            {copy.title}
          </h1>
          <p className="mt-3 text-xs font-medium text-slate-400">
            {copy.updatedAt}
          </p>
          <p className="mt-6 text-base leading-relaxed text-slate-600 md:text-lg">
            {copy.intro}
          </p>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {copy.pillars.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.icon];
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-slate-200 bg-[#FAFAFA] p-6"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-blue-900">
                    <Icon className="h-5 w-5" aria-hidden={true} />
                  </div>
                  <h2 className="mt-4 text-base font-semibold tracking-tight text-slate-900">
                    {pillar.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>

          <section className="mt-12 border-t border-slate-200 pt-10">
            <h2 className="text-xl font-semibold tracking-tight text-slate-900">
              {copy.implementedHeading}
            </h2>
            <ul className="mt-5 space-y-3">
              {copy.implemented.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 md:text-base"
                >
                  <CheckCircle2
                    className="mt-1 h-4 w-4 shrink-0 text-blue-900"
                    aria-hidden={true}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-10 rounded-2xl border border-slate-200 bg-slate-50/70 p-6 md:p-8">
            <h2 className="text-lg font-semibold tracking-tight text-slate-900">
              {copy.limitsHeading}
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-600">
              {copy.limits.map((limit) => (
                <li key={limit}>{limit}</li>
              ))}
            </ul>
          </section>

          <section className="mt-10 rounded-2xl border border-slate-800 bg-slate-950 p-7 text-white">
            <h2 className="text-lg font-semibold tracking-tight text-white">
              {copy.feedbackHeading}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
              {copy.feedbackBody}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <a
                href={`mailto:info@normturk.dev?subject=${encodeURIComponent(
                  copy.feedbackSubject
                )}`}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-slate-100"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden={true} />
                <span>{copy.feedbackLinkLabel}</span>
              </a>
              <Link
                href={trustHref}
                className="text-xs font-medium text-blue-300 underline-offset-4 hover:text-white hover:underline"
              >
                {copy.trustLinkLabel}
              </Link>
            </div>
          </section>
        </main>

        <SiteFooter locale={locale} inert={isMobileMenuOpen} />
      </div>
    </MotionConfig>
  );
}

