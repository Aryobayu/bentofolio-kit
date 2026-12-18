import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  TrendingUp,
  MapPin,
  Search,
  X,
  Sun,
  Moon,
  Bell,
} from "lucide-react";
import {
  AnimatedSparkleIcon,
  AnimatedArrowIcon,
  AnimatedLayersIcon,
  AnimatedPulseChartIcon,
  AnimatedBoltIcon,
} from "@/components/icons/AnimatedIcons";
import {
  CASE_STUDIES,
  IMPACT_SERIES_BY_TIMEFRAME,
  type CaseStudyItem,
  type ProjectCategoryFilter,
  type Timeframe,
} from "@/data/portfolio";
import { SITE } from "@/config/site";
import { NAV_GROUPS, DOCK_TABS } from "@/config/navigation";
import { NavIcon } from "@/components/ui/NavIcon";
import { ClientReachPanel } from "./ClientReachPanel";
import { ImpactBarChart } from "./ImpactBarChart";
import { ProjectsPanel } from "./ProjectsPanel";
import { ProjectSpotlights } from "./ProjectSpotlights";
import { SkillRadialCard } from "./SkillRadialCard";
import { ProjectDetailModal } from "./ProjectDetailModal";
import { ContactModal } from "./ContactModal";
import { useHashRoute } from "@/hooks/useHashRoute";
import { useTheme } from "@/hooks/useTheme";
import { copyText } from "@/utils/clipboard";
import { cardSurface, mutedText } from "@/utils/styles";

