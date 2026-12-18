/**
 * White-label configuration.
 * Ubah nilai di file ini untuk mengganti identitas brand, kontak, dan metadata
 * tanpa menyentuh komponen UI.
 */
export const SITE = {
  kit: {
    name: "BentoFolio Kit",
    version: "2.0.0",
  },
  brand: {
    name: "Nala Studio",
    tagline: "UI/UX & Creative Tech",
    initials: "NA",
    edition: "2026 Edition",
    year: "2026",
    updatedAt: "Kamis, 17 Desember 2026",
    location: "Jepara & Remote Global",
  },
  founder: {
    name: "Nala Kusuma",
    role: "Senior UI/UX & Motion",
    initials: "NA",
  },
  contact: {
    email: "halo@nalastudio.design",
    availabilityTitle: "Tersedia untuk Proyek",
    availabilityText:
      "Buka slot desain produk, design system & motion interaktif Q1–Q2.",
    availabilityCta: "Ajak Kolaborasi",
    modalBadge: "Kolaborasi Terbuka",
    modalTitle: "Bangun Produk Berdampak Bersama",
    modalDescription:
      "Diskusikan kebutuhan UI/UX, design system, atau prototipe interaktif berbasis Framer Motion.",
    modalInvite: "Kirim Undangan Diskusi",
  },
  meta: {
    title: "BentoFolio Kit — Bento Portfolio & Impact Dashboard",
    description:
      "Starter kit portofolio bento dan dashboard dampak interaktif berbasis React, TypeScript, Tailwind CSS, dan Framer Motion.",
  },
  socials: {
    dribbble: "https://dribbble.com/",
    linkedin: "https://www.linkedin.com/",
    github: "https://github.com/",
  },
} as const;

export type SiteConfig = typeof SITE;
