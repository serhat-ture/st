import { TrustCenterView } from "@/components/TrustCenterView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  locale: "en",
  title: "Trust & Compliance Center",
  description:
    "NormTürk security, GDPR & KVKK data minimization, zero-cookie delivery, flexible contracting, and responsible disclosure commitments.",
  trPath: "/guven-merkezi/",
  enPath: "/en/trust-center/",
});

export default function EnglishTrustCenterPage() {
  return <TrustCenterView locale="en" />;
}

