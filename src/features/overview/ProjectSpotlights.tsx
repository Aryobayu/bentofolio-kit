import React from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { AnimatedSparkleIcon } from "@/components/icons/AnimatedIcons";
import { CASE_STUDIES, type CaseStudyItem } from "@/data/portfolio";

interface ProjectSpotlightsProps {
  onSelectProject: (project: CaseStudyItem) => void;
}

export const ProjectSpotlights: React.FC<ProjectSpotlightsProps> = ({
  onSelectProject,
}) => {
  return (
    <div className="space-y-3">
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
        whileHover={{ scale: 1.02 }}
        onClick={() => onSelectProject(CASE_STUDIES[2])}
        className="rounded-3xl p-4 bg-[#d9c6ff] text-slate-950 border-2 border-slate-900/15 shadow-md cursor-pointer"
      >
        <div className="flex items-center justify-between text-xs font-bold mb-1">
          <span className="inline-flex items-center gap-1.5">
            <Play className="w-3.5 h-3.5 fill-slate-950" />
            Eksperimen Motion
          </span>
          <span className="px-2 py-0.5 rounded-full bg-white/70 text-[10px]">
            00:45
          </span>
        </div>
        <div className="font-extrabold text-sm">
          Spatial Canvas &amp; Spring Dock
        </div>
        <p className="text-xs text-slate-800/85 mt-0.5">
          Transisi kartu berlapis dengan kedalaman halus dan respons sentuh
          instan.
        </p>
      </motion.div>

      <motion.div
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
        whileHover={{ scale: 1.02 }}
        onClick={() => onSelectProject(CASE_STUDIES[1])}
        className="rounded-3xl p-4 bg-[#c8f542] text-slate-950 border-2 border-slate-900/20 shadow-md cursor-pointer"
      >
        <div className="flex items-center justify-between text-xs font-bold mb-1">
          <span className="inline-flex items-center gap-1.5">
            <AnimatedSparkleIcon className="w-3.5 h-3.5" active />
            Sorotan Mingguan
          </span>
          <span className="px-2 py-0.5 rounded-full bg-slate-950 text-[#c8f542] text-[10px]">
            Aktif
          </span>
        </div>
        <div className="font-extrabold text-sm">
          Orely Curiosity Onboarding
        </div>
        <p className="text-xs text-slate-900/85 mt-0.5">
          Menyatukan tipografi tegas, ilustrasi ceria, dan alur tanya-jawab
          intuitif.
        </p>
      </motion.div>
    </div>
  );
};
