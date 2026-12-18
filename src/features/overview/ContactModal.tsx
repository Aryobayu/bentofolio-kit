import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, X } from "lucide-react";
import { AnimatedSparkleIcon } from "@/components/icons/AnimatedIcons";

interface ContactModalProps {
  open: boolean;
  darkMode: boolean;
  onClose: () => void;
  onCopyEmail: () => void;
  onSendInvite: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({
  open,
  darkMode,
  onClose,
  onCopyEmail,
  onSendInvite,
}) => {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-md rounded-3xl p-6 border shadow-2xl ${
              darkMode
                ? "bg-[#181a24] border-white/15 text-white"
                : "bg-white border-slate-200 text-slate-900"
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-[#c8f542] text-slate-950">
                <AnimatedSparkleIcon className="w-3.5 h-3.5" active />
                Kolaborasi Terbuka
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup modal kontak"
                className="w-8 h-8 rounded-full bg-slate-100 dark:bg-white/10 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <h3 className="text-xl font-extrabold tracking-tight">
              Bangun Produk Berdampak Bersama
            </h3>
            <p
              className={`text-xs sm:text-sm mt-1.5 leading-relaxed ${
                darkMode ? "text-slate-400" : "text-slate-600"
              }`}
            >
              Diskusikan kebutuhan UI/UX, design system, atau prototipe
              interaktif berbasis Framer Motion.
            </p>
            <div className="mt-4 space-y-2.5 text-xs">
              <div
                className={`p-3 rounded-2xl border flex items-center justify-between ${
                  darkMode
                    ? "bg-white/5 border-white/10"
                    : "bg-[#f6f7fc] border-slate-200/70"
                }`}
              >
                <span className="flex items-center gap-2 font-semibold">
                  <Mail className="w-4 h-4 text-[#4b55f6]" />
                  halo@nalastudio.design
                </span>
                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="px-2.5 py-1 rounded-lg bg-[#4b55f6] text-white font-bold cursor-pointer"
                >
                  Salin
                </button>
              </div>
            </div>
            <button
              type="button"
              onClick={onSendInvite}
              className="mt-5 w-full py-3 rounded-2xl bg-[#14151a] text-[#c8f542] font-bold text-xs sm:text-sm hover:opacity-95 transition cursor-pointer"
            >
              Kirim Undangan Diskusi
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
