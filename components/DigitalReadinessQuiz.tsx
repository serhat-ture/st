"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight, CheckCircle2, Gauge, Mail, RotateCcw } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type AnswerLevel = "yes" | "partial" | "no";

interface QuizQuestion {
  id: string;
  label: string;
  improvementTip: string;
}

const QUIZ_COPY: Record<
  Locale,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    options: { value: AnswerLevel; label: string }[];
    scoreLabel: string;
    tierHigh: string;
    tierMid: string;
    tierLow: string;
    recommendationsHeading: string;
    allGoodNote: string;
    emailResultCta: string;
    resetLabel: string;
    privacyHint: string;
    questions: QuizQuestion[];
  }
> = {
  tr: {
    eyebrow: "30 Saniyede Öz-Değerlendirme",
    title: "Mevcut kurumsal siteniz Avrupa kamu standartlarına ne kadar hazır?",
    subtitle:
      "5 temel kriteri işaretleyerek kurumunuzun hız, KVKK ve erişilebilirlik olgunluk skorunu tarayıcınızda anında ölçün.",
    options: [
      { value: "yes", label: "Evet" },
      { value: "partial", label: "Kısmen" },
      { value: "no", label: "Hayır" },
    ],
    scoreLabel: "Dijital Standart Skoru",
    tierHigh: "Yüksek Olgunluk — İleri modül ve performans iyileştirmeye hazır",
    tierMid: "Orta Olgunluk — Kritik hız, erişilebilirlik ve güvenlik açıkları var",
    tierLow: "Yüksek Öncelik — Mimari yenileme ile hızlı kazanım potansiyeli",
    recommendationsHeading: "Öncelikli İyileştirme Alanları",
    allGoodNote:
      "Temel standartlarınız güçlü görünüyor; yeni modüller veya performans denetimi için ekibimizle görüşebilirsiniz.",
    emailResultCta: "Skor Özetiyle Değerlendirme İste",
    resetLabel: "Sıfırla",
    privacyHint: "Yanıtlarınız kaydedilmez, yalnızca ekranınızda hesaplanır.",
    questions: [
      {
        id: "speed",
        label: "1. Web siteniz mobilde 2 saniyenin altında ve düzen kayması olmadan açılıyor mu?",
        improvementTip:
          "Önceden derlenmiş kenar önbellek ve WebP görsel optimizasyonu ile mobil açılış 1 saniyenin altına indirilebilir.",
      },
      {
        id: "kvkk",
        label: "2. Siteniz izleyici reklam çerezleri ve harici form sunucuları olmadan KVKK uyumlu çalışıyor mu?",
        improvementTip:
          "Veritabanısız ve sıfır çerezli izole yayın modeliyle 6698 KVKK veri riskleri ortadan kaldırılabilir.",
      },
      {
        id: "wcag",
        label: "3. Klavye gezintisi, yüksek kontrast ve ekran okuyucu uyumu (WCAG 2.1 AA) doğrulandı mı?",
        improvementTip:
          "İçeriğe atla bağlantıları, tek H1 hiyerarşisi ve resmi Erişilebilirlik Beyanı ile kamu standardı sağlanabilir.",
      },
      {
        id: "ownership",
        label: "4. Alan adı DNS yönetimi ve kurumsal içerik kontrolü şeffaf biçimde kurumunuzda mı?",
        improvementTip:
          "Açık standartlar ve sözleşmeye göre belirlenen kod devri veya yönetilen lisans modeliyle kontrol kurumda tutulabilir.",
      },
      {
        id: "peak",
        label: "5. Duyuru, kayıt veya ihale günlerindeki ani trafik artışlarında site kesintisiz kalıyor mu?",
        improvementTip:
          "Global Edge CDN dağıtımı sayesinde eşzamanlı trafik patlamalarında veritabanı darboğazı oluşmaz.",
      },
    ],
  },
  en: {
    eyebrow: "30-Second Self-Assessment",
    title: "How ready is your current portal for European public-sector standards?",
    subtitle:
      "Answer 5 practical questions directly in your browser to benchmark speed, privacy, and WCAG accessibility maturity.",
    options: [
      { value: "yes", label: "Yes" },
      { value: "partial", label: "Partially" },
      { value: "no", label: "No" },
    ],
    scoreLabel: "Digital Standard Score",
    tierHigh: "High Maturity — Ready for advanced modules & refinement",
    tierMid: "Moderate Maturity — Key speed, privacy, or WCAG gaps remain",
    tierLow: "High Priority — Strong upside from modernizing your architecture",
    recommendationsHeading: "Top Priority Improvements",
    allGoodNote:
      "Your fundamentals look solid—reach out whenever you want to add new civic modules or run an audit.",
    emailResultCta: "Email Score for Technical Review",
    resetLabel: "Reset",
    privacyHint: "Computed 100% locally in your browser; nothing is stored.",
    questions: [
      {
        id: "speed",
        label: "1. Does your website load in under 2 seconds on mobile with zero layout shift?",
        improvementTip:
          "Pre-compiled edge delivery and WebP optimization bring mobile paint times under one second.",
      },
      {
        id: "kvkk",
        label: "2. Does it operate without third-party ad cookies or external form processors (GDPR/KVKK)?",
        improvementTip:
          "A database-free, zero-tracker architecture eliminates unnecessary personal-data exposure.",
      },
      {
        id: "wcag",
        label: "3. Have keyboard navigation, contrast ratios, and screen-reader semantics (WCAG 2.1 AA) been verified?",
        improvementTip:
          "Adding skip links, clean heading hierarchy, and a formal Accessibility Statement establishes public compliance.",
      },
      {
        id: "ownership",
        label: "4. Do your domain DNS control and institutional content remain transparently under your organization?",
        improvementTip:
          "Open web standards paired with contract-defined code handover or managed licensing keep control with your institution.",
      },
      {
        id: "peak",
        label: "5. Does your portal stay uninterrupted during major announcement or registration surges?",
        improvementTip:
          "Global Edge CDN distribution removes database bottlenecks during peak citizen traffic.",
      },
    ],
  },
};

