import type { Metadata } from "next";
import { DICTIONARY, type Locale } from "@/lib/i18n";

const BASE_URL = "https://serhat-ture.github.io/st";

/** Build localized Next.js Metadata without repeating OpenGraph and Twitter boilerplate. */
export function buildPageMetadata({
  locale,
  title,
  description,
  trPath,
  enPath,
}: {
  locale: Locale;
  title: string;
  description: string;
  trPath: string;
  enPath: string;
}): Metadata {
  const dict = DICTIONARY[locale];
  const currentPath = locale === "tr" ? trPath : enPath;
  const canonicalUrl = `${BASE_URL}${currentPath}`;

  return {
    title: title.includes("NormTürk") ? { absolute: title } : title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        tr: `${BASE_URL}${trPath}`,
        en: `${BASE_URL}${enPath}`,
      },
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "NormTürk",
      locale: dict.meta.ogLocale,
      type: "website",
      images: [
        {
          url: dict.meta.ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [dict.meta.ogImage],
    },
  };
}

