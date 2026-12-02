import { AccessibilityStatementView } from "@/components/AccessibilityStatementView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  locale: "tr",
  title: "Erişilebilirlik Beyanı",
  description:
    "NormTürk kurumsal web sitesinin WCAG 2.1 Seviye AA erişilebilirlik standartları, klavye uyumu ve geri bildirim kanalları.",
  trPath: "/erisilebilirlik/",
  enPath: "/en/accessibility/",
});

export default function AccessibilityPage() {
  return <AccessibilityStatementView locale="tr" />;
}

