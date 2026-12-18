import React, { useState } from "react";
import { motion, type Transition } from "framer-motion";
import { RotateCcw, SlidersHorizontal, ArrowRight, Copy, Check } from "lucide-react";
import { SITE } from "@/config/site";
import { NAV_GROUPS, DOCK_TABS } from "@/config/navigation";
import { NavIcon } from "@/components/ui/NavIcon";
import { useHashRoute } from "@/hooks/useHashRoute";
import { useTheme } from "@/hooks/useTheme";
import { cardSurface, mutedText } from "@/utils/styles";
import { copyText } from "@/utils/clipboard";
import { AnimatedSparkleIcon } from "@/components/icons/AnimatedIcons";

type SpringConfig = Transition & {
  stiffness?: number;
  damping?: number;
  mass?: number;
  duration?: number;
};

const SPRING_PRESETS: Record<string, SpringConfig> = {
  gentle: { type: "spring", stiffness: 120, damping: 14 } as SpringConfig,
  snappy: { type: "spring", stiffness: 280, damping: 22 } as SpringConfig,
  bouncy: { type: "spring", stiffness: 400, damping: 12 } as SpringConfig,
  stiff: { type: "spring", stiffness: 500, damping: 30 } as SpringConfig,
  slow: { type: "spring", stiffness: 80, damping: 20 } as SpringConfig,
  wobbly: { type: "spring", stiffness: 180, damping: 8 } as SpringConfig,
};

const PRESET_OPTIONS = [
  { id: "gentle", label: "Gentle", desc: "Lembut & alami" },
  { id: "snappy", label: "Snappy", desc: "Cepat & tajam" },
  { id: "bouncy", label: "Bouncy", desc: "Enerjik & melambung" },
  { id: "stiff", label: "Stiff", desc: "Kaku & presisi" },
  { id: "slow", label: "Slow", desc: "Pelang & dramatis" },
  { id: "wobbly", label: "Wobbly", desc: "Goyang & lucu" },
] as const;

type PresetId = (typeof PRESET_OPTIONS)[number]["id"];

interface DemoState {
  x: number;
  y: number;
  scale: number;
  rotate: number;
}

