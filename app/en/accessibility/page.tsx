import { AccessibilityStatementView } from "@/components/AccessibilityStatementView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  locale: "en",
  title: "Accessibility Statement",
  description:
    "NormTürk WCAG 2.1 Level AA accessibility commitments, keyboard and screen-reader support, and accessibility feedback channels.",
  trPath: "/erisilebilirlik/",
  enPath: "/en/accessibility/",
});

export default function EnglishAccessibilityPage() {
  return <AccessibilityStatementView locale="en" />;
}

