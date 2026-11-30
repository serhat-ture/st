import { LandingPage } from "@/components/LandingPage";
import { DICTIONARY } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

const enMeta = DICTIONARY.en.meta;

export const metadata = buildPageMetadata({
  locale: "en",
  title: enMeta.title,
  description: enMeta.description,
  trPath: "/",
  enPath: "/en/",
});

export default function EnglishHomePage() {
  return <LandingPage locale="en" />;
}
