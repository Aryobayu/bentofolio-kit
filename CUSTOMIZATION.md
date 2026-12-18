# Panduan Kustomisasi BentoFolio Kit

**Versi:** 2.0.0  
**Target:** Buyer source code / developer yang menyesuaikan template

---

## 1. Quick Start (5 Menit)

```bash
# 1. Clone / extract
cd bentofolio-kit

# 2. Install dependensi
npm install

# 3. Jalankan development server
npm run dev
# → buka http://localhost:5173

# 4. Ganti brand (wajib!)
# Edit src/config/site.ts → ganti nama, email, tagline, founder

# 5. Ganti data portofolio
# Edit src/data/portfolio.ts → tambah studi kasus Anda

# 6. Build production
npm run build
# → folder dist/ siap deploy
```

---

## 2. Konfigurasi Brand (Wajib)

### `src/config/site.ts`

```typescript
export const SITE = {
  kit: {
    name: "BentoFolio Kit",
    version: "2.0.0",
  },
  brand: {
    name: "Nama Brand Anda",           // ← GANTI
    tagline: "UI/UX & Creative Tech",  // ← GANTI
    initials: "NB",                    // ← GANTI (2 huruf untuk avatar)
    edition: "2026 Edition",
    year: "2026",
    updatedAt: "Kamis, 17 Desember 2026",
    location: "Kota Anda & Remote",    // ← GANTI
  },
  founder: {
    name: "Nama Anda",                 // ← GANTI
    role: "Senior UI/UX & Motion",     // ← GANTI
    initials: "NA",                    // ← GANTI
  },
  contact: {
    email: "hello@domain.com",         // ← GANTI (wajib untuk modal kontak)
    availabilityTitle: "Tersedia untuk Proyek",
    availabilityText: "Buka slot desain produk Q1–Q2.",
    availabilityCta: "Ajak Kolaborasi",
    modalBadge: "Kolaborasi Terbuka",
    modalTitle: "Bangun Produk Berdampak Bersama",
    modalDescription: "Diskusikan kebutuhan UI/UX, design system, atau prototipe interaktif.",
    modalInvite: "Kirim Undangan Diskusi",
  },
  meta: {
    title: "Portofolio Anda — Tagline",
    description: "Deskripsi singkat untuk SEO & social share.",
  },
  socials: {
    dribbble: "https://dribbble.com/username",
    linkedin: "https://linkedin.com/in/username",
    github: "https://github.com/username",
  },
} as const;
```

### `public/favicon.svg`

Ganti SVG dengan logo brand Anda (32×32, viewBox="0 0 32 32"). Warna utama: `#4b55f6`.

### `public/manifest.webmanifest`

Update `name`, `short_name`, `description`, dan `theme_color` sesuai brand.

---

## 3. Data Portofolio (Wajib)

### `src/data/portfolio.ts`

#### Studi Kasus (`CASE_STUDIES`)

```typescript
export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: "slug-unik",                    // ← URL-friendly, dipakai hash routing
    title: "Nama Proyek",
    role: "Peran Anda",
    year: "2026",
    category: "Produk SaaS",            // ← "Produk SaaS" | "Aplikasi Mobile" | "Creative Tech"
    status: "Selesai",                  // ← "Selesai" | "Aktif" | "Studi Kasus"
    accentColor: "indigo",              // ← "indigo" | "lime" | "lavender" | "sky"
    impactMetric: "+42,8%",             // ← Metrik utama (ditampilkan besar)
    impactLabel: "Konversi & retensi",  // ← Label metrik
    delta: "+12,4%",                    // ← Perubahan vs baseline
    summary: "Ringkasan 1-2 kalimat.",
    challenge: "Tantangan utama...",
    solution: "Solusi yang Anda berikan...",
    deliverables: ["Design System", "Prototype", "React Components"],
    tools: ["Figma", "React", "TypeScript", "Framer Motion"],
    clientRegion: "Indonesia & Singapura",
    previewHighlights: [
      { label: "Task Completion", value: "96,4%" },
      { label: "Design Tokens", value: "140+" },
      { label: "Latency UI", value: "< 16ms" },
    ],
  },
  // ... tambah studi kasus lain
];
```

#### Impact Series (`IMPACT_SERIES_BY_TIMEFRAME`)

```typescript
export const IMPACT_SERIES_BY_TIMEFRAME: Record<Timeframe, ImpactDataPoint[]> = {
  "Tahun Ini": [
    { month: "Jan", impactScore: 42, shippedCount: 3, engagementLift: 19 },
    { month: "Feb", impactScore: 58, shippedCount: 4, engagementLift: 24 },
    // ... 12 bulan
  ],
  "Kuartal Ini": [
    { month: "Mgu 1", impactScore: 64, shippedCount: 2, engagementLift: 25 },
    // ... 4 minggu
  ],
  "30 Hari": [
    { month: "H-25", impactScore: 55, shippedCount: 1, engagementLift: 18 },
    // ... 4 titik
  ],
};
```

#### Skill Breakdown (`SKILL_BREAKDOWN`)

```typescript
export const SKILL_BREAKDOWN: SkillBreakdownItem[] = [
  {
    name: "UI/UX & Design Systems",
    percentage: 44,           // Total 3 skill = 100%
    delta: "+4,2%",
    positive: true,
    strokeColor: "#4b55f6",   // Warna ring skill radial
    badgeBg: "bg-emerald-100 text-emerald-700",
  },
  // ... 2 skill lain
];
```

#### Region Distribution (`REGION_DISTRIBUTION`)

