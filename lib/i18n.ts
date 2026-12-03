export type Locale = "tr" | "en";

export interface NavItem {
  label: string;
  href: string;
}

export interface HeroSpec {
  label: string;
  value: string;
}

export interface TrustStandardCopy {
  id: "uptime" | "privacy" | "security" | "speed";
  title: string;
  metricPrefix: string;
  metricNumber: number;
  metricSuffix: string;
  metricDecimals?: number;
  description: string;
}

export interface ProductionScreenItem {
  src: string;
  width: number;
  height: number;
  badge: string;
  title: string;
  caption: string;
  alt: string;
}

export interface CaseStudyCopy {
  slug: string;
  category: string;
  badge: string;
  title: string;
  clientType: string;
  filterGroup:
    | "municipality"
    | "education"
    | "sports"
    | "transparency"
    | "culture";
  summary: string;
  impact: string;
  tags: string[];
  scrimClass: string;
  previewVariant: "employment" | "nursery" | "sports" | "budget" | "museum";
  ariaLabel: string;
  problem: string;
  solution: string;
  citizenBenefits: string[];
  institutionBenefits: string[];
  architectureHighlights: string[];
  deliverables: string[];
  productionScreens?: ProductionScreenItem[];
}

export interface SolutionTabCopy {
  id: "municipalities" | "education" | "sports";
  moduleCode: string;
  deliveryEstimate: string;
  label: string;
  eyebrow: string;
  headline: string;
  description: string;
  needs: string[];
  outcomes: string[];
}

export interface ProcessStepCopy {
  step: string;
  title: string;
  duration: string;
  description: string;
}

export interface TeamPillarCopy {
  id: "architecture" | "ux" | "security";
  role: string;
  focus: string;
  description: string;
}

export interface TechStackItemCopy {
  name: string;
  category: string;
  detail: string;
}

export interface FaqItemCopy {
  question: string;
  answer: string;
}

export interface LegalSectionCopy {
  heading: string;
  body: string[];
}

export interface SiteDictionary {
  common: {
    copyEmailLabel: string;
    copiedEmailLabel: string;
    copyEmailAriaLabel: string;
  };
  meta: {
    title: string;
    description: string;
    ogLocale: string;
    ogImage: string;
  };
  header: {
    navLabel: string;
    mobileNavLabel: string;
    mobileDialogLabel: string;
    languageNavLabel: string;
    openMenuLabel: string;
    closeMenuLabel: string;
    ctaLabel: string;
    navItems: NavItem[];
  };
  hero: {
    eyebrow: string;
    headlineStart: string;
    headlineAccent: string;
    subtitle: string;
    primaryCta: string;
    primaryCtaSubject: string;
    secondaryCta: string;
    specs: HeroSpec[];
    preview: {
      browserUrl: string;
      statusBadge: string;
      cwvLabel: string;
      cwvScore: string;
      kvkkLabel: string;
      kvkkStatus: string;
      caption: string;
    };
  };
  institutionStrip: {
    label: string;
    items: string[];
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    card1: {
      badge: string;
      title: string;
      description: string;
      nodes: { title: string; value: string }[];
    };
    card2: {
      badge: string;
      title: string;
      description: string;
      features: string[];
    };
    card3: {
      badge: string;
      title: string;
      description: string;
      tags: string[];
    };
    card4: {
      badge: string;
      title: string;
      description: string;
      metrics: { metric: string; score: string }[];
    };
  };
  solutions: {
    eyebrow: string;
    title: string;
    subtitle: string;
    needsHeading: string;
    outcomesHeading: string;
    tabs: SolutionTabCopy[];
  };
  standards: {
    eyebrow: string;
    title: string;
    items: TrustStandardCopy[];
  };
  process: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: ProcessStepCopy[];
  };
  caseStudies: {
    eyebrow: string;
    title: string;
    subtitle: string;
    detailLinkLabel: string;
    backToListLabel: string;
    prevCaseLabel: string;
    nextCaseLabel: string;
    problemHeading: string;
    solutionHeading: string;
    citizenBenefitsHeading: string;
    institutionBenefitsHeading: string;
    architectureHeading: string;
    deliverablesHeading: string;
    requestCtaLabel: string;
    printCaseLabel: string;
    galleryHeading: string;
    gallerySubtitle: string;
    galleryPrivacyBadge: string;
    anchorNav: {
      overview: string;
      gallery: string;
      demo: string;
      benefits: string;
      architecture: string;
      deliverables: string;
    };
    filterLabels: {
      all: string;
      municipality: string;
      education: string;
      sports: string;
      transparency: string;
      culture: string;
    };
    items: CaseStudyCopy[];
  };
  about: {
    eyebrow: string;
    title: string;
    lead: string;
    body: string;
    locationBadge: string;
    teamPillars: TeamPillarCopy[];
  };
  techStack: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: TechStackItemCopy[];
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: FaqItemCopy[];
  };
  closingCta: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    briefCta: string;
  };
  legal: {
    pageTitle: string;
    pageDescription: string;
    eyebrow: string;
    title: string;
    updatedAt: string;
    intro: string;
    sections: LegalSectionCopy[];
    backHomeLabel: string;
  };
  notFound: {
    code: string;
    title: string;
    description: string;
    trHomeLabel: string;
    enHomeLabel: string;
  };
  footer: {
    eyebrow: string;
    tagline: string;
    location: string;
    legalLinkLabel: string;
    briefLinkLabel: string;
    copyright: string;
    subline: string;
  };
}

