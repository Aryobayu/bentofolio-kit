import React, { useState } from "react";
import { motion } from "framer-motion";
import { Palette, Braces, Zap, Gauge, Star, Quote, ArrowRight, Copy, Check } from "lucide-react";
import { SITE } from "@/config/site";
import { NAV_GROUPS, DOCK_TABS } from "@/config/navigation";
import { NavIcon } from "@/components/ui/NavIcon";

import { useHashRoute } from "@/hooks/useHashRoute";
import { useTheme } from "@/hooks/useTheme";
import { cardSurface, mutedText } from "@/utils/styles";
import { copyText } from "@/utils/clipboard";
import { AnimatedSparkleIcon } from "@/components/icons/AnimatedIcons";
import { MOTION_EASE, SPRING_TACTILE, SPRING_FLOATING, TRANSITION_SMOOTH } from "@/components/motion/presets";

const COLOR_TOKENS = [
  { name: "Primary Indigo", css: "#4b55f6", usage: "Brand utama, CTA, active states" },
  { name: "Accent Lime", css: "#c8f542", usage: "Highlight, success, live badge" },
  { name: "Accent Lavender", css: "#d9c6ff", usage: "Creative tech, eksperimen" },
  { name: "Accent Sky", css: "#38bdf8", usage: "SaaS, secondary actions" },
  { name: "Neutral Slate", css: "#64748b", usage: "Teks sekunder, border muted" },
  { name: "Dark Surface", css: "#14161f", usage: "Background gelap, card" },
  { name: "Light Surface", css: "#f6f7fc", usage: "Background terang, card" },
] as const;

const MOTION_TOKENS = [
  { name: "SPRING_TACTILE", desc: "Interaksi tombol, kartu, navigasi", value: SPRING_TACTILE },
  { name: "SPRING_FLOATING", desc: "Elemen melayang, spotlight, dock", value: SPRING_FLOATING },
  { name: "TRANSITION_SMOOTH", desc: "Transisi warna, opacity, sederhana", value: TRANSITION_SMOOTH },
  { name: "MOTION_EASE", desc: "Custom cubic-bezier untuk CSS", value: MOTION_EASE },
] as const;

