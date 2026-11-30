import React from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import type { Locale } from "@/lib/i18n";

interface ComparisonRow {
  criterion: string;
  legacy: string;
  normturk: string;
}

const COMPARISON_COPY: Record<
  Locale,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    criterionHeading: string;
    legacyHeading: string;
    normturkHeading: string;
    rows: ComparisonRow[];
  }
> = {
  tr: {
    eyebrow: "Mimari Karşılaştırma",
    title: "Klasik veritabanlı CMS ile NormTürk farkı.",
    subtitle:
      "Karar vericiler için teknik jargondan arındırılmış hız, siber güvenlik, maliyet ve kurumsal sahiplik karşılaştırması.",
    criterionHeading: "Değerlendirme Kriteri",
    legacyHeading: "Klasik CMS / Sunucu Yapısı",
    normturkHeading: "NormTürk İzole Mimari",
    rows: [
      {
        criterion: "Duyuru Günü Trafik Patlaması",
        legacy:
          "Eşzamanlı veritabanı sorguları sunucuyu kilitler; yoğun saatlerde kesinti yaşanır.",
        normturk:
          "Global Edge CDN üzerinden önceden derlenmiş dağıtım ile sıfır kesinti.",
      },
      {
        criterion: "Siber Güvenlik & Eklenti Riski",
        legacy:
          "Sürekli yama gerektiren eklenti zinciri, yönetici paneli ve SQL enjeksiyon yüzeyi.",
        normturk:
          "Veritabanısız, salt okunur derlenmiş mimari ile enjeksiyon riskine kapalı yapı.",
      },
      {
        criterion: "Mobil Açılış Hızı",
        legacy:
          "Ağır şablonlar ve optimize edilmemiş görsellerle 4–6 saniye yüklenme süresi.",
        normturk:
          "WebP optimizasyonu ve sıfır düzen kaymasıyla 1 saniyenin altında ilk boyama.",
      },
      {
        criterion: "Sunucu & Bakım Maliyeti",
        legacy:
          "Yıllık yüksek sunucu kaynak maliyeti, eklenti lisansları ve acil güvenlik yamaları.",
        normturk:
          "Öngörülebilir düşük altyapı maliyeti ve sıfır yama/bakım sürprizi.",
      },
      {
        criterion: "KVKK & Kurumsal Sahiplik",
        legacy:
          "Üçüncü parti çerezler ve kapalı ajans altyapısına uzun süreli bağımlılık.",
        normturk:
          "6698 KVKK uyumlu sıfır izleyici yaklaşımı; alan adı ve kaynak kod %100 kurumda.",
      },
    ],
  },
  en: {
    eyebrow: "Architecture Comparison",
    title: "Legacy database CMS vs. NormTürk architecture.",
    subtitle:
      "A clear executive breakdown of traffic resilience, security exposure, mobile speed, cost, and full institutional ownership.",
    criterionHeading: "Evaluation Criterion",
    legacyHeading: "Legacy CMS / Server Stack",
    normturkHeading: "NormTürk Isolated Architecture",
    rows: [
      {
        criterion: "Peak Announcement Traffic",
        legacy:
          "Concurrent database queries bottleneck servers, risking outages during major notices.",
        normturk:
          "Pre-compiled Global Edge CDN delivery handles massive traffic spikes effortlessly.",
      },
      {
        criterion: "Cybersecurity & Plugin Surface",
        legacy:
          "Exposed admin panels, fragile plugin chains, and ongoing SQL injection patching.",
        normturk:
          "Database-free, read-only compiled surface immune to server-side injection.",
      },
      {
        criterion: "Mobile Load Velocity",
        legacy:
          "4–6 second loads caused by bloated themes and unoptimized media assets.",
        normturk:
          "Sub-second first paint with WebP optimization and zero layout shift (CLS).",
      },
      {
        criterion: "Hosting & Maintenance Cost",
        legacy:
          "Recurring server scaling bills, plugin renewals, and urgent security patches.",
        normturk:
          "Predictable low infrastructure footprint with minimal ongoing maintenance.",
      },
      {
        criterion: "Privacy & Code Ownership",
        legacy:
          "Third-party tracker scripts and vendor lock-in on proprietary agency setups.",
        normturk:
          "GDPR & KVKK-ready zero-tracker setup; 100% domain and source code ownership.",
      },
    ],
  },
};

/** 2-column executive comparison of Legacy CMS vs. NormTürk Architecture. */
export function ArchitectureComparison({ locale }: { locale: Locale }) {
  const copy = COMPARISON_COPY[locale];

  return (
    <section
      id="karsilastirma"
      className="scroll-mt-20 border-b border-slate-200/80 bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-900">
              {copy.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
              {copy.title}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-500 md:text-base">
            {copy.subtitle}
          </p>
        </div>

        {/* Desktop Matrix Header */}
        <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white">
          <div className="hidden grid-cols-12 border-b border-slate-200 bg-slate-50/90 text-xs font-semibold uppercase tracking-wider md:grid">
            <div className="col-span-3 px-6 py-4 text-slate-500">
              {copy.criterionHeading}
            </div>
            <div className="col-span-4 border-l border-slate-200/80 px-6 py-4 text-slate-500">
              {copy.legacyHeading}
            </div>
            <div className="col-span-5 border-l border-slate-200/80 bg-slate-950 px-6 py-4 text-blue-300">
              {copy.normturkHeading}
            </div>
          </div>

          <div className="divide-y divide-slate-200/80">
            {copy.rows.map((row) => (
              <div
                key={row.criterion}
                className="grid grid-cols-1 md:grid-cols-12"
              >
                <div className="bg-slate-50/50 px-6 py-5 text-sm font-semibold tracking-tight text-slate-900 md:col-span-3 md:bg-white md:py-6">
                  {row.criterion}
                </div>

                <div className="border-t border-slate-100 px-6 py-4 md:col-span-4 md:border-l md:border-t-0 md:border-slate-200/80 md:py-6">
                  <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400 md:hidden">
                    {copy.legacyHeading}
                  </p>
                  <div className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-500">
                    <XCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                      aria-hidden={true}
                    />
                    <span>{row.legacy}</span>
                  </div>
                </div>

                <div className="border-t border-slate-800 bg-slate-950 px-6 py-5 text-slate-100 md:col-span-5 md:border-l md:border-t-0 md:border-slate-800 md:py-6">
                  <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-blue-300 md:hidden">
                    {copy.normturkHeading}
                  </p>
                  <div className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                      aria-hidden={true}
                    />
                    <span>{row.normturk}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

