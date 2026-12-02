import type { MetadataRoute } from "next";
import { DICTIONARY } from "@/lib/i18n";

export const dynamic = "force-static";

const BASE_URL = "https://serhat-ture.github.io/st";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-02");

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, lastModified, priority: 1.0 },
    { url: `${BASE_URL}/en/`, lastModified, priority: 0.9 },
    { url: `${BASE_URL}/guven-merkezi/`, lastModified, priority: 0.8 },
    { url: `${BASE_URL}/en/trust-center/`, lastModified, priority: 0.8 },
    { url: `${BASE_URL}/erisilebilirlik/`, lastModified, priority: 0.7 },
    { url: `${BASE_URL}/en/accessibility/`, lastModified, priority: 0.7 },
    { url: `${BASE_URL}/kurumsal-ozet/`, lastModified, priority: 0.7 },
    { url: `${BASE_URL}/en/executive-brief/`, lastModified, priority: 0.7 },
    { url: `${BASE_URL}/kvkk/`, lastModified, priority: 0.5 },
    { url: `${BASE_URL}/en/privacy/`, lastModified, priority: 0.5 },
  ];

  const caseRoutes: MetadataRoute.Sitemap = DICTIONARY.tr.caseStudies.items.flatMap(
    (item) => [
      { url: `${BASE_URL}/vaka/${item.slug}/`, lastModified, priority: 0.8 },
      { url: `${BASE_URL}/en/case/${item.slug}/`, lastModified, priority: 0.8 },
    ]
  );

  return [...staticRoutes, ...caseRoutes];
}

