# Creative Tech Bento Portfolio — Starter Kit

Starter kit portofolio interaktif untuk **UI/UX Architect & Creative Technologist** yang dibangun dengan **React**, **Vite**, **TypeScript**, **Tailwind CSS**, dan **Framer Motion**.

## Menjalankan Proyek

```bash
npm install
npm run dev
```

## Struktur Utama

- `src/styles/tokens.css` — Variabel warna, radius, bayangan, dan tema terang/gelap.
- `src/components/motion/` — Preset gerak terpusat (`presets.ts`) dan wrapper animasi (`MotionPrimitives.tsx`).
- `src/components/icons/AnimatedIcons.tsx` — Komponen ikon SVG beranimasi Framer Motion.
- `src/features/overview/PortfolioShowcase.tsx` — Layout bento, filter studi kasus, grafik ritme, dan modal detail.
- `src/data/portfolio.ts` — Data portofolio contoh yang mudah diganti sebelum publikasi atau penjualan *source code*.

## Panduan Eksekusi di `opencode`

1. Buka folder proyek di terminal dan jalankan `opencode`.
2. Gunakan prompt terarah untuk menambah studi kasus, menyesuaikan token warna di `src/styles/tokens.css`, atau memisahkan paket lisensi *starter kit*.
3. Jalankan `npm run lint` dan `npm run build` untuk memverifikasi tipe TypeScript dan *build* produksi.
