import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Command as CommandIcon, X, Sun, Moon, Globe, FolderKanban, Compass, Layers, Sparkles, RotateCcw, ArrowRight } from "lucide-react";
import { SITE } from "@/config/site";
import { CASE_STUDIES } from "@/data/portfolio";
import { useHashRoute } from "@/hooks/useHashRoute";
import { useTheme } from "@/hooks/useTheme";
import { copyText } from "@/utils/clipboard";
import { mutedText } from "@/utils/styles";

interface CommandItem {
  id: string;
  label: string;
  description: string;
  shortcut?: string;
  icon: React.ReactNode;
  category: "navigation" | "actions" | "projects" | "settings";
  action: () => void;
  keywords: string[];
}

export const CommandPalette: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const itemsRef = useRef<HTMLDivElement>(null);
  const { navigate } = useHashRoute();
  const { isDark, toggleTheme } = useTheme();

  const allItems: CommandItem[] = [
    {
      id: "nav-overview",
      label: "Ringkasan",
      description: "Dashboard portofolio & dampak desain",
      shortcut: "⌘ 1",
      icon: <FolderKanban className="w-4 h-4" />,
      category: "navigation",
      keywords: ["ringkasan", "dashboard", "overview", "home"],
      action: () => navigate("overview"),
    },
    {
      id: "nav-projects",
      label: "Studi Kasus",
      description: "Katalog proyek terpilih dengan filter & pencarian",
      shortcut: "⌘ 2",
      icon: <FolderKanban className="w-4 h-4" />,
      category: "navigation",
      keywords: ["studi kasus", "proyek", "projects", "karya"],
      action: () => navigate("projects"),
    },
    {
      id: "nav-exploration",
      label: "Eksplorasi & Motion Lab",
      description: "Eksperimen mikro-interaksi & preset spring",
      shortcut: "⌘ 3",
      icon: <Compass className="w-4 h-4" />,
      category: "navigation",
      keywords: ["eksplorasi", "motion lab", "spring", "preset"],
      action: () => navigate("exploration"),
    },
    {
      id: "nav-clients",
      label: "Klien & Dampak",
      description: "Sebaran kolaborasi lintas negara",
      shortcut: "⌘ 4",
      icon: <Globe className="w-4 h-4" />,
      category: "navigation",
      keywords: ["klien", "dampak", "global", "region"],
      action: () => navigate("clients"),
    },
    {
      id: "nav-stack",
      label: "Alat & Motion System",
      description: "Token warna, preset gerak, stack teknologi",
      shortcut: "⌘ 5",
      icon: <Layers className="w-4 h-4" />,
      category: "navigation",
      keywords: ["stack", "alat", "motion", "token", "tech"],
      action: () => navigate("stack"),
    },
    {
      id: "action-theme",
      label: isDark ? "Beralih ke Mode Terang" : "Beralih ke Mode Gelap",
      description: "Toggle tema terang/gelap",
      shortcut: "⌘ ⇧ T",
      icon: isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />,
      category: "actions",
      keywords: ["tema", "theme", "dark", "light", "mode"],
      action: () => toggleTheme(),
    },
    {
      id: "action-contact",
      label: "Ajak Kolaborasi",
      description: "Buka modal kontak & salin email",
      shortcut: "⌘ K",
      icon: <Sparkles className="w-4 h-4" />,
      category: "actions",
      keywords: ["kolaborasi", "kontak", "email", "hire"],
      action: () => {
        setOpen(false);
        window.dispatchEvent(new CustomEvent("bentofolio:open-contact"));
      },
    },
    {
      id: "action-copy-email",
      label: "Salin Email",
      description: "Salin halo@nalastudio.design ke clipboard",
      shortcut: "⌘ ⇧ E",
      icon: <ArrowRight className="w-4 h-4" />,
      category: "actions",
      keywords: ["email", "copy", "salin", "clipboard"],
      action: async () => {
        await copyText(SITE.contact.email);
        setOpen(false);
      },
    },
    {
      id: "action-refresh",
      label: "Muat Ulang Data",
      description: "Refresh halaman untuk mengambil data terbaru",
      shortcut: "⌘ R",
      icon: <RotateCcw className="w-4 h-4" />,
      category: "actions",
      keywords: ["refresh", "reload", "muat ulang"],
      action: () => window.location.reload(),
    },
    ...CASE_STUDIES.map((project) => ({
      id: `project-${project.id}`,
      label: project.title,
      description: `${project.category} • ${project.role} • ${project.impactMetric} ${project.impactLabel}`,
      icon: <FolderKanban className="w-4 h-4" />,
      category: "projects" as const,
      keywords: [project.title.toLowerCase(), project.category.toLowerCase(), project.role.toLowerCase(), ...project.tools.map((t) => t.toLowerCase())],
      action: () => {
        setOpen(false);
        window.dispatchEvent(new CustomEvent("bentofolio:open-project", { detail: project }));
      },
    })),
  ];

  const filteredItems = allItems
    .filter((item) => {
      const q = query.trim().toLowerCase();
      if (!q) return true;
      return (
        item.label.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.keywords.some((k) => k.includes(q)) ||
        item.shortcut?.toLowerCase().includes(q)
      );
    })
    .sort((a, b) => {
      const aMatch = a.label.toLowerCase().startsWith(query.trim().toLowerCase()) ? 0 : 1;
      const bMatch = b.label.toLowerCase().startsWith(query.trim().toLowerCase()) ? 0 : 1;
      return aMatch - bMatch;
    });

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
        setQuery("");
        setSelectedIndex(0);
      }
      if (event.key === "Escape") {
        setOpen(false);
        setQuery("");
        setSelectedIndex(0);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setSelectedIndex(0);
    }
  }, [open]);

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setSelectedIndex((prev) => Math.min(prev + 1, filteredItems.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setSelectedIndex((prev) => Math.max(prev - 1, 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      const item = filteredItems[selectedIndex];
      if (item) {
        item.action();
      }
    }
  };

  const categoryLabels: Record<CommandItem["category"], string> = {
    navigation: "Navigasi",
    actions: "Aksi Cepat",
    projects: "Studi Kasus",
    settings: "Pengaturan",
  };

  const categoryOrder: CommandItem["category"][] = [
    "navigation",
    "actions",
    "projects",
    "settings",
  ];

  if (!open) return null;

  if (typeof document === "undefined") return null;

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-16 px-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.15 }}
        onClick={() => setOpen(false)}
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
      />
      <motion.div
        initial={{ opacity: 0, y: -20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -10, scale: 0.96 }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-2xl rounded-3xl border shadow-2xl overflow-hidden ${
          isDark
            ? "bg-[#181a24] border-white/15"
            : "bg-white border-slate-200"
        }`}
      >
        <div className="p-4 border-b" style={{ borderColor: isDark ? "rgba(255,255,255,0.1)" : "rgba(15,23,42,0.06)" }}>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSelectedIndex(0);
              }}
              onKeyDown={handleKeyDown}
              placeholder="Ketik perintah atau cari..."
              aria-label="Command palette"
              className={`w-full pl-10 pr-10 py-3 rounded-xl text-sm outline-none transition ${
                isDark
                  ? "bg-white/5 border-white/10 text-white placeholder:text-slate-500"
                  : "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400"
              }`}
            />
            <kbd className="absolute right-3 top-1/2 -translate-y-1/2 px-2 py-0.5 rounded text-[10px] font-mono text-slate-400 bg-slate-100 dark:bg-white/10">
              ⌘K
            </kbd>
          </div>
        </div>

        <AnimatePresence mode="popLayout">
          {filteredItems.length > 0 ? (
            <div ref={itemsRef} className="max-h-96 overflow-y-auto p-2">
              {categoryOrder.map((cat) => {
                const catItems = filteredItems.filter((i) => i.category === cat);
                if (catItems.length === 0) return null;
                return (
                  <div key={cat} className="space-y-1">
                    <div className={`px-3 py-2 text-[10px] font-bold tracking-widest uppercase ${mutedText(isDark)}`}>
                      {categoryLabels[cat]}
                    </div>
                    {catItems.map((item, _idx) => {
                      const globalIdx = filteredItems.indexOf(item);
                      const isSelected = globalIdx === selectedIndex;
                      return (
                        <motion.button
                          key={item.id}
                          type="button"
                          onClick={() => item.action()}
                          onMouseEnter={() => setSelectedIndex(globalIdx)}
                          layout
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 10 }}
                          transition={{ duration: 0.12 }}
                          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition ${
                            isSelected
                              ? isDark
                                ? "bg-[#4b55f6]/20 text-white"
                                : "bg-[#4b55f6]/10 text-[#4b55f6]"
                              : isDark
                              ? "text-slate-300 hover:bg-white/5"
                              : "text-slate-700 hover:bg-slate-50"
                          }`}
                        >
                          <span className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                            isSelected
                              ? "bg-[#4b55f6] text-white"
                              : isDark
                              ? "bg-white/5 text-slate-400"
                              : "bg-slate-100 text-slate-600"
                          }`}>
                            {item.icon}
                          </span>
                          <div className="flex-1 min-w-0">
                            <div className="font-semibold truncate">{item.label}</div>
                            <div className={`text-xs mt-0.5 truncate ${mutedText(isDark)}`}>
                              {item.description}
                            </div>
                          </div>
                          {item.shortcut && (
                            <kbd className={`px-2 py-0.5 rounded text-[10px] font-mono shrink-0 ${mutedText(isDark)} bg-slate-100 dark:bg-white/10`}>
                              {item.shortcut}
                            </kbd>
                          )}
                        </motion.button>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="p-8 text-center">
              <X className="w-10 h-10 mx-auto mb-3 text-slate-400" />
              <p className="font-medium">Tidak ada perintah cocok</p>
              <p className={`text-xs mt-1 ${mutedText(isDark)}`}>
                Coba kata kunci lain atau tekan Escape untuk menutup
              </p>
            </div>
          )}
        </AnimatePresence>

        <div className="p-3 border-t flex items-center justify-between gap-2 text-[10px]" style={{ borderColor: isDark ? "rgba(255,255,255,0.1)" : "rgba(15,23,42,0.06)" }}>
          <div className="flex items-center gap-2">
            <CommandIcon className="w-3.5 h-3.5" />
            <span>Command Palette</span>
            <span className="px-1.5 py-0.5 rounded bg-[#d9c6ff] text-slate-950 font-bold">
              {SITE.brand.edition}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <kbd className="px-1.5 py-0.5 rounded text-slate-400 bg-slate-100 dark:bg-white/10">↑↓</kbd>
            <span className={mutedText(isDark)}>Navigasi</span>
            <kbd className="px-1.5 py-0.5 rounded text-slate-400 bg-slate-100 dark:bg-white/10">Enter</kbd>
            <span className={mutedText(isDark)}>Jalankan</span>
            <kbd className="px-1.5 py-0.5 rounded text-slate-400 bg-slate-100 dark:bg-white/10">Esc</kbd>
            <span className={mutedText(isDark)}>Tutup</span>
          </div>
        </div>
      </motion.div>
    </div>,
    document.body
  );
};