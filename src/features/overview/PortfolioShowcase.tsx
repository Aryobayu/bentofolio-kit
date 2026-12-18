import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { OverviewView } from "./OverviewView";
import { ProjectsView } from "./ProjectsView";
import { ExplorationView } from "./ExplorationView";
import { ClientsView } from "./ClientsView";
import { StackView } from "./StackView";
import { useHashRoute } from "@/hooks/useHashRoute";
import { useTheme } from "@/hooks/useTheme";
import { CommandPalette } from "@/components/ui/CommandPalette";

const VIEW_COMPONENTS: Record<string, React.FC> = {
  overview: OverviewView,
  projects: ProjectsView,
  exploration: ExplorationView,
  clients: ClientsView,
  stack: StackView,
};

export const PortfolioShowcase: React.FC = () => {
  const { route } = useHashRoute();
  const { isDark } = useTheme();
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOpenContact = () => {
      setToastMessage("Buka modal kontak dari command palette");
    };
    const handleOpenProject = (event: CustomEvent) => {
      setToastMessage(`Buka proyek: ${event.detail?.title || "proyek"}`);
    };
    const handleToast = (event: CustomEvent) => {
      if (event.detail?.message) {
        setToastMessage(event.detail.message);
      }
    };
    window.addEventListener("bentofolio:open-contact", handleOpenContact as EventListener);
    window.addEventListener("bentofolio:open-project", handleOpenProject as EventListener);
    window.addEventListener("bentofolio:toast", handleToast as EventListener);
    return () => {
      window.removeEventListener("bentofolio:open-contact", handleOpenContact as EventListener);
      window.removeEventListener("bentofolio:open-project", handleOpenProject as EventListener);
      window.removeEventListener("bentofolio:toast", handleToast as EventListener);
    };
  }, []);

  const CurrentView = VIEW_COMPONENTS[route];

  return (
    <div
      ref={containerRef}
      className={`min-h-screen w-full transition-colors duration-300 ${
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
      <CurrentView />

      <CommandPalette />

      <AnimatePresence>
        {toastMessage && (
          <motion.div
            key="toast"
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-4 right-4 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-[#14151a] text-white text-xs sm:text-sm font-medium shadow-xl border border-white/15"
          >
            <Sparkles className="w-4 h-4 text-[#c8f542]" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};