export const StackView: React.FC = () => {
  const { route, navigate } = useHashRoute();
  const { isDark } = useTheme();
  const [copiedToken, setCopiedToken] = useState<string | null>(null);

  const copyColor = async (css: string, name: string) => {
    const ok = await copyText(css);
    if (ok) setCopiedToken(name);
    setTimeout(() => setCopiedToken(null), 2000);
  };

  return (
    <div
      className={`min-h-screen w-full transition-colors duration-300 p-2 sm:p-4 md:p-6 ${
        isDark
          ? "bg-[#0f1117] text-slate-100"
          : "bg-[#eef0f7] text-slate-900"
      }`}
      style={{
        backgroundImage: isDark
          ? "radial-gradient(rgba(217, 198, 255, 0.08) 1px, transparent 1px)"
          : "radial-gradient(rgba(75, 85, 246, 0.09) 1px, transparent 1px)",
        backgroundSize: "20px 20px",
      }}
    >
      <div
        className={`max-w-[1440px] mx-auto rounded-[28px] sm:rounded-[34px] border overflow-hidden transition-colors ${
          isDark
            ? "bg-[#14161f]/95 border-white/10 shadow-2xl"
            : "bg-[#f6f7fc]/95 border-white shadow-[0_24px_70px_rgba(30,36,80,0.08)]"
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-[250px_1fr] min-h-[820px]">
          <aside
            className={`p-4 sm:p-5 flex flex-col justify-between border-b lg:border-b-0 lg:border-r ${
              isDark
                ? "bg-[#181a24] border-white/10"
                : "bg-white/90 border-slate-200/70"
            }`}
          >
            <div>
              <div className="flex items-center justify-between px-2 py-1.5 mb-5">
                <button
                  type="button"
                  onClick={() => navigate("overview")}
                  className="flex items-center gap-2.5 text-left group cursor-pointer"
                >
                  <motion.div
                    whileHover={{ rotate: 12, scale: 1.05 }}
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 18,
                    }}
                    className="w-9 h-9 rounded-2xl bg-[#4b55f6] text-white flex items-center justify-center shadow-md shadow-[#4b55f6]/25"
                  >
                    <AnimatedSparkleIcon
                      className="w-5 h-5 text-[#c8f542]"
                      active
                    />
                  </motion.div>
                  <div>
                    <div className="font-extrabold text-base tracking-tight leading-none">
                      {SITE.brand.name}
                    </div>
                    <div className={`text-[11px] font-medium mt-1 ${mutedText(isDark)}`}>
                      {SITE.brand.tagline}
                    </div>
                  </div>
                </button>
              </div>

              <div className="space-y-5">
                {NAV_GROUPS.map((groupName) => {
                  const items = DOCK_TABS.filter((n) => n.group === groupName);
                  if (items.length === 0) return null;
                  return (
                    <div key={groupName}>
                      <div
                        className={`px-3 mb-2 text-[10px] font-bold tracking-widest uppercase ${mutedText(
                          isDark
                        )}`}
                      >
                        {groupName}
                      </div>
                      <nav className="space-y-1">
                        {items.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => navigate(item.id)}
                            className={`relative w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-sm font-semibold transition cursor-pointer ${
                              route === item.id
                                ? "text-white"
                                : isDark
                                ? "text-slate-300 hover:bg-white/5"
                                : "text-slate-600 hover:bg-[#f4f5fa]"
                            }`}
                          >
                            {route === item.id && (
                              <motion.div
                                layoutId="sidebarActivePill"
                                transition={{
                                  type: "spring",
                                  stiffness: 380,
                                  damping: 30,
                                }}
                                className="absolute inset-0 rounded-2xl bg-[#4b55f6] shadow-md shadow-[#4b55f6]/25"
                              />
                            )}
                            <NavIcon key={item.icon} active={route === item.id} className="relative z-10 w-4 h-4" />
                            <span className="relative z-10">{item.label}</span>
                          </button>
                        ))}
                      </nav>
                    </div>
                  );
                })}
              </div>
            </div>

            <motion.div
              whileHover={{ y: -3 }}
              transition={{ type: "spring", stiffness: 320, damping: 22 }}
              className="mt-8 rounded-3xl bg-[#14151a] text-white p-4 relative overflow-hidden border border-white/10"
            >
              <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center mb-3 text-[#c8f542]">
                <Braces className="w-4 h-4" />
              </div>
              <div className="font-bold text-sm">Tersedia untuk Proyek</div>
              <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                Buka slot desain produk, design system &amp; motion interaktif
                Q1–Q2.
              </p>
              <button
                type="button"
                onClick={() => navigate("overview")}
                className="mt-3.5 w-full py-2.5 px-3 rounded-xl bg-[#4b55f6] hover:bg-[#3f49e5] text-white text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
              >
                <span>Ajak Kolaborasi</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          </aside>

          <main className="p-4 sm:p-6 lg:p-7 flex flex-col justify-between pb-24">
            <div>
              <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                      Alat &amp; Motion System
                    </h1>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#d9c6ff] text-slate-950 border border-slate-900/15">
                      Starter Kit
                    </span>
                  </div>
                  <p className={`text-xs sm:text-sm mt-1 ${mutedText(isDark)}`}>
                    Token warna, preset gerak, dan teknologi di balik dashboard ini
                  </p>
                </div>
              </header>

              <section className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
                <div className={cardSurface(isDark, "p-5 sm:p-6")}>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-base sm:text-lg font-bold tracking-tight flex items-center gap-2">
                        <Palette className="w-5 h-5 text-[#4b55f6]" />
                        Token Warna (CSS Custom Properties)
                      </h3>
                      <p className={`text-xs mt-0.5 ${mutedText(isDark)}`}>
                        Definisi di <code className="font-mono text-[#4b55f6] dark:text-[#c8f542]">src/styles/tokens.css</code> — ubah HSL untuk rebrand instan
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {COLOR_TOKENS.map((token) => (
                      <motion.div
                        key={token.name}
                        whileHover={{ x: 4 }}
                        layout
                        className={`rounded-2xl p-4 border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 transition cursor-pointer ${
                          isDark
                            ? "bg-white/5 border-white/10 hover:border-[#c8f542]/50"
                            : "bg-[#fafbff] border-slate-200/70 hover:border-slate-300"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className="w-10 h-10 rounded-xl flex items-center justify-center"
                            style={{ backgroundColor: token.css }}
                          />
                          <div>
                            <div className="font-semibold">{token.name}</div>
                            <div className={`text-xs font-mono ${mutedText(isDark)}`}>
                              {token.css}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <div className={`text-xs ${mutedText(isDark)} text-right hidden sm:block`}>
                            {token.usage}
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              copyColor(token.css, token.name);
                            }}
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                              copiedToken === token.name
                                ? "bg-emerald-100 text-emerald-700"
                                : isDark
                                ? "bg-white/5 text-slate-300 hover:bg-white/10"
                                : "bg-[#f4f5fa] text-slate-600 hover:bg-slate-200"
                            }`}
                            disabled={copiedToken === token.name}
                          >
                            {copiedToken === token.name ? (
                              <>
                                <Check className="w-3.5 h-3.5 mr-1" />
                                Disalin
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5 mr-1" />
                                Salin
                              </>
                            )}
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className={cardSurface(isDark, "p-5 sm:p-6")}>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-base sm:text-lg font-bold tracking-tight flex items-center gap-2">
                        <Zap className="w-5 h-5 text-[#ef4444]" />
                        Preset Gerak (Framer Motion)
                      </h3>
                      <p className={`text-xs mt-0.5 ${mutedText(isDark)}`}>
                        Definisi di <code className="font-mono text-[#4b55f6] dark:text-[#c8f542]">src/components/motion/presets.ts</code>
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {MOTION_TOKENS.map((token) => (
                      <motion.div
                        key={token.name}
                        whileHover={{ x: 4 }}
                        layout
                        className={`rounded-2xl p-4 border flex flex-col gap-3 transition cursor-pointer ${
                          isDark
                            ? "bg-white/5 border-white/10 hover:border-[#c8f542]/50"
                            : "bg-[#fafbff] border-slate-200/70 hover:border-slate-300"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div
                              className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                                isDark ? "bg-white/10" : "bg-slate-100"
                              }`}
                            >
                              {token.name.includes("SPRING") && <Zap className="w-5 h-5 text-[#ef4444]" />}
                              {token.name.includes("TRANSITION") && <Gauge className="w-5 h-5 text-[#38bdf8]" />}
                              {token.name.includes("EASE") && <Star className="w-5 h-5 text-[#c8f542]" />}
                            </div>
                            <div>
                              <div className="font-semibold font-mono text-xs">{token.name}</div>
                              <div className={`text-xs ${mutedText(isDark)}`}>{token.desc}</div>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              copyColor(JSON.stringify(token.value, null, 2), token.name);
                            }}
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                              copiedToken === token.name
                                ? "bg-emerald-100 text-emerald-700"
                                : isDark
                                ? "bg-white/5 text-slate-300 hover:bg-white/10"
                                : "bg-[#f4f5fa] text-slate-600 hover:bg-slate-200"
                            }`}
                            disabled={copiedToken === token.name}
                          >
                            {copiedToken === token.name ? (
                              <>
                                <Check className="w-3.5 h-3.5 mr-1" />
                                Disalin
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5 mr-1" />
                                Salin
                              </>
                            )}
                          </button>
                        </div>
                        <div className="text-[10px] font-mono bg-slate-900/95 dark:bg-slate-950 text-slate-100 p-3 rounded-xl overflow-x-auto">
                          {JSON.stringify(token.value, null, 2)}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </section>

              <section className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
                <div className={cardSurface(isDark, "p-5 sm:p-6")}>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-base sm:text-lg font-bold tracking-tight flex items-center gap-2">
                        <Braces className="w-5 h-5 text-[#8b5cf6]" />
                        Stack Teknologi
                      </h3>
                      <p className={`text-xs mt-0.5 ${mutedText(isDark)}`}>
                        Dependensi utama proyek ini
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {[
                      { name: "React", version: "18.3.1", desc: "Library UI deklaratif", icon: "⚛️" },
                      { name: "TypeScript", version: "5.9.3", desc: "Type safety end-to-end", icon: "📘" },
                      { name: "Vite", version: "6.4.6", desc: "Build tool cepat, HMR instan", icon: "⚡" },
                      { name: "Tailwind CSS", version: "3.4.17", desc: "Utility-first styling", icon: "🎨" },
                      { name: "Framer Motion", version: "12.16.0", desc: "Animasi & gesture production-ready", icon: "🎬" },
                      { name: "Lucide React", version: "0.511.0", desc: "Ikon SVG konsisten & ringan", icon: "🔷" },
                    ].map((tech, i) => (
                      <motion.div
                        key={tech.name}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.04 }}
                        className="flex items-center gap-3 p-3 rounded-xl transition-colors hover:bg-white/5 dark:hover:bg-white/10"
                      >
                        <span className="text-xl">{tech.icon}</span>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold">{tech.name}</span>
                            <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-white/10">
                              v{tech.version}
                            </span>
                          </div>
                          <div className={`text-xs ${mutedText(isDark)}`}>{tech.desc}</div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className={cardSurface(isDark, "p-5 sm:p-6")}>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-base sm:text-lg font-bold tracking-tight flex items-center gap-2">
                        <Quote className="w-5 h-5 text-[#c8f542]" />
                        Fلسفة Desain
                      </h3>
                      <p className={`text-xs mt-0.5 ${mutedText(isDark)}`}>
                        Prinsip yang memandu keputusan UI & motion
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {[
                      {
                        title: "Kedalaman Berarti",
                        detail:
                          "Bayangan, radius, dan layer menciptakan hierarki visual tanpa keramai. Setiap card punya z-index logis: surface < elevated < floating < modal.",
                        icon: "📐",
                      },
                      {
                        title: "Gerak yang Berfungsi",
                        detail:
                          "Animasi bukan hiasan — mengarahkan fokus, memberi feedback, dan mengkomunikasikan state. Spring tactile untuk aksi, floating untuk ambient, smooth untuk transisi.",
                        icon: "⚡",
                      },
                      {
                        title: "Token Semantik",
                        detail:
                          "Warna, spasi, radius, dan durasi didefinisikan sekali di token. Ganti brand = ubah file tokens, bukan cari-ganti di 50 file.",
                        icon: "🎨",
                      },
                      {
                        title: "Aksesibilitas Default",
                        detail:
                          "Kontras AA+, focus visible, reduced motion, keyboard navigable, screen reader friendly. Modal pakai portal + focus trap. Semua interaktif bisa diakses tanpa mouse.",
                        icon: "♿",
                      },
                      {
                        title: "Performa 60fps",
                        detail:
                          "Animasi pakai `transform` & `opacity` saja (GPU). `will-change` minimal. Bundle ~317kB JS gzipped ~100kB. Tidak ada layout thrashing.",
                        icon: "🚀",
                      },
                    ].map((principle, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.06 }}
                        className="flex gap-3"
                      >
                        <div className="w-10 h-10 rounded-xl bg-[#d9c6ff] flex items-center justify-center text-lg shrink-0">
                          {principle.icon}
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold">{principle.title}</div>
                          <div className={`text-xs mt-0.5 ${mutedText(isDark)}`}>
                            {principle.detail}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </section>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};