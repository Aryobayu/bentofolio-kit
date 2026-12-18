export type ProjectStatus = "Selesai" | "Aktif" | "Studi Kasus";

export type ProjectCategory = "Produk SaaS" | "Aplikasi Mobile" | "Creative Tech";

export type ProjectCategoryFilter = "Semua" | ProjectCategory;

export type Timeframe = "Tahun Ini" | "Kuartal Ini" | "30 Hari";

export interface PreviewHighlight {
  label: string;
  value: string;
}

export interface CaseStudyItem {
  id: string;
  title: string;
  role: string;
  year: string;
  category: ProjectCategory;
  status: ProjectStatus;
  accentColor: "indigo" | "lime" | "lavender" | "sky";
  impactMetric: string;
  impactLabel: string;
  delta: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  tools: string[];
  clientRegion: string;
  previewHighlights: PreviewHighlight[];
}

export interface ImpactDataPoint {
  month: string;
  impactScore: number;
  shippedCount: number;
  engagementLift: number;
}

export interface SkillBreakdownItem {
  name: string;
  percentage: number;
  delta: string;
  positive: boolean;
  strokeColor: string;
  badgeBg: string;
}

export interface RegionDistributionItem {
  country: string;
  flag: string;
  projects: number;
  share: number;
  barColor: string;
}

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: "dealdeck-analytics",
    title: "DealDeck Revenue Intelligence",
    role: "Lead Product Designer & Design Engineer",
    year: "2026",
    category: "Produk SaaS",
    status: "Selesai",
    accentColor: "indigo",
    impactMetric: "+42,8%",
    impactLabel: "Konversi & retensi tim sales",
    delta: "+12,4%",
    summary:
      "Merancang ulang workspace analitik pendapatan B2B dengan arsitektur bento modular, visualisasi real-time, dan alur keputusan cepat.",
    challenge:
      "Pengguna menghabiskan terlalu banyak waktu berpindah antar tabel mentah untuk memahami tren pipeline bulanan.",
    solution:
      "Menghadirkan kartu metrik prioritas, grafik interaktif dengan tooltip kontekstual, serta sistem token desain yang konsisten.",
    deliverables: ["Design System", "Interactive Prototype", "React + Motion UI"],
    tools: ["Figma", "React", "TypeScript", "Framer Motion"],
    clientRegion: "Indonesia & Singapura",
    previewHighlights: [
      { label: "Task Completion", value: "96,4%" },
      { label: "Design Tokens", value: "140+" },
      { label: "Latency UI", value: "< 16ms" },
    ],
  },
  {
    id: "orely-curiosity-lab",
    title: "Orely AI Learning Companion",
    role: "UI/UX Designer & Creative Technologist",
    year: "2026",
    category: "Aplikasi Mobile",
    status: "Aktif",
    accentColor: "lime",
    impactMetric: "1,2 Jt+",
    impactLabel: "Sesi eksplorasi belajar interaktif",
    delta: "+18,6%",
    summary:
      "Pengalaman belajar mobile bernuansa ceria dengan garis tegas, aksen lime-lavender, dan mikro-animasi yang membuat konsep abstrak mudah dipahami.",
    challenge:
      "Aplikasi edukasi sering terasa kaku dan membosankan saat menjelaskan topik sains atau riset mendalam.",
    solution:
      "Menggabungkan ilustrasi berkarakter, status progres langkah demi langkah, dan transisi spring yang responsif.",
    deliverables: ["Mobile UX Flow", "Micro-Interactions", "Motion Spec"],
    tools: ["Figma", "Framer Motion", "Rive / SVG"],
    clientRegion: "Amerika Serikat",
    previewHighlights: [
      { label: "Daily Streak", value: "4,8 Hari" },
      { label: "Rating Store", value: "4,9 \u2605" },
      { label: "Onboarding Lift", value: "+31%" },
    ],
  },
  {
    id: "dei-learning-canvas",
    title: "Dei Spatial Learning Canvas",
    role: "Creative Technologist & UI Architect",
    year: "2025",
    category: "Creative Tech",
    status: "Studi Kasus",
    accentColor: "lavender",
    impactMetric: "3,4x",
    impactLabel: "Kecepatan penyusunan modul belajar",
    delta: "+9,2%",
    summary:
      "Kanvas pembelajaran interaktif dengan kartu mengambang berlapis, relasi node visual, dan floating dock untuk berpindah mode secara instan.",
    challenge:
      "Kurikulum multidisiplin sulit dipetakan secara visual tanpa membuat layar terasa penuh dan membingungkan.",
    solution:
      "Membangun kartu pastel berlapis dengan kedalaman halus, pill status jelas, serta dock bawah yang adaptif.",
    deliverables: ["Spatial Canvas UX", "Floating Dock System", "Prototype"],
    tools: ["Figma", "Tailwind CSS", "Framer Motion"],
    clientRegion: "Jerman & Belanda",
    previewHighlights: [
      { label: "Canvas FPS", value: "60 FPS" },
      { label: "Modul Aktif", value: "26 Topik" },
      { label: "Kepuasan Mentor", value: "98%" },
    ],
  },
  {
    id: "kinetix-design-os",
    title: "Kinetix Motion & UI Kit",
    role: "Design Systems Lead",
    year: "2025",
    category: "Produk SaaS",
    status: "Selesai",
    accentColor: "sky",
    impactMetric: "68%",
    impactLabel: "Penghematan waktu handoff & dev",
    delta: "+7,5%",
    summary:
      "Pustaka komponen antarmuka dan pola gerak terstandar yang menghubungkan keputusan desain visual langsung ke kode produksi.",
    challenge:
      "Perbedaan interpretasi animasi dan spasi antara tim desain dan engineering sering memperlambat rilis fitur.",
    solution:
      "Mendokumentasikan kurva spring, ikon bergerak, dan varian komponen siap pakai dalam satu sumber kebenaran.",
    deliverables: ["Component Library", "Motion Guidelines", "Audit UI"],
    tools: ["Figma", "React", "TypeScript"],
    clientRegion: "Australia",
    previewHighlights: [
      { label: "Komponen Siap", value: "85+" },
      { label: "Adopsi Tim", value: "100%" },
      { label: "Aksesibilitas", value: "AA+" },
    ],
  },
];

