import { TrustCenterView } from "@/components/TrustCenterView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  locale: "tr",
  title: "Güven ve Uyumluluk Merkezi",
  description:
    "NormTürk'ün 6698 KVKK, sıfır izleyici çerez, OWASP güvenlik sınırı, esnek sözleşme sahipliği ve sorumlu güvenlik bildirimi taahhütleri.",
  trPath: "/guven-merkezi/",
  enPath: "/en/trust-center/",
});

export default function TrustCenterPage() {
  return <TrustCenterView locale="tr" />;
}

