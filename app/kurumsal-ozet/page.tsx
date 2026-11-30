import { ExecutiveBriefView } from "@/components/ExecutiveBriefView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  locale: "tr",
  title: "Kurumsal Tanıtım Föyü",
  description:
    "NormTürk kurumsal web mimarileri, güvenlik standartları ve 5 adımlı teslimat modeli için yazdırılabilir 1 sayfalık yönetici özeti.",
  trPath: "/kurumsal-ozet/",
  enPath: "/en/executive-brief/",
});

export default function TurkishExecutiveBriefPage() {
  return <ExecutiveBriefView locale="tr" />;
}

