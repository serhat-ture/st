import type { Locale } from "@/lib/i18n";

export interface EmploymentRoleItem {
  id: string;
  title: string;
  department: string;
  district: string;
  sector: string;
  workType: string;
}

export interface NurseryBranchItem {
  id: string;
  name: string;
  district: string;
  ageGroup: string;
  status: "open" | "limited" | "waitlist";
  statusLabel: string;
  capacityLabel: string;
  fillPercent: number;
}

export interface SportsSessionItem {
  id: string;
  discipline: string;
  day: string;
  time: string;
  venue: string;
  ageRange: string;
  availability: string;
}

export interface CaseDemoDictionary {
  liveBadge: string;
  latencyTag: string;
  resetLabel: string;
  resultsSuffix: string;
  emptyState: string;
  allLabel: string;
  employment: {
    heading: string;
    subtitle: string;
    districtFilterLabel: string;
    sectorFilterLabel: string;
    items: EmploymentRoleItem[];
  };
  nursery: {
    heading: string;
    subtitle: string;
    districtFilterLabel: string;
    ageFilterLabel: string;
    items: NurseryBranchItem[];
  };
  sports: {
    heading: string;
    subtitle: string;
    disciplineFilterLabel: string;
    dayFilterLabel: string;
    items: SportsSessionItem[];
  };
  diagram: {
    eyebrow: string;
    title: string;
    nodes: {
      id: "client" | "edge" | "compiled" | "security";
      title: string;
      subtitle: string;
      metric: string;
    }[];
  };
}

