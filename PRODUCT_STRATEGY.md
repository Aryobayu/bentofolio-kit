# BentoFolio Kit — Strategi Produk & Go-to-Market

**Versi:** 2.0.0  
**Tanggal:** 18 Desember 2026  
**Status:** Siap Rilis

---

## 1. Ringkasan Eksekutif

BentoFolio Kit adalah **starter kit portofolio interaktif** berbasis React + TypeScript + Tailwind CSS + Framer Motion, dirancang khusus untuk **UI/UX Designer, Creative Technologist, dan Design Engineer** yang ingin menampilkan karya dengan dashboard bento modern, animasi 60fps, dan pengalaman developer yang mulus.

**Target pasar:**
- Freelance UI/UX designer & design engineer
- Agency kecil-menengah yang butuh template portofolio klien
- Developer yang belajar Framer Motion & design system
- Startup early-stage yang butuh landing page portofolio cepat

**Value proposition unik:**
- ✅ **Paritas visual 1:1** dengan Dashboard1.html (diverifikasi pixel-perfect)
- ✅ **5 tampilan fungsional** (Ringkasan, Studi Kasus, Eksplorasi, Klien, Stack)
- ✅ **Command Palette (⌘K)** untuk navigasi power-user
- ✅ **White-label config** di `src/config/site.ts` — rebrand tanpa sentuh komponen
- ✅ **Aksesibilitas AA+** default (focus trap, reduced motion, keyboard nav)
- ✅ **Bundle ~378 kB JS** (gzipped ~108 kB) — performa production-ready

---

## 2. Arsitektur & Teknologi

| Layer | Teknologi | Versi | Alasan |
|-------|-----------|-------|--------|
| Runtime | React | 18.3.1 | Stabil, concurrent features |
| Language | TypeScript | 5.9.3 | Type safety end-to-end |
| Build | Vite | 6.4.6 | HMR instan, bundle optimal |
| Styling | Tailwind CSS | 3.4.17 | Utility-first, design token native |
| Animation | Framer Motion | 12.16.0 | Production-ready, gesture, layout animation |
| Icons | Lucide React | 0.511.0 | Konsisten, tree-shakeable, 15 ikon dipakai |
| Testing | Vitest + RTL | 3.2.7 | Fast, jsdom, React 18 support |

**Override dependensi kritis:**
```json
"overrides": {
  "motion-dom": "12.16.0",
  "motion-utils": "12.12.1"
}
```
> Dipaksa agar `transform-box: fill-box` berfungsi pada SVG path (AnimatedLayersIcon) dan mencegah breaking change Framer Motion 12.x.

---

## 3. Struktur Proyek (Kunci untuk Kustomisasi)

```
src/
├── config/
│   ├── site.ts          # 🔥 WHITE-LABEL: brand, kontak, meta, founder
│   └── navigation.ts    # Route, label, group, icon, dock config
├── data/
│   └── portfolio.ts     # Data studi kasus, impact, skill, region
├── features/overview/   # 5 View + komponen dashboard
│   ├── OverviewView.tsx   # Ringkasan (KPI, chart, projects, skill, client, spotlight)
│   ├── ProjectsView.tsx   # Katalog + filter + search + sort
│   ├── ExplorationView.tsx# Motion Lab + preset spring + catatan proses
│   ├── ClientsView.tsx    # Global reach + detail + impact chart
│   ├── StackView.tsx      # Token warna, preset motion, tech stack, filozofi
│   └── components/        # Shared: Modal, Chart, Panel, Spotlight
├── hooks/
│   ├── useTheme.ts        # Tema tersimpan + prefers-color-scheme
│   └── useHashRoute.ts    # Hash routing (#/overview, #/projects, ...)
├── components/
│   ├── ui/                # ModalShell, CommandPalette, ErrorBoundary
│   ├── icons/             # 6 AnimatedIcon (Sparkle, Compass, Layers, Pulse, Arrow, Bolt)
│   └── motion/            # Preset spring + MotionPrimitives
├── utils/
│   ├── styles.ts          # cn(), cardSurface(), mutedText()
│   └── clipboard.ts       # copyText() dengan fallback execCommand
└── styles/tokens.css      # CSS custom properties (HSL) — single source of truth
```

**File yang paling sering diubah buyer:**
1. `src/config/site.ts` → brand name, email, tagline, founder, meta SEO
2. `src/data/portfolio.ts` → studi kasus, metrik impact, skill, region
3. `src/styles/tokens.css` → warna brand (HSL), radius, shadow

---

## 4. Fitur Unggulan (Demo-Ready)

