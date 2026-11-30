import { ExecutiveBriefView } from "@/components/ExecutiveBriefView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  locale: "en",
  title: "Executive Brief",
  description:
    "Printable one-page executive overview of NormTürk enterprise web architectures, compliance standards, and delivery process.",
  trPath: "/kurumsal-ozet/",
  enPath: "/en/executive-brief/",
});

export default function EnglishExecutiveBriefPage() {
  return <ExecutiveBriefView locale="en" />;
}

