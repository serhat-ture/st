import type { Metadata } from "next";
import { CaseStudyDetailView } from "@/components/CaseStudyDetailView";
import { DICTIONARY } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return DICTIONARY.en.caseStudies.items.map((item) => ({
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
    DICTIONARY.en.caseStudies.items.find((item) => item.slug === slug) ??
    DICTIONARY.en.caseStudies.items[0];

  return buildPageMetadata({
    locale: "en",
    title: study.title,
    description: study.summary,
    trPath: `/vaka/${study.slug}/`,
    enPath: `/en/case/${study.slug}/`,
  });
}

export default async function EnglishCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <CaseStudyDetailView locale="en" slug={slug} />;
}