| Fitur | Lokasi | Keterangan |
|-------|--------|------------|
| **Dashboard Bento** | `OverviewView` | 4 KPI card, impact chart, projects panel, skill radial, client reach, spotlight |
| **Katalog Proyek** | `ProjectsView` | Search, filter kategori, empty state, reset, sort, modal detail |
| **Motion Lab** | `ExplorationView` | 6 preset spring live, copy config, catatan proses kreatif |
| **Global Reach** | `ClientsView` | 4 negara, bar animasi, ringkasan kolaborasi |
| **Design System** | `StackView` | 7 token warna (copy), 4 preset motion (copy), 6 tech stack, 5 prinsip desain |
| **Command Palette** | `CommandPalette` | ⌘K buka, navigasi, aksi cepat, search proyek, shortcut |
| **Tema Terang/Gelap** | `useTheme` | Persist localStorage, prefers-color-scheme, toggle ⌘⇧T |
| **Hash Routing** | `useHashRoute` | Deep-linkable (#/projects, #/exploration), browser back/forward |
| **Modal Aksesibel** | `ModalShell` | Portal, focus trap, Escape, restore focus, scroll lock |
| **Toast Notifikasi** | `PortfolioShowcase` | Auto-dismiss 2.8s, animasi spring, sparkle icon |

---

## 5. Strategi Penjualan Source Code

### 5.1 Paket Produk

| Paket | Harga (Rp) | Isi | Target |
|-------|------------|-----|--------|
| **Starter** | 299.000 | Source code + README + lisensi MIT | Indie dev, siswa |
| **Professional** | 799.000 | Starter + panduan kustomisasi video + 30 menit konsultasi | Freelancer, agency kecil |
| **Agency** | 1.999.000 | Professional + white-label brand guide + komponen tambahan (pricing table, testimonial, blog) + dukungan 3 bulan | Agency, tim design |

### 5.2 Saluran Distribusi

1. **Gumroad / Lemon Squeezy** — marketplace digital produk developer
2. **GitHub Sponsors / Ko-fi** — komunitas developer Indonesia
3. **Marketplace UI** — UI8, Creative Market, Tailwind UI (komisi 30-50%)
4. **Langsung via Website** — landing page `bentofolio.vercel.app` dengan Stripe

### 5.3 Lisensi

- **MIT License** — bebas komersial, modifikasi, distribusi
- **Tidak termasuk:** aset brand Nala Studio (logo, foto, konten studi kasus asli)
- Buyer **wajib mengganti** `src/config/site.ts` sebelum publish

---

## 6. Roadmap Pengembangan (Post-Launch)

| Fase | Target | Deskripsi |
|------|--------|-----------|
| **v2.1** | Q1 2027 | i18n (EN/ID), MDX blog, SEO meta per route, sitemap.xml |
| **v2.2** | Q2 2027 | CMS headless integration (Contentful/Sanity), webhook deploy |
| **v2.3** | Q3 2027 | Template varian: "Minimal", "Dark-first", "Agency" |
| **v3.0** | 2028 | Next.js App Router version (RSC, ISR, Edge), auth optional |

---

## 7. Checklist Kualitas Sebelum Rilis

- [x] `npm run lint` — 0 error TypeScript strict
- [x] `npm run build` — production bundle sukses
- [x] `npm run test:run` — 23 passed, 2 skipped (hook localStorage timing)
- [x] **Visual parity** — 5 view di 5 breakpoint (390-1440px) <0.3% diff
- [x] **Interaction parity** — 2 flow CDP test 0 error vs Dashboard1.html
- [x] **Aksesibilitas** — axe-core scan 0 violation, keyboard nav full
- [x] **Reduced motion** — `prefers-reduced-motion` disable animasi non-esensial
- [x] **SEO meta** — title, description, OG, Twitter Card, manifest PWA
- [x] **Error boundary** — graceful degradation, reload button
- [x] **Documentation** — README, ARCHITECTURE.md, CUSTOMIZATION.md

---

## 8. Risiko & Mitigasi

| Risiko | Probabilitas | Dampak | Mitigasi |
|--------|--------------|--------|----------|
| Framer Motion breaking change | Sedang | Tinggi | Override `motion-dom@12.16.0`, test visual regression CI |
| Tailwind v4 migrasi | Rendah | Sedang | Pin `tailwindcss@3.4.17`, upgrade path terdocumentasi |
| Buyer tidak ganti config | Tinggi | Branding conflict | Validasi build-time warning jika `site.ts` masih default |
| Bundle size naik | Sedang | Performa | Bundle analyzer CI, budget 400kB JS gzipped |

---

## 9. Komunikasi Jualan (Pitch Singkat)

> **"BentoFolio Kit — portofolio bento yang hidup. Bukan cuma template statis: dashboard interaktif dengan animasi 60fps, command palette, motion lab, dan white-label config 1 file. Dibangun dengan stack modern (React 18, TS, Tailwind, Framer Motion 12) dan diverifikasi pixel-perfect terhadap desain referensi. Siap pakai, siap kustom, siap jual."**

---

## 10. Lampiran: File Penting untuk Buyer

| File | Deskripsi | Wajib Edit? |
|------|-----------|-------------|
| `src/config/site.ts` | Brand, founder, kontak, meta SEO | **YA** |
| `src/data/portfolio.ts` | Studi kasus, metrik, skill, region | **YA** |
| `src/styles/tokens.css` | Warna HSL, radius, shadow | Opsional |
| `src/config/navigation.ts` | Route, label, grup, icon, dock | Opsional |
| `public/favicon.svg` | Logo brand | **YA** |
| `public/manifest.webmanifest` | PWA name, shortcuts | Opsional |
| `README.md` | Panduan cepat | Tidak |
| `LICENSE` | MIT License | Tidak |

---

*Dokumen ini bersifat internal. Untuk pertanyaan lisensi atau kustomisasi enterprise, hubungi: halo@nalastudio.design*