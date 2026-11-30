import { LegalView } from "@/components/LegalView";
import { DICTIONARY } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  locale: "tr",
  title: DICTIONARY.tr.legal.pageTitle,
  description: DICTIONARY.tr.legal.pageDescription,
  trPath: "/kvkk/",
  enPath: "/en/privacy/",
});

export default function KvkkPage() {
  return <LegalView locale="tr" />;
}

