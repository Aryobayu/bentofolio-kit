import React from "react";
import { motion } from "framer-motion";
import { REGION_DISTRIBUTION } from "@/data/portfolio";

interface ClientReachPanelProps {
  darkMode: boolean;
}

export const ClientReachPanel: React.FC<ClientReachPanelProps> = ({
  darkMode,
}) => {
  return (
    <div
      className={`rounded-3xl p-5 sm:p-6 border ${
        darkMode
          ? "bg-[#1b1d26] border-white/10"
          : "bg-white border-slate-200/70 shadow-[0_8px_30px_rgb(75,85,246,0.04)]"
      }`}
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-bold tracking-tight">
            Jangkauan Klien
          </h3>
          <p
            className={`text-xs mt-0.5 ${
              darkMode ? "text-slate-400" : "text-slate-500"
            }`}
          >
            Kolaborasi produk lintas negara
          </p>
        </div>
        <span className="px-2.5 py-1 rounded-xl text-xs font-semibold bg-[#f4f5fa] dark:bg-white/10">
          Global
        </span>
      </div>
      <div className="space-y-3.5">
        {REGION_DISTRIBUTION.map((reg) => (
          <div key={reg.country} className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="flex items-center gap-2">
                <span className="text-base leading-none">{reg.flag}</span>
                <span>{reg.country}</span>
              </span>
              <span
                className={darkMode ? "text-slate-300" : "text-slate-700 font-bold"}
              >
                {reg.projects} proyek
              </span>
            </div>
            <div
              className={`h-2 w-full rounded-full overflow-hidden ${
                darkMode ? "bg-white/10" : "bg-slate-100"
              }`}
            >
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${reg.share}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className={`h-full rounded-full ${reg.barColor}`}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
