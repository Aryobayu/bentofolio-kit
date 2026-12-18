import React from "react";
import { motion } from "framer-motion";
import { Globe, ArrowRight } from "lucide-react";
import { SITE } from "@/config/site";
import { NAV_GROUPS, DOCK_TABS } from "@/config/navigation";
import { NavIcon } from "@/components/ui/NavIcon";
import { REGION_DISTRIBUTION } from "@/data/portfolio";
import { useHashRoute } from "@/hooks/useHashRoute";
import { useTheme } from "@/hooks/useTheme";
import { cardSurface, mutedText } from "@/utils/styles";
import { ClientReachPanel } from "./ClientReachPanel";
import { ImpactBarChart } from "./ImpactBarChart";
import { IMPACT_SERIES_BY_TIMEFRAME, type Timeframe } from "@/data/portfolio";
import { useState } from "react";

export const ClientsView: React.FC = () => {
  const { route, navigate } = useHashRoute();
  const { isDark } = useTheme();
  const [timeframe, setTimeframe] = useState<Timeframe>("Tahun Ini");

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
                    <span className="w-5 h-5 text-[#c8f542]" role="img" aria-label="sparkle">✨</span>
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
                <Globe className="w-4 h-4" />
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
                      Klien &amp; Dampak
                    </h1>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#d9c6ff] text-slate-950 border border-slate-900/15">
                      Global
                    </span>
                  </div>
                  <p className={`text-xs sm:text-sm mt-1 ${mutedText(isDark)}`}>
                    Sebaran kolaborasi lintas negara dan dampak yang terukur
                  </p>
                </div>
              </header>

              <section className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
                <ClientReachPanel darkMode={isDark} />

                <div className={cardSurface(isDark, "p-5 sm:p-6")}>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-base sm:text-lg font-bold tracking-tight">
                        Jangkauan Global Detail
                      </h3>
                      <p className={`text-xs mt-0.5 ${mutedText(isDark)}`}>
                        Distribusi proyek per negara
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-xl text-xs font-semibold bg-[#f4f5fa] dark:bg-white/10">
                      Global
                    </span>
                  </div>

                  <div className="space-y-3">
                    {REGION_DISTRIBUTION.map((reg) => (
                      <motion.div
                        key={reg.country}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: 0.05 }}
                        className="rounded-2xl p-4 border transition-colors hover:border-[#c8f542]/50 cursor-pointer"
                        style={{
                          borderColor: isDark ? "rgba(255,255,255,0.1)" : "rgba(15,23,42,0.06)",
                          backgroundColor: isDark
                            ? "rgba(255,255,255,0.03)"
                            : "rgba(238,240,247,0.8)",
                        }}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-3">
                            <span className="text-2xl leading-none">{reg.flag}</span>
                            <div>
                              <div className="font-semibold">{reg.country}</div>
                              <div className={`text-xs ${mutedText(isDark)}`}>
                                {reg.projects} proyek
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-extrabold text-[#4b55f6] dark:text-[#c8f542]">
                              {reg.share}%
                            </div>
                            <div className={`text-xs ${mutedText(isDark)}`}>
                              Pangsa proyek
                            </div>
                          </div>
                        </div>
                        <div className="h-2 w-full rounded-full overflow-hidden" style={{ backgroundColor: isDark ? "rgba(255,255,255,0.1)" : "#eef0f7" }}>
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${reg.share}%` }}
                            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
                            className="h-full rounded-full"
                            style={{ backgroundColor: reg.barColor.replace("bg-", "") }}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </section>

              <section className="mb-6">
                <ImpactBarChart
                  data={IMPACT_SERIES_BY_TIMEFRAME[timeframe]}
                  timeframe={timeframe}
                  onTimeframeChange={setTimeframe}
                  darkMode={isDark}
                />
              </section>

              <section className={cardSurface(isDark, "p-5 sm:p-6")}>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold tracking-tight">
                      Ringkasan Kolaborasi
                    </h3>
                    <p className={`text-xs mt-0.5 ${mutedText(isDark)}`}>
                      Metrik agregat dari seluruh proyek lintas negara
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {[
                    { label: "Total Negara", value: REGION_DISTRIBUTION.length, unit: "" },
                    {
                      label: "Total Proyek",
                      value: REGION_DISTRIBUTION.reduce((a, b) => a + b.projects, 0),
                      unit: "",
                    },
                    {
                      label: "Rata-rata Pangsa",
                      value: Math.round(
                        REGION_DISTRIBUTION.reduce((a, b) => a + b.share, 0) /
                          REGION_DISTRIBUTION.length
                      ),
                      unit: "%",
                    },
                    {
                      label: "Proyek Teratas",
                      value: Math.max(...REGION_DISTRIBUTION.map((r) => r.projects)),
                      unit: "proyek",
                    },
                  ].map((stat, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.06 }}
                      className="text-center"
                    >
                      <div className="text-3xl font-extrabold text-[#4b55f6] dark:text-[#c8f542]">
                        {stat.value}{stat.unit}
                      </div>
                      <div className={`text-xs mt-0.5 ${mutedText(isDark)}`}>
                        {stat.label}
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