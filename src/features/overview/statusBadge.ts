import type { ProjectStatus } from "@/data/portfolio";

export const getStatusBadgeStyle = (status: ProjectStatus): string => {
  switch (status) {
    case "Selesai":
      return "bg-[#c8f542] text-slate-950 border-slate-900/20";
    case "Aktif":
      return "bg-[#d9c6ff] text-slate-950 border-slate-900/20";
    case "Studi Kasus":
      return "bg-sky-100 text-sky-900 border-sky-900/15";
  }
};
