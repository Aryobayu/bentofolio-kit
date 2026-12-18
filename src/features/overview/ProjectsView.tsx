import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Search, X } from "lucide-react";
import type {
  CaseStudyItem,
  ProjectCategoryFilter,
} from "@/data/portfolio";
import { CASE_STUDIES } from "@/data/portfolio";
import { SITE } from "@/config/site";
import { NAV_GROUPS, DOCK_TABS } from "@/config/navigation";
import { NavIcon } from "@/components/ui/NavIcon";
import { ProjectDetailModal } from "./ProjectDetailModal";
import { useHashRoute } from "@/hooks/useHashRoute";
import { useTheme } from "@/hooks/useTheme";
import { mutedText } from "@/utils/styles";
import { getStatusBadgeStyle } from "./statusBadge";

export const ProjectsView: React.FC = () => {
  const { route, navigate } = useHashRoute();
  const { isDark } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategoryFilter>(
    "Semua"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [activeProject, setActiveProject] = useState<CaseStudyItem | null>(null);

  const filteredProjects = useMemo(() => {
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

  const PROJECT_FILTERS: ProjectCategoryFilter[] = [
    "Semua",
    "Produk SaaS",
    "Aplikasi Mobile",
    "Creative Tech",
  ];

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
                <span className="w-4 h-4" role="img" aria-label="bolt">⚡</span>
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
                      Karya &amp; Studi Kasus
                    </h1>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#d9c6ff] text-slate-950 border border-slate-900/15">
                      Proyek
                    </span>
                  </div>
                  <p className={`text-xs sm:text-sm mt-1 ${mutedText(isDark)}`}>
                    Katalog proyek terpilih • cari, filter, dan buka detail
                  </p>
                </div>
              </header>

              <section className="space-y-4 mb-6">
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
              </section>

              <section className="space-y-4 mb-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-base sm:text-lg font-bold tracking-tight flex items-center gap-2">
                      <span>Studi Kasus Terpilih</span>
                      <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-[#4b55f6]/10 text-[#4b55f6] dark:bg-[#4b55f6]/25 dark:text-indigo-200">
                        {filteredProjects.length}
                      </span>
                    </h2>
                    <p className={`text-xs mt-0.5 ${mutedText(isDark)}`}>
                      Klik kartu untuk melihat ringkasan masalah, solusi &amp; metrik
                      hasil
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {PROJECT_FILTERS.map((cat) => {
                      const active = selectedCategory === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setSelectedCategory(cat)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                            active
                              ? "bg-[#14151a] text-[#c8f542] shadow-xs"
                              : isDark
                              ? "bg-white/5 text-slate-300 hover:bg-white/10"
                              : "bg-[#f4f5fa] text-slate-600 hover:bg-slate-200/70"
                          }`}
                        >
                          {cat}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </section>

              <section>
                {filteredProjects.length === 0 ? (
                  <div className="text-center py-10">
                    <p className="text-sm font-semibold">
                      Tidak ada studi kasus yang cocok dengan filter saat ini.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCategory("Semua");
                        setSearchQuery("");
                      }}
                      className="mt-3 px-4 py-2 rounded-xl text-xs font-bold bg-[#4b55f6] text-white cursor-pointer"
                    >
                      Reset Filter
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredProjects.map((project, index) => (
                      <motion.article
                        key={project.id}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        whileHover={{ y: -4, rotate: index % 2 === 0 ? -0.4 : 0.4 }}
                        onClick={() => setActiveProject(project)}
                        className={`group rounded-2xl p-4 border-2 transition cursor-pointer flex flex-col justify-between ${
                          isDark
                            ? "bg-[#222531] border-white/10 hover:border-[#c8f542]/70"
                            : "bg-[#fafbff] border-slate-900/10 hover:border-slate-900 shadow-xs"
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${getStatusBadgeStyle(
                                project.status
                              )}`}
                            >
                              {project.status}
                            </span>
                            <span
                              className={`text-[11px] font-semibold ${mutedText(isDark)}`}
                            >
                              {project.category} • {project.year}
                            </span>
                          </div>
                          <h3 className="font-bold text-base group-hover:text-[#4b55f6] dark:group-hover:text-[#c8f542] transition-colors flex items-center justify-between gap-2">
                            <span>{project.title}</span>
                            <ArrowRight className="w-4 h-4 shrink-0" />
                          </h3>
                          <p
                            className={`text-xs mt-1.5 line-clamp-2 leading-relaxed ${mutedText(isDark)}`}
                          >
                            {project.summary}
                          </p>
                        </div>
                        <div className="mt-4 pt-3 border-t border-slate-200/70 dark:border-white/10 flex items-center justify-between">
                          <div>
                            <span className="text-sm font-extrabold text-[#4b55f6] dark:text-[#c8f542]">
                              {project.impactMetric}
                            </span>
                            <span
                              className={`text-[11px] ml-1.5 ${mutedText(isDark)}`}
                            >
                              {project.impactLabel}
                            </span>
                          </div>
                        </div>
                      </motion.article>
                    ))}
                  </div>
                )}
              </section>
            </div>
          </main>
        </div>
      </div>

      <ProjectDetailModal
        project={activeProject}
        darkMode={isDark}
        onClose={() => setActiveProject(null)}
        onViewPrototype={() => {
          if (!activeProject) return;
          setActiveProject(null);
        }}
      />
    </div>
  );
};