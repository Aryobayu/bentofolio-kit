import React, { useState } from "react";
import { motion } from "framer-motion";
import { SKILL_BREAKDOWN } from "@/data/portfolio";

interface SkillRadialCardProps {
  darkMode: boolean;
}

const RINGS = [
  { r: 62, strokeWidth: 9, color: "#4b55f6", pct: 0.78 },
  { r: 48, strokeWidth: 9, color: "#ef4444", pct: 0.56 },
  { r: 34, strokeWidth: 9, color: "#c8f542", pct: 0.68 },
] as const;

export const SkillRadialCard: React.FC<SkillRadialCardProps> = ({
  darkMode,
}) => {
  const [activeSkillIdx, setActiveSkillIdx] = useState(0);
  const current = SKILL_BREAKDOWN[activeSkillIdx] || SKILL_BREAKDOWN[0];

  return (
    <div
      className={`rounded-3xl p-5 sm:p-6 border transition-colors ${
        darkMode
          ? "bg-[#1b1d26] border-white/10 text-white"
          : "bg-white border-slate-200/70 text-slate-900 shadow-[0_8px_30px_rgb(75,85,246,0.04)]"
      }`}
    >
      <div className="flex items-start justify-between gap-2 mb-4">
        <div>
          <h3 className="text-base sm:text-lg font-bold tracking-tight">
            Statistik Keahlian
          </h3>
          <p
            className={`text-xs mt-0.5 ${
              darkMode ? "text-slate-400" : "text-slate-500"
            }`}
          >
            Distribusi fokus desain &amp; teknologi kreatif
          </p>
        </div>
        <span className="px-3 py-1 rounded-xl text-xs font-semibold bg-[#f4f5fa] dark:bg-white/10 text-slate-700 dark:text-slate-200">
          2026
        </span>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-4 mb-5">
        <div className="relative w-36 h-36 shrink-0 flex items-center justify-center">
          <svg viewBox="0 0 150 150" className="w-full h-full -rotate-90">
            {RINGS.map((ring, idx) => {
              const circumference = 2 * Math.PI * ring.r;
              const isHighlighted = activeSkillIdx === idx;
              return (
                <g key={ring.r}>
                  <circle
                    cx="75"
                    cy="75"
                    r={ring.r}
                    fill="none"
                    stroke={darkMode ? "rgba(255,255,255,0.08)" : "#eef0f7"}
                    strokeWidth={ring.strokeWidth}
                  />
                  <motion.circle
                    cx="75"
                    cy="75"
                    r={ring.r}
                    fill="none"
                    stroke={ring.color}
                    strokeWidth={
                      isHighlighted ? ring.strokeWidth + 1.5 : ring.strokeWidth
                    }
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    initial={{ strokeDashoffset: circumference }}
                    animate={{
                      strokeDashoffset: circumference * (1 - ring.pct),
                      opacity: isHighlighted ? 1 : 0.72,
                    }}
                    transition={{
                      duration: 0.9,
                      ease: "easeOut",
                      delay: idx * 0.12,
                    }}
                    className="cursor-pointer"
                    onClick={() => setActiveSkillIdx(idx)}
                  />
                </g>
              );
            })}
          </svg>
        </div>
        <div className="flex-1 text-center sm:text-left">
          <div className="text-3xl font-extrabold tracking-tight">
            {current.percentage}%
          </div>
          <div
            className={`text-xs mt-0.5 ${
              darkMode ? "text-slate-400" : "text-slate-500"
            }`}
          >
            {current.name}
          </div>
          <span
            className={`inline-block mt-2 px-2.5 py-0.5 rounded-full text-xs font-bold ${current.badgeBg}`}
          >
            {current.delta}
          </span>
        </div>
      </div>

      <div className="space-y-2.5">
        {SKILL_BREAKDOWN.map((item, idx) => {
          const active = activeSkillIdx === idx;
          return (
            <button
              key={item.name}
              type="button"
              onClick={() => setActiveSkillIdx(idx)}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-2xl text-left transition cursor-pointer ${
                active
                  ? darkMode
                    ? "bg-white/10 ring-1 ring-white/15"
                    : "bg-[#f6f7fb] ring-1 ring-[#4b55f6]/20"
                  : darkMode
                  ? "hover:bg-white/5"
                  : "hover:bg-slate-50"
              }`}
            >
              <span className="text-xs sm:text-sm font-semibold truncate pr-2">
                {item.name}
              </span>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs sm:text-sm font-bold">
                  {item.percentage}%
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${item.badgeBg}`}
                >
                  {item.delta}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