export const IMPACT_SERIES_BY_TIMEFRAME: Record<Timeframe, ImpactDataPoint[]> = {
  "Tahun Ini": [
    { month: "Jan", impactScore: 42, shippedCount: 3, engagementLift: 19 },
    { month: "Feb", impactScore: 58, shippedCount: 4, engagementLift: 24 },
    { month: "Mar", impactScore: 49, shippedCount: 3, engagementLift: 21 },
    { month: "Apr", impactScore: 76, shippedCount: 6, engagementLift: 36 },
    { month: "Mei", impactScore: 67, shippedCount: 5, engagementLift: 29 },
    { month: "Jun", impactScore: 84, shippedCount: 7, engagementLift: 41 },
    { month: "Jul", impactScore: 92, shippedCount: 8, engagementLift: 46 },
  ],
  "Kuartal Ini": [
    { month: "Mgu 1", impactScore: 64, shippedCount: 2, engagementLift: 25 },
    { month: "Mgu 2", impactScore: 78, shippedCount: 3, engagementLift: 33 },
    { month: "Mgu 3", impactScore: 88, shippedCount: 4, engagementLift: 42 },
    { month: "Mgu 4", impactScore: 95, shippedCount: 5, engagementLift: 49 },
  ],
  "30 Hari": [
    { month: "H-25", impactScore: 55, shippedCount: 1, engagementLift: 18 },
    { month: "H-18", impactScore: 71, shippedCount: 2, engagementLift: 28 },
    { month: "H-10", impactScore: 83, shippedCount: 3, engagementLift: 37 },
    { month: "Hari Ini", impactScore: 94, shippedCount: 4, engagementLift: 45 },
  ],
};

export const TIMEFRAME_OPTIONS: Timeframe[] = ["Tahun Ini", "Kuartal Ini", "30 Hari"];

export const SKILL_BREAKDOWN: SkillBreakdownItem[] = [
  {
    name: "UI/UX & Design Systems",
    percentage: 44,
    delta: "+4,2%",
    positive: true,
    strokeColor: "#4b55f6",
    badgeBg: "bg-emerald-100 text-emerald-700",
  },
  {
    name: "Framer Motion & Interaksi",
    percentage: 34,
    delta: "+6,8%",
    positive: true,
    strokeColor: "#ef4444",
    badgeBg: "bg-lime-200 text-slate-900",
  },
  {
    name: "Creative Tech & Frontend",
    percentage: 22,
    delta: "-1,4%",
    positive: false,
    strokeColor: "#c8f542",
    badgeBg: "bg-rose-100 text-rose-700",
  },
];

export const REGION_DISTRIBUTION: RegionDistributionItem[] = [
  { country: "Indonesia", flag: "\u{1F1EE}\u{1F1E9}", projects: 14, share: 88, barColor: "bg-[#4b55f6]" },
  { country: "Amerika Serikat", flag: "\u{1F1FA}\u{1F1F8}", projects: 9, share: 68, barColor: "bg-[#8b5cf6]" },
  { country: "Jerman", flag: "\u{1F1E9}\u{1F1EA}", projects: 6, share: 52, barColor: "bg-[#a3e635]" },
  { country: "Singapura", flag: "\u{1F1F8}\u{1F1EC}", projects: 5, share: 44, barColor: "bg-[#c8f542]" },
];