export const CASE_DEMOS: Record<Locale, CaseDemoDictionary> = {
  tr: {
    liveBadge: "Canlı İnteraktif Demo",
    latencyTag: "< 1ms İstemci Filtreleme · 0 DB Sorgusu",
    resetLabel: "Filtreleri Sıfırla",
    resultsSuffix: "kayıt listeleniyor",
    emptyState:
      "Seçili kriterlere uygun örnek kayıt bulunamadı. Filtreleri sıfırlayarak tüm kayıtları görebilirsiniz.",
    allLabel: "Tümü",
    employment: {
      heading: "Belediye İstihdam Vitrini — Canlı Filtreleme",
      subtitle:
        "Vatandaşların ilçe ve sektöre göre sayfa yenilenmeden anında ilan süzme deneyimini test edin.",
      districtFilterLabel: "İlçe",
      sectorFilterLabel: "Sektör",
      items: [
        {
          id: "emp-1",
          title: "Kıdemli Ağ & Sistem Uzmanı",
          department: "Bilgi İşlem İştiraki",
          district: "Çankaya",
          sector: "Bilişim",
          workType: "Tam Zamanlı",
        },
        {
          id: "emp-2",
          title: "CNC Otomasyon Operatörü",
          department: "Bölge Sanayi İş Birliği",
          district: "Yenimahalle",
          sector: "Mühendislik",
          workType: "Tam Zamanlı",
        },
        {
          id: "emp-3",
          title: "Okul Öncesi Eğitim Uzmanı",
          department: "Sosyal Hizmetler Ağı",
          district: "Çankaya",
          sector: "Eğitim",
          workType: "Tam Zamanlı",
        },
        {
          id: "emp-4",
          title: "Ön Yüz (Frontend) Geliştirici",
          department: "Akıllı Kent Ofisi",
          district: "Yenimahalle",
          sector: "Bilişim",
          workType: "Hibrit",
        },
        {
          id: "emp-5",
          title: "Saha Bakım & Enerji Teknikeri",
          department: "Altyapı Koordinasyon",
          district: "Etimesgut",
          sector: "Mühendislik",
          workType: "Tam Zamanlı",
        },
        {
          id: "emp-6",
          title: "Çocuk Gelişimi & Etüt Koordinatörü",
          department: "Eğitim Akademileri",
          district: "Etimesgut",
          sector: "Eğitim",
          workType: "Tam Zamanlı",
        },
      ],
    },
    nursery: {
      heading: "Kreş & Akademi Şube Rehberi — Canlı Kontenjan",
      subtitle:
        "Velilerin mahalle ve yaş grubuna göre açık kontenjanları saniyeler içinde kontrol edebildiği arayüzü deneyin.",
      districtFilterLabel: "Bölge",
      ageFilterLabel: "Yaş Grubu",
      items: [
        {
          id: "nur-1",
          name: "Atatürk Orman Yerleşkesi Kreşi",
          district: "Yenimahalle",
          ageGroup: "3–4 Yaş",
          status: "open",
          statusLabel: "Açık Kontenjan",
          capacityLabel: "14 / 20",
          fillPercent: 70,
        },
        {
          id: "nur-2",
          name: "Ayrancı Çocuk Akademisi",
          district: "Çankaya",
          ageGroup: "4–5 Yaş",
          status: "limited",
          statusLabel: "Son 2 Kontenjan",
          capacityLabel: "18 / 20",
          fillPercent: 90,
        },
        {
          id: "nur-3",
          name: "Eryaman Gündüz Bakımevi",
          district: "Etimesgut",
          ageGroup: "5–6 Yaş",
          status: "open",
          statusLabel: "Açık Kontenjan",
          capacityLabel: "12 / 20",
          fillPercent: 60,
        },
        {
          id: "nur-4",
          name: "Bahçelievler Etüt & Kreş Merkezi",
          district: "Çankaya",
          ageGroup: "3–4 Yaş",
          status: "waitlist",
          statusLabel: "Yedek Liste",
          capacityLabel: "20 / 20",
          fillPercent: 100,
        },
        {
          id: "nur-5",
          name: "Batıkent Bilim & Kreş Şubesi",
          district: "Yenimahalle",
          ageGroup: "4–5 Yaş",
          status: "open",
          statusLabel: "Açık Kontenjan",
          capacityLabel: "15 / 20",
          fillPercent: 75,
        },
        {
          id: "nur-6",
          name: "Bağlıca Çocuk Gelişim Evi",
          district: "Etimesgut",
          ageGroup: "5–6 Yaş",
          status: "limited",
          statusLabel: "Son 3 Kontenjan",
          capacityLabel: "17 / 20",
          fillPercent: 85,
        },
      ],
    },
    sports: {
      heading: "Tesis & Branş Programı — Canlı Takvim",
      subtitle:
        "Sporcuların ve ailelerin branş ile gün seçerek anında uygun seansları görüntülediği deneyimi test edin.",
      disciplineFilterLabel: "Branş",
      dayFilterLabel: "Gün",
      items: [
        {
          id: "spo-1",
          discipline: "Yüzme",
          day: "Pazartesi",
          time: "17:00 – 18:30",
          venue: "Olimpik Havuz · Kulvar 1–4",
          ageRange: "8–12 Yaş",
          availability: "Kayıt Açık",
        },
        {
          id: "spo-2",
          discipline: "Basketbol",
          day: "Pazartesi",
          time: "18:30 – 20:00",
          venue: "Ana Arena · Parke A",
          ageRange: "12–16 Yaş",
          availability: "Kayıt Açık",
        },
        {
          id: "spo-3",
          discipline: "Atletizm",
          day: "Çarşamba",
          time: "16:30 – 18:00",
          venue: "Kapalı Tartan Pist",
          ageRange: "10–15 Yaş",
          availability: "Son 4 Kontenjan",
        },
        {
          id: "spo-4",
          discipline: "Tenis",
          day: "Çarşamba",
          time: "18:00 – 19:30",
          venue: "Kapalı Kort 2",
          ageRange: "Yetişkin & Genç",
          availability: "Kayıt Açık",
        },
        {
          id: "spo-5",
          discipline: "Yüzme",
          day: "Cumartesi",
          time: "10:00 – 11:30",
          venue: "Olimpik Havuz · Kulvar 5–8",
          ageRange: "6–10 Yaş",
          availability: "Kayıt Açık",
        },
        {
          id: "spo-6",
          discipline: "Basketbol",
          day: "Cumartesi",
          time: "13:00 – 14:30",
          venue: "Ana Arena · Parke B",
          ageRange: "Altyapı Seçme",
          availability: "Seçme Açık",
        },
        {
          id: "spo-7",
          discipline: "Atletizm",
          day: "Cumartesi",
          time: "11:00 – 12:30",
          venue: "Kapalı Tartan Pist",
          ageRange: "12–18 Yaş",
          availability: "Kayıt Açık",
        },
        {
          id: "spo-8",
          discipline: "Tenis",
          day: "Pazartesi",
          time: "19:00 – 20:30",
          venue: "Kapalı Kort 1",
          ageRange: "14–18 Yaş",
          availability: "Son 2 Kontenjan",
        },
      ],
    },
    diagram: {
      eyebrow: "Teknik Dağıtım Akışı",
      title: "Sıfır darboğazlı, veritabanısız yayın mimarisi.",
      nodes: [
        {
          id: "client",
          title: "Vatandaş & Kurum",
          subtitle: "Mobil, masaüstü ve ekran okuyucular",
          metric: "WCAG 2.1 AA",
        },
        {
          id: "edge",
          title: "Global Edge CDN",
          subtitle: "En yakın kenar düğümünden anında yanıt",
          metric: "< 50ms TTFB",
        },
        {
          id: "compiled",
          title: "Önceden Derlenmiş Arayüz",
          subtitle: "Çalışma zamanında sıfır sunucu yükü",
          metric: "100 / 100 CWV",
        },
        {
          id: "security",
          title: "İzole Güvenlik Sınırı",
          subtitle: "Veritabanı ve izleyici çerez barındırmaz",
          metric: "0 DB · KVKK",
        },
      ],
    },
  },
  en: {
    liveBadge: "Live Interactive Demo",
    latencyTag: "< 1ms Client Filtering · 0 DB Queries",
    resetLabel: "Reset Filters",
    resultsSuffix: "entries shown",
    emptyState:
      "No sample records match the selected criteria. Reset filters to view all items.",
    allLabel: "All",
    employment: {
      heading: "Municipal Career Showcase — Live Filtering",
      subtitle:
        "Experience zero-latency role filtering by district and sector without server round-trips.",
      districtFilterLabel: "District",
      sectorFilterLabel: "Sector",
      items: [
        {
          id: "emp-1",
          title: "Senior Network & Systems Specialist",
          department: "Civic IT Affiliate",
          district: "Central",
          sector: "Technology",
          workType: "Full-Time",
        },
        {
          id: "emp-2",
          title: "CNC Automation Operator",
          department: "Regional Industry Partnership",
          district: "North Zone",
          sector: "Engineering",
          workType: "Full-Time",
        },
        {
          id: "emp-3",
          title: "Early Childhood Educator",
          department: "Social Services Network",
          district: "Central",
          sector: "Education",
          workType: "Full-Time",
        },
        {
          id: "emp-4",
          title: "Frontend Interface Engineer",
          department: "Smart City Office",
          district: "North Zone",
          sector: "Technology",
          workType: "Hybrid",
        },
        {
          id: "emp-5",
          title: "Field Infrastructure & Energy Technician",
          department: "Infrastructure Directorate",
          district: "West District",
          sector: "Engineering",
          workType: "Full-Time",
        },
        {
          id: "emp-6",
          title: "Youth Academy Coordinator",
          department: "Municipal Academies",
          district: "West District",
          sector: "Education",
          workType: "Full-Time",
        },
      ],
    },
    nursery: {
      heading: "Daycare & Academy Directory — Live Quota View",
      subtitle:
        "Try filtering municipal branches by district and age group to inspect instant availability.",
      districtFilterLabel: "District",
      ageFilterLabel: "Age Group",
      items: [
        {
          id: "nur-1",
          name: "Park Campus Daycare Center",
          district: "North Zone",
          ageGroup: "Ages 3–4",
          status: "open",
          statusLabel: "Open Seats",
          capacityLabel: "14 / 20",
          fillPercent: 70,
        },
        {
          id: "nur-2",
          name: "Central Children’s Academy",
          district: "Central",
          ageGroup: "Ages 4–5",
          status: "limited",
          statusLabel: "2 Seats Left",
          capacityLabel: "18 / 20",
          fillPercent: 90,
        },
        {
          id: "nur-3",
          name: "Westside Early Learning Hub",
          district: "West District",
          ageGroup: "Ages 5–6",
          status: "open",
          statusLabel: "Open Seats",
          capacityLabel: "12 / 20",
          fillPercent: 60,
        },
        {
          id: "nur-4",
          name: "Garden District Study & Daycare",
          district: "Central",
          ageGroup: "Ages 3–4",
          status: "waitlist",
          statusLabel: "Waitlist Only",
          capacityLabel: "20 / 20",
          fillPercent: 100,
        },
        {
          id: "nur-5",
          name: "Science & Discovery Branch",
          district: "North Zone",
          ageGroup: "Ages 4–5",
          status: "open",
          statusLabel: "Open Seats",
          capacityLabel: "15 / 20",
          fillPercent: 75,
        },
        {
          id: "nur-6",
          name: "Meadow Early Development House",
          district: "West District",
          ageGroup: "Ages 5–6",
          status: "limited",
          statusLabel: "3 Seats Left",
          capacityLabel: "17 / 20",
          fillPercent: 85,
        },
      ],
    },
    sports: {
      heading: "Venue & Discipline Schedule — Live Timetable",
      subtitle:
        "Filter complex sessions by sport discipline and day for instant mobile-first clarity.",
      disciplineFilterLabel: "Discipline",
      dayFilterLabel: "Day",
      items: [
        {
          id: "spo-1",
          discipline: "Swimming",
          day: "Monday",
          time: "17:00 – 18:30",
          venue: "Olympic Pool · Lanes 1–4",
          ageRange: "Ages 8–12",
          availability: "Open",
        },
        {
          id: "spo-2",
          discipline: "Basketball",
          day: "Monday",
          time: "18:30 – 20:00",
          venue: "Main Arena · Court A",
          ageRange: "Ages 12–16",
          availability: "Open",
        },
        {
          id: "spo-3",
          discipline: "Athletics",
          day: "Wednesday",
          time: "16:30 – 18:00",
          venue: "Indoor Tartan Track",
          ageRange: "Ages 10–15",
          availability: "4 Spots Left",
        },
        {
          id: "spo-4",
          discipline: "Tennis",
          day: "Wednesday",
          time: "18:00 – 19:30",
          venue: "Indoor Court 2",
          ageRange: "Youth & Adults",
          availability: "Open",
        },
        {
          id: "spo-5",
          discipline: "Swimming",
          day: "Saturday",
          time: "10:00 – 11:30",
          venue: "Olympic Pool · Lanes 5–8",
          ageRange: "Ages 6–10",
          availability: "Open",
        },
        {
          id: "spo-6",
          discipline: "Basketball",
          day: "Saturday",
          time: "13:00 – 14:30",
          venue: "Main Arena · Court B",
          ageRange: "Youth Tryouts",
          availability: "Tryouts Open",
        },
        {
          id: "spo-7",
          discipline: "Athletics",
          day: "Saturday",
          time: "11:00 – 12:30",
          venue: "Indoor Tartan Track",
          ageRange: "Ages 12–18",
          availability: "Open",
        },
        {
          id: "spo-8",
          discipline: "Tennis",
          day: "Monday",
          time: "19:00 – 20:30",
          venue: "Indoor Court 1",
          ageRange: "Ages 14–18",
          availability: "2 Spots Left",
        },
      ],
    },
    diagram: {
      eyebrow: "Delivery Architecture Flow",
      title: "Zero-bottleneck, database-free publishing pipeline.",
      nodes: [
        {
          id: "client",
          title: "Citizens & Staff",
          subtitle: "Mobile, desktop, and assistive tech",
          metric: "WCAG 2.1 AA",
        },
        {
          id: "edge",
          title: "Global Edge CDN",
          subtitle: "Instant response from nearest edge node",
          metric: "< 50ms TTFB",
        },
        {
          id: "compiled",
          title: "Pre-Compiled UI",
          subtitle: "Zero runtime server bottlenecks",
          metric: "100 / 100 CWV",
        },
        {
          id: "security",
          title: "Isolated Security",
          subtitle: "Zero database exposure or tracking cookies",
          metric: "0 DB · GDPR",
        },
      ],
    },
  },
};

