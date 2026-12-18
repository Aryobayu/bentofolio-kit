import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { AnimatedSparkleIcon } from "@/components/icons/AnimatedIcons";
import {
  TIMEFRAME_OPTIONS,
  type ImpactDataPoint,
  type Timeframe,
} from "@/data/portfolio";

interface ImpactBarChartProps {
  data: ImpactDataPoint[];
  timeframe: Timeframe;
  onTimeframeChange: (timeframe: Timeframe) => void;
  darkMode: boolean;
}

export const ImpactBarChart: React.FC<ImpactBarChartProps> = ({
  data,
  timeframe,
  onTimeframeChange,
  darkMode,
}) => {
  const [hoveredIdx, setHoveredIdx] = useState(3);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const activePoint =
    hoveredIdx !== null && data[hoveredIdx]
      ? data[hoveredIdx]
      : data[Math.min(2, data.length - 1)];

  return (
    <div
      className={`rounded-3xl p-5 sm:p-6 border transition-colors ${
        darkMode
          ? "bg-[#1b1d26] border-white/10 text-white"
          : "bg-white border-slate-200/70 text-slate-900 shadow-[0_8px_30px_rgb(75,85,246,0.04)]"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base sm:text-lg font-bold tracking-tight">
              Dampak &amp; Iterasi Produk
            </h3>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#c8f542] text-slate-950 border border-slate-900/15">
              <AnimatedSparkleIcon className="w-3 h-3" active />
              Live Metric
            </span>
          </div>
          <p
            className={`text-xs mt-0.5 ${
              darkMode ? "text-slate-400" : "text-slate-500"
            }`}
          >
            Lacak skor dampak desain &amp; peningkatan engagement per periode
          </p>
        </div>
        <div className="relative">
          <button
            type="button"
            onClick={() => setDropdownOpen((prev) => !prev)}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
              darkMode
                ? "bg-white/5 border-white/10 text-slate-200 hover:bg-white/10"
                : "bg-[#f6f7fb] border-slate-200/80 text-slate-700 hover:bg-slate-100"
            }`}
          >
            <span>{timeframe}</span>
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
          <AnimatePresence>
            {dropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.96 }}
                transition={{ duration: 0.16 }}
                className={`absolute right-0 mt-1.5 w-36 rounded-2xl border p-1 z-20 shadow-lg ${
                  darkMode
                    ? "bg-[#232632] border-white/10 text-slate-200"
                    : "bg-white border-slate-200 text-slate-800"
                }`}
              >
                {TIMEFRAME_OPTIONS.map((tf) => (
                  <button
                    key={tf}
                    type="button"
                    onClick={() => {
                      onTimeframeChange(tf);
                      setDropdownOpen(false);
                      setHoveredIdx(0);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium transition cursor-pointer ${
                      timeframe === tf
                        ? "bg-[#4b55f6] text-white"
                        : darkMode
                        ? "hover:bg-white/10"
                        : "hover:bg-slate-100"
                    }`}
                  >
                    {tf}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-4 text-xs font-medium">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
            <span className={darkMode ? "text-slate-300" : "text-slate-600"}>
              Skor Dampak
            </span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#4b55f6]" />
            <span className={darkMode ? "text-slate-300" : "text-slate-600"}>
              Kenaikan Retensi
            </span>
          </span>
        </div>
        {activePoint && (
          <motion.div
            key={activePoint.month}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-3 px-3.5 py-2 rounded-2xl bg-[#14151a] text-white text-xs shadow-md border border-white/10"
          >
            <span className="flex items-center gap-1.5 font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#c8f542]" />
              {activePoint.impactScore} Poin
            </span>
            <span className="text-white/30">|</span>
            <span className="flex items-center gap-1.5 text-indigo-200 font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#4b55f6]" />+
              {activePoint.engagementLift}% Retensi
            </span>
          </motion.div>
        )}
      </div>

      <div className="grid grid-cols-[2.25rem_1fr] gap-2 items-end">
        <div
          className={`h-44 flex flex-col justify-between text-[11px] font-medium pb-6 ${
            darkMode ? "text-slate-500" : "text-slate-400"
          }`}
        >
          <span>100</span>
          <span>75</span>
          <span>50</span>
          <span>25</span>
          <span>0</span>
        </div>
        <div className="relative h-44 flex items-end justify-between gap-2 sm:gap-3 pt-2 border-b border-dashed border-slate-200 dark:border-white/10 pb-6">
          {data.map((item, idx) => {
            const isSelected = hoveredIdx === idx;
            return (
              <div
                key={item.month}
                onMouseEnter={() => setHoveredIdx(idx)}
                onClick={() => setHoveredIdx(idx)}
                className="flex-1 flex flex-col items-center h-full justify-end group cursor-pointer"
              >
                <div className="w-full max-w-[44px] h-full flex items-end justify-center gap-1">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${Math.min(100, item.impactScore)}%` }}
                    transition={{
                      type: "spring",
                      stiffness: 220,
                      damping: 24,
                      delay: idx * 0.04,
                    }}
                    className={`w-2.5 sm:w-3.5 rounded-t-full transition-colors ${
                      isSelected
                        ? "bg-[#d9c6ff]"
                        : darkMode
                        ? "bg-slate-700 group-hover:bg-slate-600"
                        : "bg-slate-200 group-hover:bg-slate-300"
                    }`}
                  />
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{
                      height: `${Math.min(100, item.engagementLift * 1.9)}%`,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 220,
                      damping: 24,
                      delay: idx * 0.04 + 0.06,
                    }}
                    className={`w-2.5 sm:w-3.5 rounded-t-full transition-colors ${
                      isSelected
                        ? "bg-[#4b55f6] ring-2 ring-[#c8f542]/80"
                        : "bg-[#4b55f6]/80 group-hover:bg-[#4b55f6]"
                    }`}
                  />
                </div>
                <span
                  className={`mt-2 text-[11px] font-medium transition-colors ${
                    isSelected
                      ? "text-[#4b55f6] dark:text-[#c8f542] font-bold"
                      : darkMode
                      ? "text-slate-400"
                      : "text-slate-500"
                  }`}
                >
                  {item.month}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