```typescript
export const REGION_DISTRIBUTION: RegionDistributionItem[] = [
  { country: "Indonesia", flag: "🇮🇩", projects: 14, share: 88, barColor: "bg-[#4b55f6]" },
  { country: "United States", flag: "🇺🇸", projects: 9, share: 68, barColor: "bg-[#8b5cf6]" },
  // ... negara lain
];
```

---

## 4. Tema Warna (Opsional)

### `src/styles/tokens.css`

Semua warna pakai **HSL** (bukan hex) agar mudah override via CSS custom property.

```css
:root {
  /* Brand utama */
  --primary: 240 85% 55%;        /* #4b55f6 - Indigo */
  --primary-foreground: 0 0% 100%;

  /* Accent */
  --accent-lime: 85 90% 55%;     /* #c8f542 */
  --accent-lavender: 275 85% 85%; /* #d9c6ff */
  --accent-sky: 199 89% 48%;     /* #38bdf8 */

  /* Surface */
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  --card: 0 0% 100%;
  --card-foreground: 222.2 84% 4.9%;
  /* ... */
}

.dark {
  --background: 222.2 84% 4.9%;  /* #0f1117 */
  --foreground: 210 40% 98%;
  --card: 222.2 84% 4.9%;
  /* ... override untuk mode gelap */
}
```

**Cara ganti brand color:**
1. Ubah `--primary` di `:root` (HSL)
2. Ubah `--accent-lime`, `--accent-lavender`, `--accent-sky` sesuai palette
3. Update `tailwind.config.js` jika perlu custom utility baru
4. Update `src/config/site.ts` → `accentColor` di studi kasus pakai nama semantic (`indigo`, `lime`, `lavender`, `sky`)

> Tip: Pakai [hsluv.org](https://www.hsluv.org/) untuk konversi hex → HSL perceptually uniform.

---

## 5. Navigasi & Dock (Opsional)

### `src/config/navigation.ts`

```typescript
export const VIEW_META: Record<RouteId, ViewMeta> = {
  overview: {
    id: "overview",
    label: "Ringkasan",
    dockLabel: "Ringkasan",
    group: "MENU",
    title: "Portofolio & Dampak Desain",
    subtitle: "Kamis, 17 Desember 2026 • Jakarta & Remote",
    badge: "2026 Edition",
    icon: "grid",
    inDock: true,
    dockDot: "bg-[#4b55f6]",
  },
  projects: {
    id: "projects",
    label: "Studi Kasus",
    dockLabel: "Karya",
    group: "MENU",
    title: "Karya & Studi Kasus",
    subtitle: "Katalog proyek terpilih",
    badge: "Proyek",
    icon: "folder",
    inDock: true,
    dockDot: "bg-[#c8f542]",
  },
  // ... exploration, clients, stack
};
```

**Icon tersedia:** `"grid" | "folder" | "compass" | "globe" | "layers"`

**Menambah view baru:**
1. Tambah route di `src/hooks/useHashRoute.ts` → `ROUTES`
2. Tambah `ViewMeta` di `navigation.ts`
3. Buat komponen view di `src/features/overview/`
4. Daftarkan di `PortfolioShowcase.tsx` → `VIEW_COMPONENTS`

---

## 6. Menambah Studi Kasus Baru

1. Tambah object ke `CASE_STUDIES` di `portfolio.ts`
2. Pastikan `id` unik dan URL-friendly
3. Tambah impact data ke `IMPACT_SERIES_BY_TIMEFRAME` jika perlu
4. Update `SKILL_BREAKDOWN` & `REGION_DISTRIBUTION` jika relevan
5. Jalankan `npm run lint && npm run build` verifikasi

---

## 7. Deploy Production

### Vercel (Rekomendasi)
```bash
npm i -g vercel
vercel --prod
```
Atau connect repo GitHub → Vercel auto-detect Vite.

### Netlify
```bash
npm run build
netlify deploy --prod --dir=dist
```

### Static Hosting (Nginx, Apache, S3, Cloudflare Pages)
```bash
npm run build
# Upload folder dist/ ke server
# Config SPA fallback: redirect all → index.html
```

**Environment variables (opsional):**
- `VITE_SITE_URL` → canonical URL untuk SEO
- `VITE_GA_ID` → Google Analytics measurement ID

---

## 8. Scripts Berguna

```bash
npm run dev          # Development server (HMR)
npm run build        # TypeScript check + Vite production build
npm run preview      # Preview build lokal (port 4173)
npm run lint         # TypeScript strict check only
npm run test:run     # Unit tests (Vitest)
npm run test         # Test watch mode
```

---

## 9. Troubleshooting

| Masalah | Solusi |
|---------|--------|
| `npm run build` gagal TypeScript | Jalankan `npm run lint` lihat error detail, fix type |
| Animasi SVG tidak jalan | Pastikan `motion-dom@12.16.0` di `package.json` overrides |
| Tema tidak persist | Cek `localStorage` di DevTools, pastikan `bentofolio:theme` tersimpan |
| Command Palette tidak buka | Pastikan `⌘K` / `Ctrl+K` tidak diblokir browser/OS |
| Bundle size > 500kB | Jalankan `npx vite-bundle-analyzer` cek chunk besar |
| Favicon tidak update | Hard refresh (Ctrl+Shift+R), clear cache browser |

---

## 10. Dukungan

- **Dokumentasi arsitektur:** `ARCHITECTURE.md`
- **Strategi produk:** `PRODUCT_STRATEGY.md`
- **Issue template:** `.github/ISSUE_TEMPLATE/`
- **Email:** hello@domain.com (ganti di `site.ts`)

---

*Happy customizing! 🎨⚡*