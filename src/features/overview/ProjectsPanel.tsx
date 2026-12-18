import React from "react";
import { motion } from "framer-motion";
import { AnimatedArrowIcon } from "@/components/icons/AnimatedIcons";
import type {
  CaseStudyItem,
  ProjectCategoryFilter,
} from "@/data/portfolio";
import { getStatusBadgeStyle } from "./statusBadge";

const PROJECT_FILTERS: ProjectCategoryFilter[] = [
  "Semua",
  "Produk SaaS",
  "Aplikasi Mobile",
  "Creative Tech",
];

interface ProjectsPanelProps {
  darkMode: boolean;
  projects: CaseStudyItem[];
  selectedCategory: ProjectCategoryFilter;
  onSelectCategory: (category: ProjectCategoryFilter) => void;
  onResetFilters: () => void;
  onSelectProject: (project: CaseStudyItem) => void;
}

export const ProjectsPanel: React.FC<ProjectsPanelProps> = ({
  darkMode,
  projects,
  selectedCategory,
  onSelectCategory,
  onResetFilters,
  onSelectProject,
}) => {
  return (
    <div
      className={`rounded-3xl p-5 sm:p-6 border ${
        darkMode
          ? "bg-[#1b1d26] border-white/10"
          : "bg-white border-slate-200/70 shadow-[0_8px_30px_rgb(75,85,246,0.04)]"
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <h2 className="text-base sm:text-lg font-bold tracking-tight flex items-center gap-2">
            <span>Studi Kasus Terpilih</span>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-[#4b55f6]/10 text-[#4b55f6] dark:bg-[#4b55f6]/25 dark:text-indigo-200">
              {projects.length}
            </span>
          </h2>
          <p
            className={`text-xs mt-0.5 ${
              darkMode ? "text-slate-400" : "text-slate-500"
            }`}
          >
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
                onClick={() => onSelectCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                  active
                    ? "bg-[#14151a] text-[#c8f542] shadow-xs"
                    : darkMode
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

      {projects.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-sm font-semibold">
            Tidak ada studi kasus yang cocok dengan filter saat ini.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-3 px-4 py-2 rounded-xl text-xs font-bold bg-[#4b55f6] text-white cursor-pointer"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -4, rotate: index % 2 === 0 ? -0.4 : 0.4 }}
              onClick={() => onSelectProject(project)}
              className={`group rounded-2xl p-4 border-2 transition cursor-pointer flex flex-col justify-between ${
                darkMode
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
                    className={`text-[11px] font-semibold ${
                      darkMode ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    {project.category} • {project.year}
                  </span>
                </div>
                <h3 className="font-bold text-base group-hover:text-[#4b55f6] dark:group-hover:text-[#c8f542] transition-colors flex items-center justify-between gap-2">
                  <span>{project.title}</span>
                  <AnimatedArrowIcon className="w-4 h-4 shrink-0" />
                </h3>
                <p
                  className={`text-xs mt-1.5 line-clamp-2 leading-relaxed ${
                    darkMode ? "text-slate-400" : "text-slate-600"
                  }`}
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
                    className={`text-[11px] ml-1.5 ${
                      darkMode ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    {project.impactLabel}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </div>
  );
};