const SCORE_MAP: Record<AnswerLevel, number> = {
  yes: 20,
  partial: 10,
  no: 0,
};

/** Gofore-inspired 100% client-side 5-question institutional digital maturity checkup. */
export function DigitalReadinessQuiz({ locale }: { locale: Locale }) {
  const copy = QUIZ_COPY[locale];
  const [answers, setAnswers] = useState<Record<string, AnswerLevel>>({
    speed: "partial",
    kvkk: "partial",
    wcag: "no",
    ownership: "yes",
    peak: "partial",
  });

  const score = useMemo(
    () =>
      copy.questions.reduce(
        (total, q) => total + SCORE_MAP[answers[q.id] ?? "partial"],
        0
      ),
    [answers, copy.questions]
  );

  const priorityTips = useMemo(
    () =>
      copy.questions
        .filter((q) => (answers[q.id] ?? "partial") !== "yes")
        .slice(0, 3),
    [answers, copy.questions]
  );

  const tierLabel =
    score >= 80 ? copy.tierHigh : score >= 50 ? copy.tierMid : copy.tierLow;

  const mailtoSubject =
    locale === "tr"
      ? `NormTürk Dijital Standart Öz-Değerlendirme (${score}/100)`
      : `NormTürk Digital Readiness Checkup (${score}/100)`;

  const mailtoBody =
    locale === "tr"
      ? `Merhaba NormTürk Ekibi,\n\nKurumumuz için yaptığımız 5 soruluk öz-değerlendirme skoru: ${score}/100.\nÖncelikli iyileştirme başlıkları:\n${priorityTips
          .map((t) => `- ${t.improvementTip}`)
          .join("\n")}\n\nTeknik değerlendirme görüşmesi talep ediyoruz.`
      : `Hello NormTürk Team,\n\nOur 5-question institutional readiness score is ${score}/100.\nPriority improvement areas:\n${priorityTips
          .map((t) => `- ${t.improvementTip}`)
          .join("\n")}\n\nWe would like to request a technical review.`;

  const resetAnswers = () => {
    setAnswers({
      speed: "partial",
      kvkk: "partial",
      wcag: "no",
      ownership: "yes",
      peak: "partial",
    });
  };

  return (
    <section
      id="oz-degerlendirme"
      className="scroll-mt-20 border-t border-slate-200/80 bg-white py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="rounded-3xl border border-slate-200/90 bg-[#FAFAFA] p-6 md:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-900">
                <Gauge className="h-3.5 w-3.5" aria-hidden={true} />
                <span>{copy.eyebrow}</span>
              </p>
              <h2 className="mt-2.5 text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
                {copy.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {copy.subtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={resetAnswers}
              className="inline-flex w-fit items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden={true} />
              <span>{copy.resetLabel}</span>
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Questions */}
            <div className="space-y-3 lg:col-span-7">
              {copy.questions.map((q) => {
                const current = answers[q.id] ?? "partial";
                return (
                  <div
                    key={q.id}
                    className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white p-4 sm:flex-row sm:items-center"
                  >
                    <p className="text-sm font-medium leading-snug text-slate-800">
                      {q.label}
                    </p>
                    <div
                      role="group"
                      aria-label={q.label}
                      className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1"
                    >
                      {copy.options.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          aria-pressed={current === opt.value}
                          onClick={() =>
                            setAnswers((prev) => ({
                              ...prev,
                              [q.id]: opt.value,
                            }))
                          }
                          className={cn(
                            "rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900",
                            current === opt.value
                              ? "bg-slate-900 text-white"
                              : "text-slate-600 hover:bg-white hover:text-slate-900"
                          )}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Live Score & Recommendations */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
              <div>
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      {copy.scoreLabel}
                    </p>
                    <p
                      aria-live="polite"
                      className="mt-1 font-mono text-4xl font-bold tracking-tight text-slate-900"
                    >
                      {score}
                      <span className="text-lg font-medium text-slate-400">
                        /100
                      </span>
                    </p>
                  </div>
                  <span
                    className={cn(
                      "rounded-full border px-3 py-1 font-mono text-xs font-semibold",
                      score >= 80
                        ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                        : score >= 50
                        ? "border-amber-200 bg-amber-50 text-amber-800"
                        : "border-blue-200 bg-blue-50 text-blue-900"
                    )}
                  >
                    {score >= 80 ? "A" : score >= 50 ? "B" : "C"}
                  </span>
                </div>

                <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-slate-900 to-blue-800 transition-all duration-300"
                    style={{ width: `${score}%` }}
                  />
                </div>
                <p className="mt-3 text-xs font-medium text-slate-600">
                  {tierLabel}
                </p>

                <div className="mt-6 border-t border-slate-100 pt-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {copy.recommendationsHeading}
                  </p>
                  {priorityTips.length === 0 ? (
                    <p className="mt-3 text-sm leading-relaxed text-emerald-800">
                      {copy.allGoodNote}
                    </p>
                  ) : (
                    <ul className="mt-3 space-y-2.5">
                      {priorityTips.map((tip) => (
                        <li
                          key={tip.id}
                          className="flex items-start gap-2 text-xs leading-relaxed text-slate-600"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-900"
                            aria-hidden={true}
                          />
                          <span>{tip.improvementTip}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4">
                <a
                  href={`mailto:info@normturk.dev?subject=${encodeURIComponent(
                    mailtoSubject
                  )}&body=${encodeURIComponent(mailtoBody)}`}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden={true} />
                  <span>{copy.emailResultCta}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden={true} />
                </a>
                <p className="mt-2.5 text-center text-[11px] text-slate-400">
                  {copy.privacyHint}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

