import { LandingPage } from "@/components/LandingPage";
import { DICTIONARY } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

const trMeta = DICTIONARY.tr.meta;

export const metadata = buildPageMetadata({
  locale: "tr",
  title: trMeta.title,
  description: trMeta.description,
  trPath: "/",
  enPath: "/en/",
});

export default function HomePage() {
  return <LandingPage locale="tr" />;
}