export const DICTIONARY: Record<Locale, SiteDictionary> = {
  tr: {
    common: {
      copyEmailLabel: "E-postayı Kopyala",
      copiedEmailLabel: "Kopyalandı",
      copyEmailAriaLabel: "info@normturk.dev adresini panoya kopyala",
    },
    meta: {
      title: "NormTürk — Kurumlar İçin Yeni Nesil Dijital Standartlar",
      description:
        "Belediyeler, resmi kurumlar, eğitim kurumları ve spor kulüpleri için güvenli, KVKK uyumlu, yüksek performanslı kurumsal web mimarileri.",
      ogLocale: "tr_TR",
      ogImage: "https://serhat-ture.github.io/st/og-normturk.png",
    },
    header: {
      navLabel: "Ana",
      mobileNavLabel: "Mobil",
      mobileDialogLabel: "Mobil Menü",
      languageNavLabel: "Dil seçimi",
      openMenuLabel: "Menüyü Aç",
      closeMenuLabel: "Menüyü Kapat",
      ctaLabel: "İletişime Geç",
      navItems: [
        { label: "Hizmetler", href: "#hizmetler" },
        { label: "Çözümler", href: "#cozumler" },
        { label: "Süreç", href: "#surec" },
        { label: "Vaka Çalışmaları", href: "#vaka-calismalari" },
        { label: "Ekibimiz", href: "#hakkimizda" },
      ],
    },
    hero: {
      eyebrow: "Kamu, Eğitim ve Spor Kurumları İçin Kurumsal Web Mimarisi",
      headlineStart: "Kurumlar İçin Yeni Nesil",
      headlineAccent: "Dijital Standartlar.",
      subtitle:
        "Belediyeler, eğitim kurumları ve organizasyonlar için güvenli, KVKK uyumlu, sıfır veritabanı riski taşıyan premium web mimarileri tasarlıyor ve inşa ediyoruz.",
      primaryCta: "Kurumsal Teklif Al",
      primaryCtaSubject: "NormT%C3%BCrk%20Kurumsal%20Mimari%20Talebi",
      secondaryCta: "Mimariyi İncele",
      specs: [
        { label: "Kurum Odağı", value: "Kamu & Eğitim" },
        { label: "Ölçek Hedefi", value: "Yüksek Trafik" },
        { label: "Mevzuat Uyum", value: "KVKK & WCAG" },
        { label: "Teslim Süresi", value: "3–5 Hafta" },
      ],
      preview: {
        browserUrl: "istihdam.belediye.gov.tr",
        statusBadge: "İzole Edge Yayını",
        cwvLabel: "Core Web Vitals Hedefi",
        cwvScore: "100 / 100",
        kvkkLabel: "Veri Güvenliği",
        kvkkStatus: "6698 KVKK Uyumlu",
        caption: "Konsept Vitrin — Belediye İstihdam Merkezi",
      },
    },
    institutionStrip: {
      label: "Hedef Kurum Mimarileri",
      items: [
        "Büyükşehir Belediyeleri",
        "İlçe Belediyeleri",
        "Üniversiteler & Akademiler",
        "Kreş & Gündüz Bakımevleri",
        "Spor Kulüpleri & Tesisler",
        "Kamu İştirakleri",
      ],
    },
    services: {
      eyebrow: "Çözüm Mimarisi",
      title: "Kamu ölçeğinde netlik, mühendislik hassasiyeti.",
      subtitle:
        "Şişkin CMS altyapılarından arındırılmış, yalnızca kurumunuzun gerçek ihtiyacına odaklanan modüler ve kalıcı web sistemleri.",
      card1: {
        badge: "Belediyeler & Resmi Kurumlar",
        title: "Kurumsal Platformlar",
        description:
          "Belediye ana portalları, iştirak vitrinleri ve resmi kurum yayınları için WCAG erişilebilirlik standartlarına uyumlu, yüksek trafikli anlarda dahi sarsılmayan kurumsal platformlar.",
        nodes: [
          { title: "Erişilebilirlik", value: "WCAG 2.1 AA" },
          { title: "Kenar Önbellek", value: "Global CDN" },
          { title: "İçerik Yapısı", value: "Modüler Mimari" },
        ],
      },
      card2: {
        badge: "Kariyer Ofisleri",
        title: "İstihdam Portalları",
        description:
          "Bölgesel istihdam ofisleri ve kamu kariyer merkezleri için anlık filtrelenebilir pozisyon vitrinleri ve sadeleştirilmiş vatandaş başvuru akışları.",
        features: [
          "Anlık İlan & Sektör Filtreleme",
          "Mobil Öncelikli Başvuru Rehberi",
          "Sıfır Sunucu Gecikmesi",
        ],
      },
      card3: {
        badge: "Kreş & Spor Kulüpleri",
        title: "Yönetim Sistemleri (Kreş / Spor)",
        description:
          "Belediye kreşleri, eğitim akademileri ve spor tesisleri için şube rehberleri, dönem takvimleri, branş programları ve veli bilgilendirme arayüzleri.",
        tags: [
          "Şube & Kontenjan Vitrinleri",
          "Branş Takvimleri",
          "Veli Rehber Modülü",
        ],
      },
      card4: {
        badge: "Core Web Vitals Mühendisliği",
        title: "Performans Optimizasyonu",
        description:
          "Mevcut ağır ve yavaş kurumsal sitelerin temiz, yüksek hızlı web mimarisine dönüştürülmesi; sıfır düzen kayması (CLS), milisaniye düzeyinde LCP ve maksimum SEO görünürlüğü.",
        metrics: [
          { metric: "Performans", score: "100" },
          { metric: "Erişilebilirlik", score: "100" },
          { metric: "En İyi Pratikler", score: "100" },
          { metric: "SEO", score: "100" },
        ],
      },
    },
    solutions: {
      eyebrow: "Kurum Tipine Göre Çözümler",
      title: "Her kurumun dinamiğine özel kurgu.",
      subtitle:
        "Vatandaş, öğrenci velisi veya sporcu gözüyle tasarlanmış, kurum içi iş yükünü azaltan net arayüzler.",
      needsHeading: "Kurumsal İhtiyaçlar",
      outcomesHeading: "NormTürk Mimari Çıktısı",
      tabs: [
        {
          id: "municipalities",
          moduleCode: "BL-01",
          deliveryEstimate: "3–5 Hafta",
          label: "Belediyeler & İştirakler",
          eyebrow: "Kamu & Yerel Yönetimler",
          headline:
            "Yoğun duyuru trafiğinde dahi yavaşlamayan, erişilebilir kamu portalları.",
          description:
            "Duyuru, ihale bilgilendirme, meclis kararları ve iştirak hizmetlerini tek merkezde sade ve denetlenebilir biçimde sunuyoruz.",
          needs: [
            "Resmi duyuru anlarında sunucu çökmesi riski",
            "Karmaşık CMS panelleri nedeniyle yavaş güncellemeler",
            "Erişilebilirlik (WCAG) ve KVKK uyumluluk beklentisi",
          ],
          outcomes: [
            "Veritabanı sorgusu olmayan dağıtık CDN yayını",
            "Engelli vatandaşlar için tam klavye & ekran okuyucu uyumu",
            "Gereksiz izleyici çerezlerden arındırılmış şeffaf yapı",
          ],
        },
        {
          id: "education",
          moduleCode: "KR-02",
          deliveryEstimate: "3–4 Hafta",
          label: "Eğitim & Kreş Ağları",
          eyebrow: "Kreşler, Akademiler & Okullar",
          headline:
            "Velilerin şube, kontenjan ve dönem takvimine saniyeler içinde ulaştığı şeffaf arayüzler.",
          description:
            "Çok şubeli belediye kreşleri ve eğitim merkezleri için veli rehberleri, yaş grubu programları ve ön kayıt bilgilendirme akışları.",
          needs: [
            "Kayıt dönemlerinde artan veli telefon trafiği",
            "Şube bazlı adres, kontenjan ve program dağınıklığı",
            "Mobil cihazlarda ağır açılan PDF/tablo sayfaları",
          ],
          outcomes: [
            "Şube & yaş grubu bazlı anlık filtrelenebilir rehberler",
            "Mobil öncelikli dönem takvimi ve gerekli evrak listesi",
            "Velilerin telefon ihtiyacını azaltan net bilgilendirme",
          ],
        },
        {
          id: "sports",
          moduleCode: "SP-03",
          deliveryEstimate: "2–4 Hafta",
          label: "Spor Kulüpleri & Tesisler",
          eyebrow: "Belediye & Profesyonel Spor Kompleksleri",
          headline:
            "Branş programlarını, tesis duyurularını ve seçme takvimlerini öne çıkaran dinamik vitrinler.",
          description:
            "Sporcular, aileler ve taraftarlar için branş saatleri, tesis kuralları ve altyapı seçme rehberlerini yüksek hızla sunuyoruz.",
          needs: [
            "Sezon başlarında branş ve saha takvimlerine erişim zorluğu",
            "Görsel ağırlıklı sayfalarda mobilde düşük hız skorları",
            "Çok dilli uluslararası turnuva veya kulüp tanıtım ihtiyacı",
          ],
          outcomes: [
            "WebP optimize tesis görselleri ve sıfır düzen kayması",
            "Branş, yaş ve tesis bazlı sade program tabloları",
            "Türkçe ve İngilizce çift dilli hazır yayın altyapısı",
          ],
        },
      ],
    },
    standards: {
      eyebrow: "Teknolojik Güven ve Standartlar",
      title: "Kamu güvenliği tesadüfe bırakılmaz.",
      items: [
        {
          id: "uptime",
          title: "Sıfır Kesinti",
          metricPrefix: "%",
          metricNumber: 99.99,
          metricSuffix: " SLA Hedefi",
          metricDecimals: 2,
          description:
            "Tek nokta arızası (SPOF) barındırmayan dağıtık kenar düğümleri ile yoğun kamu duyurularında dahi kesintisiz erişim.",
        },
        {
          id: "privacy",
          title: "KVKK Uyumu",
          metricPrefix: "",
          metricNumber: 6698,
          metricSuffix: " Uyumlu",
          description:
            "Gereksiz izleyici çerezler ve üçüncü parti veri sızıntıları olmadan, mevzuata tam uyumlu veri işleme sınırları.",
        },
        {
          id: "security",
          title: "%100 İzole Güvenlik",
          metricPrefix: "",
          metricNumber: 0,
          metricSuffix: " DB Saldırı Yüzeyi",
          description:
            "Veritabanı enjeksiyonu veya sunucu tarafı oturum zafiyetlerine kapalı, salt okunur derlenmiş güvenli mimari.",
        },
        {
          id: "speed",
          title: "Yüksek Hızlı Sunucu Mimarisi",
          metricPrefix: "< ",
          metricNumber: 50,
          metricSuffix: "ms TTFB",
          description:
            "Global CDN önbellekleme, optimize edilmiş varlık dağıtımı ve anlık ilk boyama süresi ile yüksek hız standardı.",
        },
      ],
    },
    process: {
      eyebrow: "Çalışma Süreci",
      title: "Öngörülebilir, belgelenmiş ve şeffaf teslimat.",
      subtitle:
        "Her kurumsal proje; belirsiz takvimler yerine net kilometre taşları, erişilebilirlik denetimleri ve ölçülebilir kalite kapılarıyla ilerler.",
      steps: [
        {
          step: "01",
          title: "Keşif & Kurumsal Analiz",
          duration: "1. Hafta",
          description:
            "Kurum birimleriyle görüşülerek hedef kitle, içerik hacmi, mevzuat (KVKK/WCAG) ve trafik beklentileri netleştirilir.",
        },
        {
          step: "02",
          title: "Bilgi Mimarisi & Arayüz",
          duration: "2. Hafta",
          description:
            "Vatandaşın bilgiye en az adımda ulaşacağı sayfa hiyerarşisi, Bento düzenleri ve kurumsal tasarım dili hazırlanır.",
        },
        {
          step: "03",
          title: "Geliştirme & Performans",
          duration: "3–4. Hafta",
          description:
            "Next.js ve TypeScript ile sıkı tip güvenli, veritabanısız ve kenar önbellekleme uyumlu üretim kodu yazılır.",
        },
        {
          step: "04",
          title: "Erişilebilirlik & Güvenlik Testi",
          duration: "5. Hafta",
          description:
            "Klavye gezintisi, ekran okuyucu uyumu, Core Web Vitals (LCP/CLS/INP) ve sıfır konsol hatası doğrulamaları tamamlanır.",
        },
        {
          step: "05",
          title: "Yayın & Kurumsal Destek",
          duration: "Sürekli",
          description:
            "Edge CDN üzerinde sıfır kesintiyle canlıya alma, ekip içi devir dokümantasyonu ve periyodik içerik güncelleme desteği.",
        },
      ],
    },
    caseStudies: {
      eyebrow: "Vaka Çalışmaları",
      title: "Seçili kurumsal mimariler.",
      subtitle:
        "Her biri yüksek erişilebilirlik, sıfır bakım yükü ve kurumsal saygınlık hedeflenerek kurgulanmış referans konsept arayüzleri.",
      detailLinkLabel: "Detayı & Demoyu İncele",
      backToListLabel: "Tüm Vakalara Dön",
      prevCaseLabel: "Önceki Vaka",
      nextCaseLabel: "Sonraki Vaka",
      problemHeading: "Karşılaşılan Problem",
      solutionHeading: "Mimari Çözüm",
      citizenBenefitsHeading: "Vatandaş İçin Fayda",
      institutionBenefitsHeading: "Kurum İçin Fayda",
      architectureHeading: "Öne Çıkan Mimari Kararlar",
      deliverablesHeading: "Teslimat Kapsamı",
      requestCtaLabel: "Benzer Bir Proje İçin İletişime Geç",
      printCaseLabel: "Vakayı Yazdır",
      galleryHeading: "Anonimleştirilmiş Gerçek Üretim Ekranları",
      gallerySubtitle:
        "Canlı projelerimizden alınan bu ekran görüntüleri KVKK ve kurumsal gizlilik ilkeleri gereği kurum adları ile kişisel verilerden tamamen arındırılmıştır.",
      galleryPrivacyBadge: "Anonimleştirilmiş · 0 Kişisel Veri",
      anchorNav: {
        overview: "Özet",
        gallery: "Üretim Ekranları",
        demo: "Canlı Demo",
        benefits: "Vatandaş & Kurum",
        architecture: "Mimari",
        deliverables: "Teslimatlar",
      },
      filterLabels: {
        all: "Tümü",
        municipality: "Belediye",
        education: "Eğitim & Kreş",
        sports: "Spor",
        transparency: "Şeffaflık & Bütçe",
        culture: "Kültür & Müze",
      },
      items: [
        {
          slug: "belediye-istihdam",
          category: "İstihdam & Kariyer Mimarisi",
          badge: "Anonimleştirilmiş Gerçek Proje",
          title: "Belediye İstihdam Merkezi",
          clientType: "İlçe Belediyesi İstihdam Ofisi",
          filterGroup: "municipality",
          summary:
            "İlçe genelindeki iş arayan vatandaşlar, engelli istihdam takibi ve yerel işverenleri tek panelde buluşturan yüksek erişilebilirlikli kariyer ve yönetim platformu.",
          impact: "1.095+ Aday · Canlı Analitik",
          tags: ["Gerçek Proje", "KVKK", "Yönetim & Raporlama"],
          scrimClass: "from-slate-950/90 via-slate-950/50 to-transparent",
          previewVariant: "employment",
          ariaLabel: "Belediye İstihdam Merkezi arayüz mimarisi önizlemesi",
          problem:
            "Geleneksel belediye istihdam süreçleri dağınık elektronik tablolar ve ağır veritabanı sorguları nedeniyle toplu ilan dönemlerinde yavaşlamakta, engelli istihdamı ve sektörel talep raporlaması manuel yürütülmektedir.",
          solution:
            "Vatandaşlar için anlık filtrelenebilir ilan vitrini, kurum personeli için ise aday/işveren KPI özetleri, engelli istihdam takibi ve aylık işe yerleşme analitiği sunan bütünleşik bir platform kurgulandı.",
          citizenBenefits: [
            "İlçe, sektör ve anahtar kelimeyle sayfa yenilenmeden anında uygun iş bulma",
            "Mobilde karmaşık üyelik duvarı olmadan tek ekranda açık başvuru rehberi",
            "Ekran okuyucu ve klavye ile tam erişilebilir pozisyon kartları",
          ],
          institutionBenefits: [
            "Toplam aday, aktif ilan, işe yerleşen ve engelli istihdam KPI'larını tek ekranda izleme",
            "Aylık işe yerleşme trendi ve en çok aranan meslek raporlarıyla veriye dayalı karar alma",
            "CSV/A4 çıktısıyla hızlı meclis, İŞKUR ve birim raporlaması",
          ],
          architectureHighlights: [
            "Sektör, ilçe ve çalışma türüne göre istemci tarafında milisaniyelik filtreleme",
            "Engelli vatandaş istihdamı ve sektörel talep dağılımı için özel analitik modülleri",
            "WCAG 2.1 AA kontrast, açık/koyu tema desteği ve tam klavye erişilebilirliği",
          ],
          deliverables: [
            "Kurumsal Kariyer Vitrini",
            "Yönetim & KPI Analitik Paneli",
            "Sektörel Raporlama & CSV Modülü",
          ],
          productionScreens: [
            {
              src: "/st/images/ui-employment-overview.webp",
              width: 1440,
              height: 686,
              badge: "Yönetim Paneli · Genel Bakış",
              title: "Kurumsal İstihdam KPI & Engelli Vatandaş Takip Ekranı",
              caption:
                "Toplam aday, aktif ilan, işe yerleşen ve kayıtlı işveren sayaçları ile Engelli Vatandaş İstihdamı modülünü tek bakışta sunan gerçek yönetim ekranı (kurum ve kullanıcı bilgileri anonimleştirilmiştir).",
              alt: "Anonimleştirilmiş belediye istihdam merkezi genel bakış yönetim paneli ekran görüntüsü",
            },
            {
              src: "/st/images/ui-employment-analytics.webp",
              width: 1440,
              height: 778,
              badge: "Analitik · Raporlar",
              title: "Aylık İşe Yerleşme Trendi & Sektörel Talep Dağılımı",
              caption:
                "Zaman serisi işe yerleşme grafiği, sektör bazlı personel talebi çubukları ve en çok aranan ilk 5 meslek grubunu gerçek zamanlı görselleştiren raporlama ekranı.",
              alt: "Anonimleştirilmiş belediye istihdam merkezi aylık trend ve sektörel talep analitik raporu ekran görüntüsü",
            },
          ],
        },
        {
          slug: "kres-akademi-agi",
          category: "Eğitim & Kurumsal Yönetim",
          badge: "Anonimleştirilmiş Gerçek Proje",
          title: "Belediye Kreş & Akademi Ağı",
          clientType: "İlçe Belediyesi Kreş ve Gündüz Bakımevleri",
          filterGroup: "education",
          summary:
            "Çok şubeli belediye kreşleri için kontenjan takibi, şube haritası, günlük eğitim/beslenme akış programı ve WCAG 2.2 AA uyumlu veli bilgilendirme portalı.",
          impact: "Günlük Akış & Çok Şubeli Rehber",
          tags: ["Gerçek Proje", "Günlük Akış", "KVKK"],
          scrimClass: "from-slate-950/90 via-slate-900/50 to-transparent",
          previewVariant: "nursery",
          ariaLabel: "Kreş ve Akademi Ağı arayüz mimarisi önizlemesi",
          problem:
            "Onlarca şubesi bulunan kreş ve akademi ağlarında veliler şube kapasitesi, yaş grubu kriterleri, günlük beslenme/atölye saatleri ve gerekli belgeler için dağınık PDF dosyaları arasında kaybolmaktadır.",
          solution:
            "Tüm şubeleri tek bir sıcak, erişilebilir ve yüksek okunaklı arayüzde toplayan; sabah/öğle/ikindi günlük zaman akışı, şube rehberi ve mahalle bazlı kontenjan filtrelemesi sunan bir veli portalı geliştirildi.",
          citizenBenefits: [
            "Sabah, öğle beslenme ve ikindi atölye evreleriyle çocuğun günlük akışını saat saat inceleme",
            "Mahalle ve yaş grubuna göre açık kontenjanları saniyeler içinde karşılaştırma",
            "Aile gizliliğini koruyan izleyici çerezsiz ve erişilebilir güvenli gezinme",
          ],
          institutionBenefits: [
            "Kayıt dönemlerinde çağrı merkezi ve şube telefon yükünde belirgin azalma",
            "Tüm şubelerin tek standart tasarım dili altında kolay güncellenmesi",
            "Doluluk oranlarının şeffaf ve yazdırılabilir tablo olarak paylaşılması",
          ],
          architectureHighlights: [
            "Sabah / Öğle Beslenme / İkindi Atölye fazlarına ayrılmış kronolojik Günlük Akış zaman çizelgesi",
            "Şube bazlı kapasite, yaş aralığı, harita ve evrak kontrol listesi modülleri",
            "WCAG 2.2 AA erişilebilirlik standartları ve çerezsiz veli gizliliği koruması",
          ],
          deliverables: [
            "Kurumsal Kreş Vitrini & Şube Rehberi",
            "Günlük Akış & Beslenme Zaman Çizelgesi",
            "WCAG Erişilebilirlik & Veli Rehberi",
          ],
          productionScreens: [
            {
              src: "/st/images/ui-nursery-hero.webp",
              width: 1024,
              height: 493,
              badge: "Veli Portalı · Giriş & Şubeler",
              title: "Sıcak Kurumsal Vitrin, Şube Menüsü ve Veli Yönlendirmesi",
              caption:
                "Şubelerimiz, Kurumsal, İmkânlarımız, Öğretmenlerimiz, Galeri ve S.S.S. başlıklarıyla velilerin aradığı bilgiye ilk ekranda ulaştığı sıcak tasarım (kurum adı ve logosu anonimleştirilmiştir).",
              alt: "Anonimleştirilmiş belediye kreş ve gündüz bakımevleri ana sayfa giriş arayüzü ekran görüntüsü",
            },
            {
              src: "/st/images/ui-nursery-schedule.webp",
              width: 1024,
              height: 487,
              badge: "Eğitim Akışı · Günlük Program",
              title: "3 Fazlı Günlük Akış Zaman Çizelgesi & Diyetisyen Öğün Takibi",
              caption:
                "Sabah Evresi (08:30–12:00), Öğle Beslenme & Dinlenme (12:00–14:30) ve İkindi Atölye & Oyun (14:30–17:30) fazlarını kartlar ve saatlik zaman çizelgesiyle sunan canlı ekran.",
              alt: "Anonimleştirilmiş belediye kreşi günlük akış programı zaman çizelgesi arayüzü ekran görüntüsü",
            },
          ],
        },
        {
          slug: "spor-kompleksi-portali",
          category: "Spor Kulüpleri & Tesisler",
          badge: "Anonimleştirilmiş Gerçek Proje",
          title: "Ulusal Spor Kompleksi Portalı",
          clientType: "Belediye Spor Kulübü",
          filterGroup: "sports",
          summary:
            "Canlı maç merkezi, geri sayım, puan durumu, branş programları ve altyapı seçme takvimlerini tek çatı altında sunan ultra hızlı kurumsal spor platformu.",
          impact: "Maç Merkezi & Canlı Fikstür",
          tags: ["Gerçek Proje", "Maç Merkezi", "Çift Dilli"],
          scrimClass: "from-blue-950/90 via-slate-950/50 to-transparent",
          previewVariant: "sports",
          ariaLabel: "Ulusal Spor Kompleksi Portalı arayüz mimarisi önizlemesi",
          problem:
            "Çok branşlı spor kulüpleri ve belediye kompleksleri yüksek boyutlu medya dosyaları, dağınık fikstür sayfaları ve mobil uyumsuz puan tabloları nedeniyle taraftar ve sporculara güncel bilgiyi hızlı ulaştıramamaktadır.",
          solution:
            "Koyu tema Maç Merkezi, sıradaki karşılaşma geri sayımı, canlı puan durumu, WebP görsel optimizasyonu ve branş bazlı okunaklı takvim yapısıyla çalışan kurumsal bir spor portalı kurgulandı.",
          citizenBenefits: [
            "Sıradaki maç geri sayımı, fikstür ve puan durumuna mobilde saniyeler içinde erişim",
            "Branş, gün ve yaş grubuna göre antrenman saatlerine anında ulaşma",
            "Düşük internet hızında dahi anında açılan optimize tesis ve kulüp sayfaları",
          ],
          institutionBenefits: [
            "Maç sonuçları ve sezon takvimi değişikliklerinin tek merkezden hızlı yayını",
            "Maç günü yoğun taraftar trafiğinde sıfır kesinti ve öngörülebilir düşük maliyet",
            "Yazdırılabilir seans listesiyle tesis giriş panolarına doğrudan çıktı alma",
          ],
          architectureHighlights: [
            "Geri sayım sayaçlı koyu tema Maç Merkezi ve öne çıkan kulüp satırlı Puan Durumu",
            "Branş, yaş grubu ve tesis salonuna göre hızlı program görünümü",
            "Türkçe ve İngilizce uluslararası turnuva duyuru desteği",
          ],
          deliverables: [
            "Maç Merkezi & Puan Durumu Modülü",
            "Tesis & Branş Portalı",
            "TR / EN Çift Dilli Yayın",
          ],
          productionScreens: [
            {
              src: "/st/images/ui-sports-matchcenter.webp",
              width: 1440,
              height: 777,
              badge: "Canlı Modül · Maç Merkezi",
              title: "Sıradaki Karşılaşma Geri Sayımı & Puan Durumu Arayüzü",
              caption:
                "Genel Bakış / Fikstür / Puan Durumu sekmeleri, saniyelik maç geri sayımı, son maç skoru ve kulübü görsel olarak vurgulayan lig tablosu (tüm kulüp adları ve armaları anonimleştirilmiştir).",
              alt: "Anonimleştirilmiş belediye spor kulübü koyu tema maç merkezi, geri sayım ve puan durumu arayüz ekran görüntüsü",
            },
          ],
        },
        {
          slug: "dijital-kent-muzesi",
          category: "Kültürel Miras & Dijital Müze",
          badge: "Anonimleştirilmiş Gerçek Proje",
          title: "Dijital Kent Müzesi & Kültürel Arşiv Portalı",
          clientType: "Kültür & Sosyal İşler Müdürlüğü",
          filterGroup: "culture",
          summary:
            "360° müze evi gezisi, kronolojik zaman tüneli, sesli rehber, altyazı desteği ve yerleşik erişilebilirlik paneli sunan küratoryal dijital kent müzesi.",
          impact: "360° Tur · Sesli Rehber · TR/EN",
          tags: ["Gerçek Proje", "360° Müze", "Sesli Rehber & WCAG"],
          scrimClass: "from-stone-950/90 via-stone-900/55 to-transparent",
          previewVariant: "museum",
          ariaLabel: "Dijital Kent Müzesi ve Kültürel Arşiv Portalı önizlemesi",
          problem:
            "Yerel müzelerin tarihi arşivleri, sözlü tarih kayıtları ve sergi salonları yalnızca fiziksel ziyaretçilerle sınırlı kalmakta; öğrenciler, araştırmacılar ve engelli bireyler için çevrimiçi, erişilebilir ve çok dilli erişim sağlanamamaktadır.",
          solution:
            "6 kalıcı galeri, 360° sanal müze evi gezisi, sahne bazlı kronolojik hikâye akışı, hız/altyazı kontrollü sesli rehber oynatıcısı ve TR/EN erişilebilirlik çubuğu içeren editöryel bir kültür platformu geliştirildi.",
          citizenBenefits: [
            "Fiziksel mesafe olmadan 360° sanal müze gezisi ve kronolojik zaman tüneli deneyimi",
            "Altyazı ve oynatma hızı kontrollü (1x) dahili sesli rehber ile kapsayıcı dinleme",
            "Üst çubukta tek tıkla erişilebilirlik ayarları ve TR/EN dil geçişi",
          ],
          institutionBenefits: [
            "Kentin tarihi belge ve arşivlerinin kalıcı, denetlenebilir dijital envantere dönüşmesi",
            "Okullar ve kültürel turizm için 7/24 açık, yüksek prestijli dijital tanıtım vitrini",
            "Sıfır veritabanı riski ve düşük barındırma maliyetiyle uzun ömürlü arşiv yayını",
          ],
          architectureHighlights: [
            "6 kalıcı galeri navigasyonu ve sahne bazlı (`01 / 05`) kronolojik hikâye akışı",
            "Alt sabitlemeli sesli rehber oynatıcısı, altyazı desteği ve erişilebilirlik paneli",
            "Yüksek çözünürlüklü tarihi arşiv görselleri için optimize WebP dağıtımı",
          ],
          deliverables: [
            "Küratoryal Müze Lobisi & 6 Galeri",
            "Kronolojik Hikâye & Sesli Rehber Oynatıcısı",
            "TR / EN & Erişilebilirlik Paketi",
          ],
          productionScreens: [
            {
              src: "/st/images/ui-museum-hero.webp",
              width: 1440,
              height: 777,
              badge: "Müze Lobisi · Giriş & Sesli Rehber",
              title: "Küratoryal Giriş Ekranı, 360° Tur ve Sabit Sesli Rehber Çubuğu",
              caption:
                "6 kalıcı galeri üst navigasyonu, TR/EN dil seçici, özel Erişilebilirlik düğmesi, 360° sanal tur çağrısı ve altyazı/hız kontrollü sesli rehber barı (ilçe ve kurum adları anonimleştirilmiştir).",
              alt: "Anonimleştirilmiş dijital kent müzesi giriş lobisi, erişilebilirlik paneli ve sesli rehber oynatıcısı ekran görüntüsü",
            },
          ],
        },
        {
          slug: "acik-butce-seffaflik",
          category: "Açık Yönetim & Şeffaflık",
          badge: "İnteraktif Mimari Konsept",
          title: "Belediye Açık Bütçe & Stratejik Plan Panosu",
          clientType: "Mali Hizmetler & Strateji Geliştirme",
          filterGroup: "transparency",
          summary:
            "Belediye bütçe kalemlerini, müdürlük gerçekleşme oranlarını ve stratejik plan hedeflerini vatandaşın anlayacağı görsel netlikte sunan şeffaflık portalı.",
          impact: "CSV & A4 Hazır",
          tags: ["Açık Veri", "Şeffaflık", "WCAG AA"],
          scrimClass: "from-slate-950/90 via-blue-950/55 to-transparent",
          previewVariant: "budget",
          ariaLabel: "Belediye Açık Bütçe ve Stratejik Plan Panosu önizlemesi",
          problem:
            "Belediye bütçeleri ve faaliyet raporları çoğunlukla yüzlerce sayfalık taranmış PDF dosyaları içinde kaldığından vatandaşlar ve meclis üyeleri müdürlük bazlı gerçekleşmeleri hızla karşılaştıramamaktadır.",
          solution:
            "Müdürlük ve mali dönem bazlı filtrelenebilen, bütçe gerçekleşme çubukları, stratejik hedef yüzdeleri ve tek tıkla CSV/A4 çıktısı sunan hafif bir şeffaflık panosu tasarlandı.",
          citizenBenefits: [
            "Karmaşık mali tablolar yerine müdürlük bazlı görsel ilerleme çubuklarıyla net okuma",
            "Yıl ve harcama alanına göre tek tıkla arama ve karşılaştırma imkânı",
            "Açık veri formatında (CSV) indirilebilir şeffaf kamu kalemleri",
          ],
          institutionBenefits: [
            "Meclis ve strateji sunumları için doğrudan A4 yazdırılabilir güncel özet",
            "CİMER ve bilgi edinme başvurularını azaltan proaktif mali şeffaflık",
            "Sıfır gizli maliyet ve yapılan anlaşmaya göre esnek kurumsal sahiplik modeli",
          ],
          architectureHighlights: [
            "Müdürlük, mali yıl ve anahtar kelimeye göre sıfır gecikmeli bütçe filtreleme",
            "UTF-8 BOM uyumlu tek tıkla Excel/CSV açık veri dışa aktarımı",
            "Yüksek kontrastlı görsel çubuklar ve ekran okuyucu uyumlu veri etiketleri",
          ],
          deliverables: [
            "Açık Bütçe & Hedef Panosu",
            "CSV / A4 Raporlama Modülü",
            "Açık Veri Yayın Şablonu",
          ],
        },
      ],
    },
    about: {
      eyebrow: "Kurumsal Ekip",
      title: "Ankara merkezli mühendislik ve tasarım ekibi.",
      lead: "NormTürk; kamu kurumları, belediyeler, eğitim ağları ve spor organizasyonları için yüksek güvenlikli dijital mimariler geliştiren uzman bir yazılım ve arayüz tasarım ekibidir.",
      body: "Karmaşık içerik yönetim sistemlerinin yarattığı bakım yükü ve güvenlik açıkları yerine; yalın, denetlenebilir ve uzun ömürlü web sistemleri kuruyoruz. Her projeyi mühendislik disiplini, erişilebilirlik standartları ve kurumsal estetik dengesiyle ele alıyoruz.",
      locationBadge: "Ankara, Türkiye · Kurumsal B2B Teknoloji Ekibi",
      teamPillars: [
        {
          id: "architecture",
          role: "Sistem & Ön Yüz Mühendisliği",
          focus: "Next.js · TypeScript · Edge",
          description:
            "Sıfır veritabanı saldırı yüzeyine sahip, hızlı derlenen ve yüksek trafikte dahi kararlılığını koruyan modern web mimarileri.",
        },
        {
          id: "ux",
          role: "Kamu UX & Erişilebilirlik",
          focus: "WCAG 2.1 AA · Bento Tasarım",
          description:
            "Her yaştan vatandaşın ve engelli kullanıcıların bilgiye zahmetsizce ulaşmasını sağlayan yüksek kontrastlı, okunaklı arayüzler.",
        },
        {
          id: "security",
          role: "Güvenlik & Mevzuat Uyumu",
          focus: "6698 KVKK · Sıfır İzleyici",
          description:
            "Üçüncü parti takipçi betiklerden arındırılmış, veri minimizasyonu ilkesini benimseyen denetlenebilir yayın altyapısı.",
        },
      ],
    },
    techStack: {
      eyebrow: "Teknoloji Yığını",
      title: "Kanıtlanmış modern mühendislik temeli.",
      subtitle:
        "Eklenti yığınları yerine endüstri standardı, uzun vadede bakımı kolay ve güvenilir teknolojiler.",
      items: [
        {
          name: "Next.js App Router",
          category: "Çekirdek Çatı",
          detail: "Önceden derlenmiş yüksek hızlı sayfalar ve temiz yönlendirme.",
        },
        {
          name: "TypeScript (Strict)",
          category: "Tip Güvenliği",
          detail: "Derleme aşamasında yakalanan hatalar ve öngörülebilir veri modeli.",
        },
        {
          name: "Tailwind CSS",
          category: "Tasarım Sistemi",
          detail: "Tutarlı boşluk, tipografi ve sıfır kullanılmayan stil çıktısı.",
        },
        {
          name: "Framer Motion",
          category: "Hareket Mimarisi",
          detail: "Yalnızca GPU dostu transform/opacity animasyonları ve reduce-motion.",
        },
        {
          name: "Edge CDN Dağıtımı",
          category: "Altyapı",
          detail: "Tek nokta arızası olmayan küresel kenar önbellekleme.",
        },
        {
          name: "WCAG 2.1 & Core Web Vitals",
          category: "Kalite Standardı",
          detail: "Ekran okuyucu uyumu, sıfır düzen kayması ve hızlı ilk yükleme.",
        },
      ],
    },
    faq: {
      eyebrow: "Sık Sorulan Sorular",
      title: "Karar sürecindeki temel sorular.",
      subtitle:
        "Kurumların teknik ve idari değerlendirme süreçlerinde en sık sorduğu konuları netleştirdik.",
      items: [
        {
          question: "KVKK ve veri güvenliği uyumu nasıl sağlanıyor?",
          answer:
            "Kurduğumuz web vitrinleri veritabanı oturumu, gereksiz analitik çerezleri veya üçüncü parti izleme betikleri barındırmaz. İletişim yalnızca kurumunuzun kendi e-posta adresi üzerinden gerçekleşir; böylece ziyaretçi verisi dış sunuculara aktarılmaz.",
        },
        {
          question: "İçerik güncellemeleri (duyuru, ilan, takvim) nasıl yapılır?",
          answer:
            "Kurum yapınıza göre iki model sunuyoruz: Teknik ekip doğrudan sürüm kontrollü yapılandırma üzerinden güncelleme yapabilir ya da NormTürk destek paketi kapsamında gönderdiğiniz duyuru ve takvimler aynı iş günü içinde yayına alınır.",
        },
        {
          question: "Ortalama bir kurumsal projenin teslim süresi nedir?",
          answer:
            "Kapsama bağlı olarak tek merkezli bir kurumsal vitrin veya istihdam portalı 3–5 hafta içinde keşiften canlı yayına kadar tamamlanır.",
        },
        {
          question: "Yayın sonrası bakım, hız ve erişilebilirlik desteği veriyor musunuz?",
          answer:
            "Evet. Teslimat sonrasında periyodik Core Web Vitals kontrolleri, içerik güncellemeleri ve yeni modül eklemeleri için kurumsal bakım ve destek hizmeti sağlıyoruz.",
        },
        {
          question:
            ".gov.tr / .edu.tr / .com.tr alan adı ve kaynak kod sahipliği kurumda mı kalıyor?",
          answer:
            "Alan adı DNS yönetimi, kurumsal içerikler ve kurum verileri her zaman kurumunuzun kontrolünde kalır. Kaynak kod mülkiyeti ve lisanslama kapsamı ise yapılan sözleşmeye göre belirlenir: dileyen kurumlar için tam kaynak kod devri, bakım ve güncelleme yükünü üstlenmek istemeyen kurumlar için ise yönetilen kullanım lisansı modeli sunulur.",
        },
        {
          question:
            "Kurumsal sözleşme, faturalandırma ve teslim sonrası devir süreci nasıl işliyor?",
          answer:
            "Tüm çalışmalar kapsam, teslim takvimi ve gizlilik hükümlerini içeren kurumsal sözleşme ve resmi fatura ile yürütülür. Teslimatta kurum bilgi işlem ekibine teknik devir dokümantasyonu ve kısa bir aktarım oturumu sunulur.",
        },
      ],
    },
    closingCta: {
      eyebrow: "Birlikte Başlayalım",
      title: "Kurumunuzun dijital standardını birlikte belirleyelim.",
      subtitle:
        "Proje kapsamınız, ihale veya teknik değerlendirme talepleriniz için doğrudan ekibimize yazabilirsiniz.",
      primaryCta: "info@normturk.dev",
      secondaryCta: "KVKK Aydınlatma Metni",
      briefCta: "Kurumsal Föyü Yazdır / PDF",
    },
    legal: {
      pageTitle: "KVKK Aydınlatma Metni",
      pageDescription:
        "NormTürk kurumsal web sitesi için 6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında aydınlatma metni.",
      eyebrow: "6698 Sayılı Kanun Kapsamında",
      title: "KVKK Aydınlatma Metni",
      updatedAt: "Son güncelleme: Kasım 2026",
      intro:
        "NormTürk olarak ziyaretçilerimizin gizliliğine ve 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) ilkelerine tam uyum sağlamaya önem veriyoruz. Bu web sitesi veri minimizasyonu ilkesiyle tasarlanmıştır.",
      backHomeLabel: "Ana Sayfaya Dön",
      sections: [
        {
          heading: "1. Veri Sorumlusu",
          body: [
            "Bu web sitesi üzerinden yürütülen iletişim süreçlerinde veri sorumlusu Ankara, Türkiye merkezli NormTürk ekibidir. İletişim için info@normturk.dev adresini kullanabilirsiniz.",
          ],
        },
        {
          heading: "2. Çerezler ve İzleme Politikası",
          body: [
            "Bu web sitesi reklam, davranışsal profilleme veya üçüncü parti izleme amaçlı çerezler kullanmaz. Ziyaretçilerden arka planda kişisel veri veya form verisi toplanmaz.",
          ],
        },
        {
          heading: "3. E-Posta İletişimi ile Paylaşılan Veriler",
          body: [
            "Sayfa üzerindeki info@normturk.dev bağlantısı aracılığıyla kendi e-posta istemciniz üzerinden bize ilettiğiniz ad, kurum bilgisi ve talep içeriği; yalnızca kurumsal tekliflendirme ve iletişim talebinizin yanıtlanması amacıyla işlenir.",
          ],
        },
        {
          heading: "4. KVKK Madde 11 Kapsamındaki Haklarınız",
          body: [
            "6698 sayılı Kanun'un 11. maddesi uyarınca kişisel verilerinizin işlenip işlenmediğini öğrenme, bilgi talep etme, düzeltilmesini veya silinmesini isteme haklarına sahipsiniz. Taleplerinizi info@normturk.dev adresine iletebilirsiniz.",
          ],
        },
      ],
    },
    notFound: {
      code: "404",
      title: "Aradığınız sayfa bulunamadı.",
      description:
        "Bağlantı değişmiş veya kaldırılmış olabilir. Ana sayfaya dönerek NormTürk mimarisini incelemeye devam edebilirsiniz.",
      trHomeLabel: "Türkçe Ana Sayfa",
      enHomeLabel: "English Home",
    },
    footer: {
      eyebrow: "NormTürk Teknoloji Mimarisi",
      tagline: "NormTürk: Dijitaldeki nirengi noktanız.",
      location: "Ankara, Türkiye",
      legalLinkLabel: "KVKK Aydınlatma Metni",
      briefLinkLabel: "Kurumsal Tanıtım Föyü (PDF)",
      copyright: "© 2026 NormTürk. Tüm hakları saklıdır.",
      subline: "Yeni Nesil Kurumsal Web Mimarileri",
    },
  },
  en: {
    common: {
      copyEmailLabel: "Copy Email",
      copiedEmailLabel: "Copied",
      copyEmailAriaLabel: "Copy info@normturk.dev to clipboard",
    },
    meta: {
      title: "NormTürk — Next-Generation Digital Standards for Institutions",
      description:
        "Secure, GDPR & KVKK-compliant, high-performance enterprise web architectures built for municipalities, public bodies, educational institutions, and sports clubs.",
      ogLocale: "en_US",
      ogImage: "https://serhat-ture.github.io/st/og-normturk-en.png",
    },
    header: {
      navLabel: "Primary",
      mobileNavLabel: "Mobile",
      mobileDialogLabel: "Mobile Menu",
      languageNavLabel: "Language selection",
      openMenuLabel: "Open menu",
      closeMenuLabel: "Close menu",
      ctaLabel: "Get in Touch",
      navItems: [
        { label: "Services", href: "#hizmetler" },
        { label: "Solutions", href: "#cozumler" },
        { label: "Process", href: "#surec" },
        { label: "Case Studies", href: "#vaka-calismalari" },
        { label: "Team", href: "#hakkimizda" },
      ],
    },
    hero: {
      eyebrow:
        "Enterprise Web Architecture for Public, Education & Sports Institutions",
      headlineStart: "Next-Generation Digital",
      headlineAccent: "Standards for Institutions.",
      subtitle:
        "We design and engineer secure, GDPR & KVKK-compliant, zero-database-risk premium web architectures for municipalities, educational institutions, and organizations.",
      primaryCta: "Request Proposal",
      primaryCtaSubject: "NormT%C3%BCrk%20Enterprise%20Architecture%20Inquiry",
      secondaryCta: "Explore Architecture",
      specs: [
        { label: "Sector Focus", value: "Public & Edu" },
        { label: "Scale Target", value: "Peak Traffic" },
        { label: "Compliance", value: "GDPR & WCAG" },
        { label: "Delivery", value: "3–5 Weeks" },
      ],
      preview: {
        browserUrl: "careers.municipality.gov",
        statusBadge: "Isolated Edge Delivery",
        cwvLabel: "Core Web Vitals Target",
        cwvScore: "100 / 100",
        kvkkLabel: "Data Protection",
        kvkkStatus: "GDPR & KVKK Ready",
        caption: "Concept Showcase — Municipal Employment Center",
      },
    },
    institutionStrip: {
      label: "Target Institutional Architectures",
      items: [
        "Metropolitan Municipalities",
        "District Municipalities",
        "Universities & Academies",
        "Daycare Networks",
        "Sports Clubs & Complexes",
        "Public Affiliates",
      ],
    },
    services: {
      eyebrow: "Solution Architecture",
      title: "Public-scale clarity, engineering precision.",
      subtitle:
        "Modular, enduring web systems stripped of bloated CMS overhead and tailored exclusively to your institution's operational needs.",
      card1: {
        badge: "Municipalities & Public Bodies",
        title: "Enterprise Platforms",
        description:
          "WCAG-compliant flagship portals, municipal affiliate showcases, and official publications engineered to stay rock-solid even during peak public traffic.",
        nodes: [
          { title: "Accessibility", value: "WCAG 2.1 AA" },
          { title: "Edge Caching", value: "Global CDN" },
          { title: "Content Model", value: "Modular Build" },
        ],
      },
      card2: {
        badge: "Career Centers",
        title: "Employment Portals",
        description:
          "Instant-filterable job showcases and streamlined citizen application flows built for regional employment offices and public career hubs.",
        features: [
          "Instant Role & Sector Filtering",
          "Mobile-First Application Guide",
          "Zero Server Latency",
        ],
      },
      card3: {
        badge: "Daycare & Sports Clubs",
        title: "Management Systems (Daycare / Sports)",
        description:
          "Branch directories, term calendars, discipline schedules, and parent information interfaces tailored for municipal daycares, academies, and sports facilities.",
        tags: [
          "Branch & Quota Showcases",
          "Discipline Schedules",
          "Parent Guide Module",
        ],
      },
      card4: {
        badge: "Core Web Vitals Engineering",
        title: "Performance Optimization",
        description:
          "Transforming heavy legacy institutional websites into clean, high-velocity web architectures with zero layout shift (CLS), millisecond LCP, and maximum SEO visibility.",
        metrics: [
          { metric: "Performance", score: "100" },
          { metric: "Accessibility", score: "100" },
          { metric: "Best Practices", score: "100" },
          { metric: "SEO", score: "100" },
        ],
      },
    },
    solutions: {
      eyebrow: "Solutions by Institution",
      title: "Tailored to every public dynamic.",
      subtitle:
        "Interfaces crafted from the perspective of citizens, parents, and athletes—reducing internal support overhead.",
      needsHeading: "Institutional Challenges",
      outcomesHeading: "NormTürk Architecture Outcome",
      tabs: [
        {
          id: "municipalities",
          moduleCode: "MN-01",
          deliveryEstimate: "3–5 Weeks",
          label: "Municipalities & Affiliates",
          eyebrow: "Public Sector & Local Government",
          headline:
            "Accessible public portals that never slow down during peak announcement surges.",
          description:
            "Present public announcements, tender notices, council updates, and affiliate services in one clean, auditable hub.",
          needs: [
            "Server downtime risks during major public announcements",
            "Slow content publishing due to bloated CMS panels",
            "Strict WCAG accessibility and privacy compliance expectations",
          ],
          outcomes: [
            "Distributed CDN delivery with zero database queries",
            "Full keyboard and screen-reader accessibility",
            "Transparent architecture free of intrusive tracking cookies",
          ],
        },
        {
          id: "education",
          moduleCode: "ED-02",
          deliveryEstimate: "3–4 Weeks",
          label: "Education & Daycare",
          eyebrow: "Daycares, Academies & Schools",
          headline:
            "Transparent interfaces where parents find branches, quotas, and term calendars in seconds.",
          description:
            "Branch guides, age-group programs, and clear pre-registration instructions built for multi-branch municipal daycares.",
          needs: [
            "High phone call volume during registration windows",
            "Fragmented branch addresses, quotas, and program schedules",
            "Heavy PDFs and tables that load poorly on mobile devices",
          ],
          outcomes: [
            "Instant filtering by branch location and age group",
            "Mobile-first term calendar and document checklists",
            "Self-service clarity that reduces inbound support calls",
          ],
        },
        {
          id: "sports",
          moduleCode: "SP-03",
          deliveryEstimate: "2–4 Weeks",
          label: "Sports Clubs & Venues",
          eyebrow: "Municipal & National Sports Complexes",
          headline:
            "High-velocity showcases uniting discipline schedules, venue notices, and tryout calendars.",
          description:
            "Deliver training timetables, facility guidelines, and youth academy calendars effortlessly to athletes and families.",
          needs: [
            "Difficulty finding seasonal schedules and court rules",
            "Slow mobile performance on media-heavy facility pages",
            "Bilingual needs for international tournaments and clubs",
          ],
          outcomes: [
            "WebP-optimized venue imagery with zero layout shift",
            "Clean schedule tables by discipline and age category",
            "Ready-to-publish bilingual Turkish & English architecture",
          ],
        },
      ],
    },
    standards: {
      eyebrow: "Technological Trust & Standards",
      title: "Public trust is never left to chance.",
      items: [
        {
          id: "uptime",
          title: "Zero Downtime",
          metricPrefix: "",
          metricNumber: 99.99,
          metricSuffix: "% Target SLA",
          metricDecimals: 2,
          description:
            "Distributed edge nodes free of single points of failure (SPOF), ensuring uninterrupted access even during major public announcements.",
        },
        {
          id: "privacy",
          title: "GDPR & KVKK Ready",
          metricPrefix: "",
          metricNumber: 6698,
          metricSuffix: " & GDPR",
          description:
            "Strict data-minimization boundaries with zero intrusive tracking cookies or third-party data leakage.",
        },
        {
          id: "security",
          title: "100% Isolated Security",
          metricPrefix: "",
          metricNumber: 0,
          metricSuffix: " DB Surface",
          description:
            "Pre-compiled read-only architecture immune to database injection and server-side session vulnerabilities.",
        },
        {
          id: "speed",
          title: "High-Speed Edge Architecture",
          metricPrefix: "< ",
          metricNumber: 50,
          metricSuffix: "ms TTFB",
          description:
            "Global CDN caching, optimized asset delivery, and instant first-paint rendering as standard.",
        },
      ],
    },
    process: {
      eyebrow: "Delivery Process",
      title: "Predictable, documented, and transparent execution.",
      subtitle:
        "Every institutional engagement follows clear milestones, accessibility audits, and measurable quality gates.",
      steps: [
        {
          step: "01",
          title: "Discovery & Alignment",
          duration: "Week 1",
          description:
            "Collaborating with institutional stakeholders to align on audience needs, content scope, compliance (GDPR/WCAG), and traffic targets.",
        },
        {
          step: "02",
          title: "Information Architecture & UI",
          duration: "Week 2",
          description:
            "Designing clear user journeys, asymmetric Bento grids, and an authoritative institutional visual language.",
        },
        {
          step: "03",
          title: "Engineering & Performance",
          duration: "Weeks 3–4",
          description:
            "Building strictly typed Next.js & TypeScript production code optimized for zero database exposure and edge caching.",
        },
        {
          step: "04",
          title: "Accessibility & QA Audit",
          duration: "Week 5",
          description:
            "Verifying keyboard navigation, screen-reader semantics, Core Web Vitals targets, and zero-error console output.",
        },
        {
          step: "05",
          title: "Launch & Ongoing Care",
          duration: "Ongoing",
          description:
            "Zero-downtime Edge CDN deployment, team handover documentation, and continuous content & performance care.",
        },
      ],
    },
    caseStudies: {
      eyebrow: "Case Studies",
      title: "Selected institutional architectures.",
      subtitle:
        "Reference concept interfaces engineered for high accessibility, zero maintenance burden, and institutional credibility.",
      detailLinkLabel: "Explore Case & Demo",
      backToListLabel: "Back to All Case Studies",
      prevCaseLabel: "Previous Case Study",
      nextCaseLabel: "Next Case Study",
      problemHeading: "The Challenge",
      solutionHeading: "Architectural Solution",
      citizenBenefitsHeading: "For Citizens",
      institutionBenefitsHeading: "For the Institution",
      architectureHeading: "Key Architectural Decisions",
      deliverablesHeading: "Deliverables",
      requestCtaLabel: "Discuss a Similar Project",
      printCaseLabel: "Print Case Study",
      galleryHeading: "Anonymized Real Production Screens",
      gallerySubtitle:
        "Captured from real institutional builds—municipality names, club crests, and personal data have been completely anonymized under GDPR/KVKK privacy principles.",
      galleryPrivacyBadge: "Anonymized · 0 Personal Data",
      anchorNav: {
        overview: "Overview",
        gallery: "Production UI",
        demo: "Live Demo",
        benefits: "Citizen & Org",
        architecture: "Architecture",
        deliverables: "Deliverables",
      },
      filterLabels: {
        all: "All",
        municipality: "Municipality",
        education: "Education & Daycare",
        sports: "Sports",
        transparency: "Open Budget",
        culture: "Culture & Museum",
      },
      items: [
        {
          slug: "belediye-istihdam",
          category: "Employment & Career Architecture",
          badge: "Anonymized Production Project",
          title: "Municipal Employment Center",
          clientType: "District Municipality Career Office",
          filterGroup: "municipality",
          summary:
            "A high-accessibility career showcase and administrative analytics hub uniting local job seekers, inclusive employment tracking, and regional employers.",
          impact: "1,095+ Candidates · Live Analytics",
          tags: ["Production UI", "GDPR/KVKK", "Analytics"],
          scrimClass: "from-slate-950/90 via-slate-950/50 to-transparent",
          previewVariant: "employment",
          ariaLabel: "Municipal Employment Center interface architecture preview",
          problem:
            "Conventional municipal career workflows rely on fragmented spreadsheets and sluggish database portals, leaving inclusive employment tracking and sectoral labor demand reporting entirely manual.",
          solution:
            "Delivered a unified platform pairing a zero-latency citizen job showcase with an institutional dashboard tracking placements, disability inclusion, and monthly labor-market trends.",
          citizenBenefits: [
            "Filter roles instantly by district, sector, and keywords without page reloads",
            "Clear mobile application guidance with zero mandatory registration wall",
            "Full keyboard and screen-reader accessible role cards",
          ],
          institutionBenefits: [
            "Track total candidates, active roles, placements, and inclusive hiring KPIs on one screen",
            "Make data-backed workforce decisions using monthly placement trends and top-demand charts",
            "Instant CSV and A4 print exports for council and employment-agency reporting",
          ],
          architectureHighlights: [
            "Millisecond filtering by sector, district, and employment type",
            "Dedicated analytics views for disability employment and sectoral labor demand",
            "WCAG 2.1 AA contrast ratios, theme switcher, and full keyboard navigation",
          ],
          deliverables: [
            "Public Career Showcase",
            "Admin KPI & Inclusion Dashboard",
            "Sectoral Analytics & CSV Module",
          ],
          productionScreens: [
            {
              src: "/st/images/ui-employment-overview.webp",
              width: 1440,
              height: 686,
              badge: "Admin Panel · Overview",
              title: "Institutional Employment KPIs & Inclusive Hiring Tracker",
              caption:
                "Production dashboard surfacing total candidates, active postings, placements, registered employers, and the Disability Employment module (institution and user identities anonymized).",
              alt: "Anonymized municipal employment center overview dashboard screenshot",
            },
            {
              src: "/st/images/ui-employment-analytics.webp",
              width: 1440,
              height: 778,
              badge: "Analytics · Reports",
              title: "Monthly Placement Trend & Sectoral Demand Distribution",
              caption:
                "Interactive reporting view visualizing monthly hiring trends, sectoral demand distribution bars, and the top 5 most requested professions across the municipality.",
              alt: "Anonymized municipal employment center monthly trend and sectoral demand analytics screenshot",
            },
          ],
        },
        {
          slug: "kres-akademi-agi",
          category: "Education & Institutional Management",
          badge: "Anonymized Production Project",
          title: "Municipal Daycare & Academy Network",
          clientType: "Municipal Daycare & Early Care Directorate",
          filterGroup: "education",
          summary:
            "Quota visibility, multi-branch directory, daily nutrition & activity timeline, and WCAG 2.2 AA parent guidance for municipal daycare networks.",
          impact: "Daily Flow & Multi-Branch UI",
          tags: ["Production UI", "Daily Timeline", "GDPR/KVKK"],
          scrimClass: "from-slate-950/90 via-slate-900/50 to-transparent",
          previewVariant: "nursery",
          ariaLabel:
            "Daycare and Academy Network interface architecture preview",
          problem:
            "Parents navigating multi-branch daycare networks often struggle with scattered PDFs for branch capacities, age brackets, daily nutrition schedules, and enrollment paperwork.",
          solution:
            "Unified all branches into a warm, high-readability parent portal featuring a chronological morning/midday/afternoon daily flow, branch directory, and instant age/district filtering.",
          citizenBenefits: [
            "Inspect the child's hourly schedule across morning, mealtime, and afternoon workshops",
            "Compare open seats by district and age bracket in seconds",
            "Privacy-safe browsing with zero behavioral cookies or ad trackers",
          ],
          institutionBenefits: [
            "Noticeable reduction in registration-season phone and desk inquiries",
            "Unified visual standard across dozens of distributed branches",
            "Exportable quota snapshots for rapid directorate coordination",
          ],
          architectureHighlights: [
            "Chronological Daily Flow timeline split into Morning, Midday Nutrition & Afternoon Workshop phases",
            "Branch-level quota, age bracket, map, and document checklist cards",
            "WCAG 2.2 AA accessibility alignment with zero family-tracking scripts",
          ],
          deliverables: [
            "Municipal Daycare Portal & Directory",
            "Daily Schedule & Meal Timeline",
            "WCAG Accessibility & Parent Guide",
          ],
          productionScreens: [
            {
              src: "/st/images/ui-nursery-hero.webp",
              width: 1024,
              height: 493,
              badge: "Parent Portal · Hero & Branches",
              title: "Warm Institutional Showcase, Branch Nav & Parent Onboarding",
              caption:
                "Clean top navigation (Branches, Institutional, Facilities, Educators, Gallery, FAQ) guiding parents immediately to branch guides and onboarding info (municipality name and crest anonymized).",
              alt: "Anonymized municipal daycare and early learning portal hero screen",
            },
            {
              src: "/st/images/ui-nursery-schedule.webp",
              width: 1024,
              height: 487,
              badge: "Daily Curriculum · Timeline UI",
              title: "3-Phase Daily Activity & Nutrition Timeline Interface",
              caption:
                "Chronological timeline highlighting Morning Phase (08:30–12:00), Midday Nutrition & Rest (12:00–14:30), and Afternoon Workshop & Play (14:30–17:30) with clear parent cards.",
              alt: "Anonymized municipal daycare daily schedule timeline screen",
            },
          ],
        },
        {
          slug: "spor-kompleksi-portali",
          category: "Sports Clubs & Facilities",
          badge: "Anonymized Production Project",
          title: "National Sports Complex Portal",
          clientType: "Municipal Sports Club",
          filterGroup: "sports",
          summary:
            "An ultra-fast institutional sports platform uniting a dark-mode Match Center, live countdowns, league standings, discipline schedules, and youth tryout calendars.",
          impact: "Live Match Center & Standings",
          tags: ["Production UI", "Match Center", "Bilingual"],
          scrimClass: "from-blue-950/90 via-slate-950/50 to-transparent",
          previewVariant: "sports",
          ariaLabel:
            "National Sports Complex Portal interface architecture preview",
          problem:
            "Multi-discipline municipal sports clubs frequently suffer from sluggish media-heavy pages, scattered fixtures, and rigid standings tables that break on mobile devices.",
          solution:
            "Built a cohesive sports portal combining a dark-mode Match Center with live match countdowns, highlighted standings, WebP imagery, and filterable discipline timetables.",
          citizenBenefits: [
            "Check upcoming match countdowns, fixtures, and standings in seconds on mobile",
            "Instant lookup of training hours by discipline, day, and age group",
            "Ultra-fast WebP pages even on congested match-day mobile networks",
          ],
          institutionBenefits: [
            "Publish fixtures, scores, and seasonal schedules from one streamlined workflow",
            "Zero downtime and predictable low hosting footprint during match-day surges",
            "Print-ready session lists for physical venue notice boards",
          ],
          architectureHighlights: [
            "Dark-mode Match Center with real-time countdown and club-highlighted standings",
            "Fast schedule lookup by sport, age group, and court",
            "Built-in Turkish & English tournament announcement support",
          ],
          deliverables: [
            "Match Center & Standings Module",
            "Facility & Discipline Portal",
            "TR / EN Bilingual Edition",
          ],
          productionScreens: [
            {
              src: "/st/images/ui-sports-matchcenter.webp",
              width: 1440,
              height: 777,
              badge: "Live Module · Match Center",
              title: "Next-Fixture Countdown & League Standings Interface",
              caption:
                "Overview / Fixtures / Standings tab bar, live match countdown timer, recent result strip, and highlighted league table (all real club names and crests anonymized).",
              alt: "Anonymized municipal sports club dark-mode match center, countdown timer, and standings table screenshot",
            },
          ],
        },
        {
          slug: "dijital-kent-muzesi",
          category: "Cultural Heritage & Digital Museum",
          badge: "Anonymized Production Project",
          title: "Digital City Museum & Cultural Archive Portal",
          clientType: "Directorate of Culture & Social Affairs",
          filterGroup: "culture",
          summary:
            "A curatorial digital city museum featuring 360° virtual tours, a chronological timeline, subtitled audio guides, and a built-in accessibility toolbar.",
          impact: "360° Tour · Audio Guide · TR/EN",
          tags: ["Production UI", "360° Museum", "Audio Guide & WCAG"],
          scrimClass: "from-stone-950/90 via-stone-900/55 to-transparent",
          previewVariant: "museum",
          ariaLabel:
            "Digital City Museum and Cultural Archive Portal preview",
          problem:
            "Local museums and historical archives often remain locked behind physical opening hours, limiting access for students, researchers, international visitors, and citizens with disabilities.",
          solution:
            "Crafted an editorial digital museum spanning 6 permanent galleries, a 360° historic house tour, scene-by-scene chronological narratives, a persistent audio guide with captions, and TR/EN accessibility controls.",
          citizenBenefits: [
            "Explore 360° museum rooms and chronological heritage stories from any device",
            "Inclusive playback with speed-adjustable (1x) audio guide and built-in captions",
            "One-click accessibility panel and instant TR/EN language toggle in the header",
          ],
          institutionBenefits: [
            "Preserves civic history, oral narratives, and archival photography in a permanent digital inventory",
            "24/7 cultural tourism and school-education showcase with museum-grade editorial design",
            "Zero database exposure and minimal hosting overhead for long-term archival longevity",
          ],
          architectureHighlights: [
            "6-gallery editorial navigation and scene-indexed (`01 / 05`) chronological storytelling",
            "Persistent bottom audio-guide player with caption toggle and accessibility controls",
            "WebP-optimized archival photography delivering fast loads without visual loss",
          ],
          deliverables: [
            "Curatorial Museum Lobby & 6 Galleries",
            "Chronological Timeline & Audio Guide Player",
            "TR / EN & Accessibility Package",
          ],
          productionScreens: [
            {
              src: "/st/images/ui-museum-hero.webp",
              width: 1440,
              height: 777,
              badge: "Museum Lobby · Hero & Audio Guide",
              title: "Curatorial Entry Lobby, 360° Tour CTA & Persistent Audio Bar",
              caption:
                "6 permanent gallery tabs, TR/EN toggle, dedicated Accessibility button, 360° tour entry, and bottom audio-guide player with captions (district and institution names anonymized).",
              alt: "Anonymized digital city museum entry lobby, accessibility toolbar, and audio guide bar screenshot",
            },
          ],
        },
        {
          slug: "acik-butce-seffaflik",
          category: "Open Government & Transparency",
          badge: "Interactive Concept Blueprint",
          title: "Municipal Open Budget & Strategic Plan Hub",
          clientType: "Finance & Strategic Planning Directorate",
          filterGroup: "transparency",
          summary:
            "A civic transparency dashboard presenting municipal budget allocations, execution rates, and strategic milestones with instant clarity.",
          impact: "CSV & A4 Ready",
          tags: ["Open Data", "Transparency", "WCAG AA"],
          scrimClass: "from-slate-950/90 via-blue-950/55 to-transparent",
          previewVariant: "budget",
          ariaLabel:
            "Municipal Open Budget and Strategic Plan Hub interface preview",
          problem:
            "Municipal budgets and strategic progress reports often live inside hundred-page scanned PDFs, preventing citizens and council members from quickly comparing execution across departments.",
          solution:
            "Designed a lightweight transparency hub with instant filtering by directorate and fiscal year, visual execution bars, and one-click CSV/A4 open-data export.",
          citizenBenefits: [
            "Clear visual execution bars replacing dense financial PDFs",
            "Instant search and comparison across municipal departments and years",
            "Downloadable open-data CSV tables for civic accountability",
          ],
          institutionBenefits: [
            "Print-ready A4 summaries prepared directly for council sessions",
            "Proactive financial transparency reducing repetitive FOI requests",
            "Zero hidden platform fees with contract-flexible institutional ownership",
          ],
          architectureHighlights: [
            "Zero-latency filtering by directorate, fiscal year, and keyword",
            "UTF-8 BOM Excel-compatible one-click CSV open-data export",
            "High-contrast execution bars with screen-reader metric labels",
          ],
          deliverables: [
            "Open Budget & KPI Hub",
            "CSV / A4 Reporting Module",
            "Open-Data Publishing Template",
          ],
        },
      ],
    },
    about: {
      eyebrow: "Corporate Team",
      title: "An Ankara-based engineering and design team.",
      lead: "NormTürk is a specialized software engineering and interface design team building high-security digital architectures for municipalities, public institutions, education networks, and sports clubs.",
      body: "Instead of the maintenance overhead and security exposure of bloated content management systems, we craft lean, auditable, and enduring web platforms—combining engineering rigor, accessibility standards, and restrained institutional aesthetics.",
      locationBadge: "Ankara, Turkey · Enterprise B2B Technology Team",
      teamPillars: [
        {
          id: "architecture",
          role: "Systems & Frontend Engineering",
          focus: "Next.js · TypeScript · Edge",
          description:
            "Pre-compiled web architectures with zero database attack surface that stay resilient under heavy public traffic.",
        },
        {
          id: "ux",
          role: "Public UX & Accessibility",
          focus: "WCAG 2.1 AA · Bento Systems",
          description:
            "High-contrast, legible interfaces ensuring citizens of all ages and abilities access information effortlessly.",
        },
        {
          id: "security",
          role: "Security & Privacy Compliance",
          focus: "GDPR · KVKK · Zero Trackers",
          description:
            "Auditable delivery pipelines stripped of third-party tracking scripts and built on strict data minimization.",
        },
      ],
    },
    techStack: {
      eyebrow: "Technology Stack",
      title: "A proven modern engineering foundation.",
      subtitle:
        "Industry-standard, maintainable technologies chosen for long-term institutional reliability.",
      items: [
        {
          name: "Next.js App Router",
          category: "Core Framework",
          detail: "Pre-rendered high-speed pages and clean static routing.",
        },
        {
          name: "TypeScript (Strict)",
          category: "Type Safety",
          detail: "Compile-time error prevention and predictable data models.",
        },
        {
          name: "Tailwind CSS",
          category: "Design System",
          detail: "Consistent spacing, typography, and minimal CSS output.",
        },
        {
          name: "Framer Motion",
          category: "Motion System",
          detail: "GPU-friendly transform/opacity motion with reduced-motion support.",
        },
        {
          name: "Edge CDN Delivery",
          category: "Infrastructure",
          detail: "Global edge caching with zero single point of failure.",
        },
        {
          name: "WCAG 2.1 & Core Web Vitals",
          category: "Quality Standard",
          detail: "Screen-reader readiness, zero layout shift, and instant paint.",
        },
      ],
    },
    faq: {
      eyebrow: "Frequently Asked Questions",
      title: "Key questions during evaluation.",
      subtitle:
        "Clear answers to the technical and administrative questions institutions ask most.",
      items: [
        {
          question: "How is GDPR & KVKK privacy compliance ensured?",
          answer:
            "Our institutional showcases operate without database sessions, intrusive analytics cookies, or third-party trackers. Inquiries are sent directly via your official institutional email address, keeping personal data out of third-party form servers.",
        },
        {
          question: "How are announcements, job postings, and schedules updated?",
          answer:
            "We offer two models: your technical staff can update version-controlled content directly, or our team publishes your announcements and calendar updates within the same business day under a support plan.",
        },
        {
          question: "What is the typical delivery timeline?",
          answer:
            "Depending on scope, a single-institution showcase or employment portal is delivered from discovery to production launch within 3 to 5 weeks.",
        },
        {
          question: "Do you provide post-launch maintenance and accessibility care?",
          answer:
            "Yes. After launch, we provide ongoing Core Web Vitals monitoring, content updates, and modular feature additions under structured institutional support.",
        },
        {
          question:
            "Do domain (.gov / .edu / .com) and source code ownership remain with our institution?",
          answer:
            "Domain DNS control, institutional content, and official assets always stay under your organization’s control. Source code ownership and licensing terms are structured flexibly based on the signed agreement—offering either full repository handover for internal IT teams or a managed licensing model with ongoing maintenance.",
        },
        {
          question:
            "How do institutional contracting, invoicing, and handover work?",
          answer:
            "All engagements are governed by formal corporate agreements with clear milestones, confidentiality terms, and official invoicing—concluding with full technical handover documentation for your IT team.",
        },
      ],
    },
    closingCta: {
      eyebrow: "Start a Conversation",
      title: "Let’s define your institution’s digital standard together.",
      subtitle:
        "Reach out directly to our team for project scoping, technical evaluation, or proposal requests.",
      primaryCta: "info@normturk.dev",
      secondaryCta: "Privacy & KVKK Notice",
      briefCta: "Print Executive Brief / PDF",
    },
    legal: {
      pageTitle: "Privacy & KVKK Notice",
      pageDescription:
        "Privacy and personal data protection notice for NormTürk under Law No. 6698 (KVKK) and GDPR principles.",
      eyebrow: "Data Protection & Privacy",
      title: "Privacy & KVKK Notice",
      updatedAt: "Last updated: November 2026",
      intro:
        "At NormTürk, we respect visitor privacy and adhere strictly to data minimization principles under Law No. 6698 (KVKK) and GDPR.",
      backHomeLabel: "Return to Home",
      sections: [
        {
          heading: "1. Data Controller",
          body: [
            "For communications initiated through this website, the data controller is the NormTürk team based in Ankara, Turkey. You may contact us at info@normturk.dev.",
          ],
        },
        {
          heading: "2. Cookies & Tracking Policy",
          body: [
            "This website uses zero advertising, behavioral profiling, or third-party tracking cookies. No background personal data or form submissions are collected.",
          ],
        },
        {
          heading: "3. Data Shared via Email",
          body: [
            "Your name, institution details, and inquiry sent via your own email client to info@normturk.dev are processed solely to evaluate and respond to your institutional request.",
          ],
        },
        {
          heading: "4. Your Rights",
          body: [
            "You have the right to request access, correction, or deletion of any personal data you have shared with us by writing to info@normturk.dev.",
          ],
        },
      ],
    },
    notFound: {
      code: "404",
      title: "The requested page could not be found.",
      description:
        "This link may have moved or been removed. Return to the homepage to continue exploring NormTürk.",
      trHomeLabel: "Türkçe Ana Sayfa",
      enHomeLabel: "English Home",
    },
    footer: {
      eyebrow: "NormTürk Technology Architecture",
      tagline: "NormTürk: Your digital benchmark.",
      location: "Ankara, Turkey",
      legalLinkLabel: "Privacy & KVKK",
      briefLinkLabel: "Executive Brief (PDF)",
      copyright: "© 2026 NormTürk. All rights reserved.",
      subline: "Next-Generation Enterprise Web Architectures",
    },
  },
};
