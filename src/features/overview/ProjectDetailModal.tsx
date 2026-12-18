import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import type { CaseStudyItem } from "@/data/portfolio";
import { getStatusBadgeStyle } from "./statusBadge";

interface ProjectDetailModalProps {
  project: CaseStudyItem | null;
  darkMode: boolean;
  onClose: () => void;
  onViewPrototype: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  darkMode,
  onClose,
  onViewPrototype,
}) => {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-2xl rounded-3xl p-6 sm:p-7 border shadow-2xl max-h-[88vh] overflow-y-auto ${
              darkMode
                ? "bg-[#181a24] border-white/15 text-white"
                : "bg-white border-slate-200 text-slate-900"
            }`}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${getStatusBadgeStyle(
                      project.status
                    )}`}
                  >
                    {project.status}
                  </span>
                  <span className="text-xs font-semibold text-[#4b55f6] dark:text-[#c8f542]">
                    {project.category} • {project.year}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                  {project.title}
                </h2>
                <p
                  className={`text-xs sm:text-sm mt-1 ${
                    darkMode ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  {project.role} — {project.clientRegion}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup detail studi kasus"
                className="w-9 h-9 rounded-full bg-slate-100 dark:bg-white/10 flex items-center justify-center hover:scale-105 transition cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm leading-relaxed mb-5">{project.summary}</p>

            <div className="grid grid-cols-3 gap-3 mb-5">
              {project.previewHighlights.map((h) => (
                <div
                  key={h.label}
                  className={`rounded-2xl p-3.5 border ${
                    darkMode
                      ? "bg-white/5 border-white/10"
                      : "bg-[#f6f7fc] border-slate-200/70"
                  }`}
                >
                  <div className="text-lg sm:text-xl font-extrabold text-[#4b55f6] dark:text-[#c8f542]">
                    {h.value}
                  </div>
                  <div
                    className={`text-[11px] font-medium mt-0.5 ${
                      darkMode ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    {h.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5 text-xs sm:text-sm">
              <div
                className={`rounded-2xl p-4 ${
                  darkMode
                    ? "bg-white/5"
                    : "bg-rose-50/70 border border-rose-100"
                }`}
              >
                <div className="font-bold mb-1">Tantangan Utama</div>
                <p className={darkMode ? "text-slate-300" : "text-slate-700"}>
                  {project.challenge}
                </p>
              </div>
              <div
                className={`rounded-2xl p-4 ${
                  darkMode
                    ? "bg-white/5"
                    : "bg-[#f3fce0] border border-[#c8f542]/60"
                }`}
              >
                <div className="font-bold mb-1">Pendekatan &amp; Solusi</div>
                <p className={darkMode ? "text-slate-300" : "text-slate-700"}>
                  {project.solution}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200/80 dark:border-white/10">
              <div className="flex flex-wrap gap-1.5">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-2.5 py-1 rounded-xl text-xs font-semibold bg-[#4b55f6]/10 text-[#4b55f6] dark:bg-white/10 dark:text-slate-200"
                  >
                    {tool}
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={onViewPrototype}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#14151a] text-[#c8f542] hover:opacity-95 transition cursor-pointer"
              >
                <span>Lihat Prototype</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
