import { LegalView } from "@/components/LegalView";
import { DICTIONARY } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  locale: "en",
  title: DICTIONARY.en.legal.pageTitle,
  description: DICTIONARY.en.legal.pageDescription,
  trPath: "/kvkk/",
  enPath: "/en/privacy/",
});

export default function PrivacyPage() {
  return <LegalView locale="en" />;
}