export const ExplorationView: React.FC = () => {
  const { route, navigate } = useHashRoute();
  const { isDark } = useTheme();
  const [activePreset, setActivePreset] = useState<PresetId>("snappy");
  const [demoState, setDemoState] = useState<DemoState>({ x: 0, y: 0, scale: 1, rotate: 0 });
  const [copiedPreset, setCopiedPreset] = useState<string | null>(null);

  const spring = SPRING_PRESETS[activePreset];

  const animateDemo = () => {
    setDemoState({ x: 0, y: 0, scale: 1, rotate: 0 });
    requestAnimationFrame(() => {
      setDemoState({ x: 120, y: -40, scale: 1.15, rotate: 12 });
      setTimeout(() => {
        setDemoState({ x: 0, y: 0, scale: 1, rotate: 0 });
      }, 800);
    });
  };

  const copyPresetConfig = async (id: PresetId) => {
    const config = SPRING_PRESETS[id];
    const code = `import { type Transition } from "framer-motion";

export const ${id.toUpperCase()}_SPRING: Transition = ${JSON.stringify(config, null, 2)};`;
    const ok = await copyText(code);
    if (ok) setCopiedPreset(id);
    setTimeout(() => setCopiedPreset(null), 2000);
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
                <RotateCcw className="w-4 h-4" />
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
                      Eksplorasi &amp; Motion Lab
                    </h1>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#d9c6ff] text-slate-950 border border-slate-900/15">
                      Interaktif
                    </span>
                  </div>
                  <p className={`text-xs sm:text-sm mt-1 ${mutedText(isDark)}`}>
                    Eksperimen mikro-interaksi, preset spring, dan catatan proses kreatif
                  </p>
                </div>
              </header>

              <section className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
                <div className={cardSurface(isDark, "p-5 sm:p-6")}>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-base sm:text-lg font-bold tracking-tight">
                        Motion Lab
                      </h3>
                      <p className={`text-xs mt-0.5 ${mutedText(isDark)}`}>
                        Uji preset spring langsung di sini
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-xl text-xs font-semibold bg-[#f4f5fa] dark:bg-white/10">
                      v2.0
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 mb-5">
                    {PRESET_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setActivePreset(opt.id);
                          animateDemo();
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                          activePreset === opt.id
                            ? "bg-[#14151a] text-[#c8f542] shadow-xs"
                            : isDark
                            ? "bg-white/5 text-slate-300 hover:bg-white/10"
                            : "bg-[#f4f5fa] text-slate-600 hover:bg-slate-200/70"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>

                  <div className="relative h-48 flex items-center justify-center mb-5">
                    <motion.div
                      style={{
                        x: demoState.x,
                        y: demoState.y,
                        scale: demoState.scale,
                        rotate: demoState.rotate,
                      }}
                      transition={spring}
                      className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-[#4b55f6] via-[#a78bfa] to-[#c8f542] flex items-center justify-center shadow-xl"
                    >
                      <AnimatedSparkleIcon className="w-8 h-8 text-slate-950" active />
                    </motion.div>
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {activePreset} spring
                    </div>
                  </div>

                  <div className="space-y-3 text-xs font-mono">
                    <div className="flex items-center justify-between">
                      <span className={mutedText(isDark)}>stiffness</span>
                      <span className="font-bold">{spring.stiffness}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className={mutedText(isDark)}>damping</span>
                      <span className="font-bold">{spring.damping}</span>
                    </div>
                    {spring.mass !== undefined && (
                      <div className="flex items-center justify-between">
                        <span className={mutedText(isDark)}>mass</span>
                        <span className="font-bold">{spring.mass}</span>
                      </div>
                    )}
                    {spring.duration !== undefined && (
                      <div className="flex items-center justify-between">
                        <span className={mutedText(isDark)}>duration</span>
                        <span className="font-bold">{spring.duration}s</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className={cardSurface(isDark, "p-5 sm:p-6")}>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-base sm:text-lg font-bold tracking-tight">
                        Preset Siap Pakai
                      </h3>
                      <p className={`text-xs mt-0.5 ${mutedText(isDark)}`}>
                        Salin konfigurasi untuk proyek Anda
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-xl text-xs font-semibold bg-[#f4f5fa] dark:bg-white/10">
                      Copy
                    </span>
                  </div>

                  <div className="space-y-3">
                    {PRESET_OPTIONS.map((opt) => (
                      <motion.div
                        key={opt.id}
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
                            className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                              activePreset === opt.id
                                ? "bg-[#4b55f6]/20 text-[#c8f542]"
                                : isDark
                                ? "bg-white/10 text-slate-400"
                                : "bg-slate-100 text-slate-600"
                            }`}
                          >
                            <SlidersHorizontal className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="font-semibold">{opt.label}</div>
                            <div className={`text-xs ${mutedText(isDark)}`}>
                              {opt.desc}
                            </div>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            copyPresetConfig(opt.id);
                          }}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                            copiedPreset === opt.id
                              ? "bg-emerald-100 text-emerald-700"
                              : isDark
                              ? "bg-white/5 text-slate-300 hover:bg-white/10"
                              : "bg-[#f4f5fa] text-slate-600 hover:bg-slate-200"
                          }`}
                          disabled={copiedPreset === opt.id}
                        >
                          {copiedPreset === opt.id ? (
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
                      </motion.div>
                    ))}
                  </div>
                </div>
              </section>

              <section className={cardSurface(isDark, "p-5 sm:p-6")}>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold tracking-tight">
                      Catatan Proses Kreatif
                    </h3>
                    <p className={`text-xs mt-0.5 ${mutedText(isDark)}`}>
                      Rangkuman keputusan desain & teknis dashboard ini
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  {[
                    {
                      title: "Arsitektur Bento",
                      detail:
                        "Grid 12 kolom di XL memungkinkan layout fleksibel: sidebar 250px + main 1fr. Card radius 28-34px, bayangan layered untuk kedalaman.",
                      icon: "📐",
                    },
                    {
                      title: "Token Warna HSL",
                      detail:
                        "Semua warna di `tokens.css` pakai HSL (bukan hex) agar mudah diubah via CSS custom property. Tema gelap override `:root` ke `.dark`.",
                      icon: "🎨",
                    },
                    {
                      title: "Framer Motion 12 + motion-dom 12.16",
                      detail:
                        "Versi terkunci agar `transform-box: fill-box` berfungsi di SVG path (AnimasiLayersIcon). Override di package.json mencegah breaking change.",
                      icon: "⚡",
                    },
                    {
                      title: "Aksesibilitas Modal",
                      detail:
                        "ModalShell pakai portal, focus trap, Escape untuk tutup, pengembalian fokus ke trigger, dan lock scroll body. Semua modal mewarisi perilaku ini.",
                      icon: "♿",
                    },
                    {
                      title: "Command Palette (⌘K)",
                      detail:
                        "Navigasi cepat tanpa mouse. Terintegrasi dengan hash routing, pencarian proyek, aksi cepat (tema, kolaborasi), dan pintasan keyboard.",
                      icon: "⌨️",
                    },
                  ].map((note, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.06 }}
                      className="flex gap-3"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#d9c6ff] flex items-center justify-center text-lg shrink-0">
                        {note.icon}
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold">{note.title}</div>
                        <div className={`text-xs mt-0.5 ${mutedText(isDark)}`}>
                          {note.detail}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </section>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};