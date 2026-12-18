import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import {
  AnimatePresence,
  motion,
  type TargetAndTransition,
  type Transition,
} from "framer-motion";

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "textarea:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(", ");

export interface ModalShellProps {
  open: boolean;
  onClose: () => void;
  ariaLabel: string;
  children: React.ReactNode;
  panelClassName: string;
  overlayClassName?: string;
  initialFocusRef?: React.RefObject<HTMLElement>;
  panelInitial?: TargetAndTransition;
  panelAnimate?: TargetAndTransition;
  panelExit?: TargetAndTransition;
  panelTransition?: Transition;
}

const DEFAULT_INITIAL: TargetAndTransition = { opacity: 0, scale: 0.95, y: 16 };
const DEFAULT_ANIMATE: TargetAndTransition = { opacity: 1, scale: 1, y: 0 };
const DEFAULT_EXIT: TargetAndTransition = { opacity: 0, scale: 0.95, y: 16 };

/**
 * Overlay modal terpusat (portal) dengan focus trap, tombol Escape,
 * penguncian scroll body, dan pengembalian fokus ke elemen pemicu.
 */
export const ModalShell: React.FC<ModalShellProps> = ({
  open,
  onClose,
  ariaLabel,
  children,
  panelClassName,
  overlayClassName = "items-center",
  initialFocusRef,
  panelInitial = DEFAULT_INITIAL,
  panelAnimate = DEFAULT_ANIMATE,
  panelExit = DEFAULT_EXIT,
  panelTransition,
}) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;

    lastFocusedRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      const target = initialFocusRef?.current ?? panelRef.current;
      target?.focus({ preventScroll: true });
    }, 30);

    const handleDocumentKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
      }
    };
    document.addEventListener("keydown", handleDocumentKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleDocumentKeyDown);
      document.body.style.overflow = previousOverflow;
      lastFocusedRef.current?.focus?.({ preventScroll: true });
    };
  }, [open, initialFocusRef]);

  const handleTabTrap = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab") return;
    const root = panelRef.current;
    if (!root) return;

    const focusable = Array.from(
      root.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
    );
    if (focusable.length === 0) {
      event.preventDefault();
      root.focus();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;

    if (event.shiftKey) {
      if (active === first || active === root) {
        event.preventDefault();
        last.focus();
      }
    } else if (active === last) {
      event.preventDefault();
      first.focus();
    }
  };

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
          onKeyDown={handleTabTrap}
          className={`fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex justify-center p-4 ${overlayClassName}`}
        >
          <motion.div
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label={ariaLabel}
            initial={panelInitial}
            animate={panelAnimate}
            exit={panelExit}
            transition={panelTransition}
            className={`${panelClassName} outline-none`}
          >
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};
