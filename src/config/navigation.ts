import { ROUTES, type RouteId } from "@/hooks/useHashRoute";
import { SITE } from "./site";

export type NavGroup = "MENU" | "EKSPLORASI" | "STACK";
export type NavIconKey = "grid" | "folder" | "compass" | "globe" | "layers";

export interface ViewMeta {
  id: RouteId;
  label: string;
  dockLabel: string;
  group: NavGroup;
  title: string;
  subtitle: string;
  badge: string;
  icon: NavIconKey;
  inDock: boolean;
  dockDot?: string;
}

export { type RouteId } from "@/hooks/useHashRoute";

export const NAV_GROUPS: NavGroup[] = ["MENU", "EKSPLORASI", "STACK"];

export const VIEW_META: Record<RouteId, ViewMeta> = {
  overview: {
    id: "overview",
    label: "Ringkasan",
    dockLabel: "Ringkasan",
    group: "MENU",
    title: "Portofolio & Dampak Desain",
    subtitle: `${SITE.brand.updatedAt} • ${SITE.brand.location}`,
    badge: SITE.brand.edition,
    icon: "grid",
    inDock: true,
    dockDot: "bg-[#4b55f6]",
  },
  projects: {
    id: "projects",
    label: "Studi Kasus",
    dockLabel: "Karya",
    group: "MENU",
    title: "Karya & Studi Kasus",
    subtitle: "Katalog proyek terpilih • cari, filter, dan buka detail",
    badge: "Proyek",
    icon: "folder",
    inDock: true,
    dockDot: "bg-[#c8f542]",
  },
  exploration: {
    id: "exploration",
    label: "Eksplorasi",
    dockLabel: "Eksplorasi",
    group: "EKSPLORASI",
    title: "Eksplorasi & Motion Lab",
    subtitle: "Eksperimen mikro-interaksi, preset spring, dan catatan proses kreatif",
    badge: "Interaktif",
    icon: "compass",
    inDock: true,
    dockDot: "bg-[#d9c6ff]",
  },
  clients: {
    id: "clients",
    label: "Klien & Dampak",
    dockLabel: "Klien",
    group: "EKSPLORASI",
    title: "Klien & Dampak",
    subtitle: "Sebaran kolaborasi lintas negara dan dampak yang terukur",
    badge: "Global",
    icon: "globe",
    inDock: false,
  },
  stack: {
    id: "stack",
    label: "Alat & Motion",
    dockLabel: "Stack",
    group: "STACK",
    title: "Alat & Motion System",
    subtitle: "Token warna, preset gerak, dan teknologi di balik dashboard ini",
    badge: "Starter Kit",
    icon: "layers",
    inDock: true,
    dockDot: "bg-sky-400",
  },
};

export const NAV_ITEMS: ViewMeta[] = ROUTES.map((id) => VIEW_META[id]);

export const DOCK_TABS: ViewMeta[] = NAV_ITEMS.filter((item) => item.inDock);