export const OverviewView: React.FC = () => {
  const { route, navigate } = useHashRoute();
  const { isDark, toggleTheme } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategoryFilter>(
    "Semua"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [timeframe, setTimeframe] = useState<Timeframe>("Tahun Ini");
  const [activeProject, setActiveProject] = useState<CaseStudyItem | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const headerParallaxY = useTransform(scrollYProgress, [0, 0.3], [0, -10]);

  const filteredProjects = React.useMemo(() => {
    return CASE_STUDIES.filter((item) => {
      const matchesCategory =
        selectedCategory === "Semua" || item.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.role.toLowerCase().includes(q) ||
        item.tools.some((t) => t.toLowerCase().includes(q)) ||
        item.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const featuredProject = CASE_STUDIES[0];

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
      ref={containerRef}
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
                <AnimatedBoltIcon className="w-4 h-4" active />
              </div>
              <div className="font-bold text-sm">Tersedia untuk Proyek</div>
              <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                Buka slot desain produk, design system &amp; motion interaktif
                Q1–Q2.
              </p>
              <button
                type="button"
                onClick={() => setContactOpen(true)}
                className="mt-3.5 w-full py-2.5 px-3 rounded-xl bg-[#4b55f6] hover:bg-[#3f49e5] text-white text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
              >
                <span>Ajak Kolaborasi</span>
                <AnimatedArrowIcon className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          </aside>

          <main className="p-4 sm:p-6 lg:p-7 flex flex-col justify-between pb-24">
            <div>
              <motion.header
                style={{ y: headerParallaxY }}
                className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                      Portofolio &amp; Dampak Desain
                    </h1>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#d9c6ff] text-slate-950 border border-slate-900/15">
                      <AnimatedSparkleIcon className="w-3 h-3" active />
                      {SITE.brand.edition}
                    </span>
                  </div>
                  <p
                    className={`text-xs sm:text-sm mt-1 flex items-center gap-1.5 ${mutedText(isDark)}`}
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#4b55f6]" />
                    <span>
                      {SITE.brand.updatedAt} • {SITE.brand.location}
                    </span>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <div
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-full border text-xs sm:text-sm transition w-full sm:w-56 ${
                      isDark
                        ? "bg-[#1b1d26] border-white/10 text-slate-200"
                        : "bg-white border-slate-200/80 text-slate-700 shadow-xs"
                    }`}
                  >
                    <Search className="w-4 h-4 text-slate-400 shrink-0" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Cari studi kasus, stack..."
                      aria-label="Cari studi kasus atau stack"
                      className="bg-transparent outline-none w-full text-xs sm:text-sm placeholder:text-slate-400"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery("")}
                        className="text-slate-400 hover:text-slate-600 cursor-pointer"
                        aria-label="Hapus pencarian"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={toggleTheme}
                    aria-label="Ganti mode tema"
                    className={`w-10 h-10 rounded-full border flex items-center justify-center transition cursor-pointer ${
                      isDark
                        ? "bg-[#1b1d26] border-white/10 text-[#c8f542] hover:bg-white/10"
                        : "bg-white border-slate-200/80 text-slate-700 hover:bg-slate-50 shadow-xs"
                    }`}
                  >
                    {isDark ? (
                      <Sun className="w-4 h-4" />
                    ) : (
                      <Moon className="w-4 h-4" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      showToast(
                        "3 pembaruan studi kasus & motion kit tersedia."
                      )
                    }
                    aria-label="Notifikasi pembaruan"
                    className={`relative w-10 h-10 rounded-full border flex items-center justify-center transition cursor-pointer ${
                      isDark
                        ? "bg-[#1b1d26] border-white/10 text-slate-200 hover:bg-white/10"
                        : "bg-white border-slate-200/80 text-slate-700 hover:bg-slate-50 shadow-xs"
                    }`}
                  >
                    <Bell className="w-4 h-4" />
                    <span className="w-2 h-2 rounded-full bg-[#4b55f6] absolute top-2.5 right-2.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setContactOpen(true)}
                    className={`flex items-center gap-2.5 pl-1.5 pr-3.5 py-1 rounded-full border transition cursor-pointer ${
                      isDark
                        ? "bg-[#1b1d26] border-white/10 hover:bg-white/10"
                        : "bg-white border-slate-200/80 hover:bg-slate-50 shadow-xs"
                    }`}
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#4b55f6] via-[#a78bfa] to-[#c8f542] flex items-center justify-center text-xs font-extrabold text-slate-950">
                      {SITE.founder.initials}
                    </div>
                    <div className="text-left hidden sm:block">
                      <div className="text-xs font-bold leading-none">
                        {SITE.founder.name}
                      </div>
                      <div className={`text-[10px] mt-0.5 ${mutedText(isDark)}`}>
                        {SITE.founder.role}
                      </div>
                    </div>
                  </button>
                </div>
              </motion.header>

              <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{
                    type: "spring",
                    stiffness: 320,
                    damping: 22,
                  }}
                  onClick={() => setActiveProject(featuredProject)}
                  className="rounded-3xl p-5 bg-[#4b55f6] text-white shadow-lg shadow-[#4b55f6]/25 cursor-pointer flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between">
                    <span className="w-10 h-10 rounded-2xl bg-white/15 flex items-center justify-center">
                      <AnimatedPulseChartIcon
                        className="w-5 h-5 text-[#c8f542]"
                        active
                      />
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#c8f542] text-slate-950">
                      +42,8%
                    </span>
                  </div>
                  <div className="mt-5">
                    <div className="text-xs font-medium text-indigo-100">
                      Dampak Konversi Rata-Rata
                    </div>
                    <div className="flex items-baseline justify-between gap-2 mt-1">
                      <span className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                        +42,8%
                      </span>
                      <span className="text-[11px] text-indigo-200">
                        Produk vs baseline
                      </span>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{
                    type: "spring",
                    stiffness: 320,
                    damping: 22,
                  }}
                  className={cardSurface(isDark)}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`w-10 h-10 rounded-2xl flex items-center justify-center ${
                        isDark
                          ? "bg-white/10 text-[#d9c6ff]"
                          : "bg-[#f4f5fa] text-[#4b55f6]"
                      }`}
                    >
                      <AnimatedLayersIcon className="w-5 h-5" active />
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700">
                      +12,4%
                    </span>
                  </div>
                  <div className="mt-5">
                    <div className={`text-xs font-medium ${mutedText(isDark)}`}>
                      Produk &amp; Sistem Dirilis
                    </div>
                    <div className="flex items-baseline justify-between gap-2 mt-1">
                      <span className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                        34 Proyek
                      </span>
                      <span className="text-[11px] text-slate-400">
                        Sejak 2022
                      </span>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{
                    type: "spring",
                    stiffness: 320,
                    damping: 22,
                  }}
                  className={cardSurface(isDark)}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`w-10 h-10 rounded-2xl flex items-center justify-center ${
                        isDark
                          ? "bg-white/10 text-[#c8f542]"
                          : "bg-[#f4f5fa] text-slate-800"
                      }`}
                    >
                      <AnimatedSparkleIcon className="w-5 h-5" active />
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#d9c6ff] text-slate-950">
                      +18,6%
                    </span>
                  </div>
                  <div className="mt-5">
                    <div className={`text-xs font-medium ${mutedText(isDark)}`}>
                      Pengguna Aktif Tersentuh
                    </div>
                    <div className="flex items-baseline justify-between gap-2 mt-1">
                      <span className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                        1,48 Jt
                      </span>
                      <span className="text-[11px] text-slate-400">
                        Web &amp; Mobile
                      </span>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{
                    type: "spring",
                    stiffness: 320,
                    damping: 22,
                  }}
                  className={cardSurface(isDark)}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`w-10 h-10 rounded-2xl flex items-center justify-center ${
                        isDark
                          ? "bg-white/10 text-[#c8f542]"
                          : "bg-[#f4f5fa] text-[#4b55f6]"
                      }`}
                    >
                      <TrendingUp className="w-5 h-5" />
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#c8f542] text-slate-950">
                      +9,8%
                    </span>
                  </div>
                  <div className="mt-5">
                    <div className={`text-xs font-medium ${mutedText(isDark)}`}>
                      Komponen Motion Reusable
                    </div>
                    <div className="flex items-baseline justify-between gap-2 mt-1">
                      <span className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                        128 Unit
                      </span>
                      <span className="text-[11px] text-slate-400">
                        60fps Spring
                      </span>
                    </div>
                  </div>
                </motion.div>
              </section>

              <section className="grid grid-cols-1 xl:grid-cols-12 gap-5 mb-6">
                <div className="xl:col-span-8 space-y-5">
                  <ImpactBarChart
                    data={IMPACT_SERIES_BY_TIMEFRAME[timeframe]}
                    timeframe={timeframe}
                    onTimeframeChange={setTimeframe}
                    darkMode={isDark}
                  />

                  <ProjectsPanel
                    darkMode={isDark}
                    projects={filteredProjects}
                    selectedCategory={selectedCategory}
                    onSelectCategory={setSelectedCategory}
                    onResetFilters={() => {
                      setSelectedCategory("Semua");
                      setSearchQuery("");
                    }}
                    onSelectProject={setActiveProject}
                  />
                </div>

                <div className="xl:col-span-4 space-y-5">
                  <SkillRadialCard darkMode={isDark} />
                  <ClientReachPanel darkMode={isDark} />
                  <ProjectSpotlights onSelectProject={setActiveProject} />
                </div>
              </section>
            </div>
          </main>
        </div>
      </div>

      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-md">
        <div
          className={`flex items-center justify-between gap-1 p-1.5 rounded-full border backdrop-blur-xl shadow-2xl ${
            isDark
              ? "bg-[#14151a]/90 border-white/15 text-white"
              : "bg-[#14151a]/95 border-white/20 text-white"
          }`}
        >
          {DOCK_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                navigate(tab.id);
                showToast(`Beralih ke tampilan ${tab.label}`);
              }}
              className={`relative flex-1 py-2 px-3 rounded-full text-xs font-bold transition cursor-pointer ${
                route === tab.id
                  ? "text-slate-950"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              {route === tab.id && (
                <motion.span
                  layoutId="floatingDockIndicator"
                  transition={{
                    type: "spring",
                    stiffness: 420,
                    damping: 30,
                  }}
                  className="absolute inset-0 rounded-full bg-[#c8f542]"
                />
              )}
              <span className="relative z-10 flex items-center justify-center gap-1.5">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${tab.dockDot}`}
                />
                <span>{tab.dockLabel}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <ProjectDetailModal
        project={activeProject}
        darkMode={isDark}
        onClose={() => setActiveProject(null)}
        onViewPrototype={() => {
          if (!activeProject) return;
          showToast(
            `Membuka prototype interaktif "${activeProject.title}"`
          );
          setActiveProject(null);
        }}
      />

      <ContactModal
        open={contactOpen}
        darkMode={isDark}
        onClose={() => setContactOpen(false)}
        onCopyEmail={async () => {
          const ok = await copyText(SITE.contact.email);
          showToast(
            ok
              ? `Alamat email ${SITE.contact.email} disalin!`
              : "Gagal menyalin, silakan salin manual."
          );
        }}
        onSendInvite={() => {
          setContactOpen(false);
          showToast("Permintaan jadwal diskusi telah dikirim!");
        }}
      />

      {toastMessage && (
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          className="fixed top-4 right-4 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-[#14151a] text-white text-xs sm:text-sm font-medium shadow-xl border border-white/15"
        >
          <AnimatedSparkleIcon
            className="w-4 h-4 text-[#c8f542]"
            active
          />
          <span>{toastMessage}</span>
        </motion.div>
      )}
    </div>
  );
};