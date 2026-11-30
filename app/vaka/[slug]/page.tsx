import type { Metadata } from "next";
import { CaseStudyDetailView } from "@/components/CaseStudyDetailView";
import { DICTIONARY } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return DICTIONARY.tr.caseStudies.items.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study =
    DICTIONARY.tr.caseStudies.items.find((item) => item.slug === slug) ??
    DICTIONARY.tr.caseStudies.items[0];

  return buildPageMetadata({
    locale: "tr",
    title: study.title,
    description: study.summary,
    trPath: `/vaka/${study.slug}/`,
    enPath: `/en/case/${study.slug}/`,
  });
}

export default async function TurkishCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <CaseStudyDetailView locale="tr" slug={slug} />;
}

