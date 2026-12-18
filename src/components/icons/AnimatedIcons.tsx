import React from "react";
import { motion } from "framer-motion";
import type { MotionProps } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export interface AnimatedIconProps {
  className?: string;
  active?: boolean;
}

/**
 * Framer Motion 11 mempersempit tipe `pathLength` menjadi `CustomValueType`
 * padahal runtime menerima angka biasa untuk animasi gambar SVG. Helper ini
 * menjaga nilai runtime identik dengan Dashboard1.html tanpa mengubah
 * perilaku animasi.
 */
const drawAnimation = (
  from: number
): Pick<MotionProps, "initial" | "animate"> =>
  ({
    initial: { pathLength: from },
    animate: { pathLength: 1 },
  } as unknown as Pick<MotionProps, "initial" | "animate">);

export const AnimatedSparkleIcon: React.FC<AnimatedIconProps> = ({
  className = "w-5 h-5",
  active = false,
}) => {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      initial={false}
      animate={
        active
          ? { rotate: [0, 18, -10, 0], scale: [1, 1.15, 1] }
          : { rotate: 0, scale: 1 }
      }
      whileHover={{ rotate: 90, scale: 1.18 }}
      transition={{ type: "spring", stiffness: 360, damping: 18 }}
      aria-hidden="true"
    >
      <motion.path
        d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        {...drawAnimation(0.7)}
        transition={{ duration: 0.6, ease: "easeOut" }}
      />
    </motion.svg>
  );
};

export const AnimatedCompassIcon: React.FC<AnimatedIconProps> = ({
  className = "w-5 h-5",
  active = false,
}) => {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      whileHover={{ scale: 1.1 }}
      transition={{ type: "spring", stiffness: 350, damping: 20 }}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
      <motion.path
        d="M15.5 8.5L13.6 13.6L8.5 15.5L10.4 10.4L15.5 8.5Z"
        fill="currentColor"
        animate={active ? { rotate: [0, 25, -15, 10, 0] } : { rotate: 0 }}
        transition={{
          duration: 1.4,
          repeat: active ? Infinity : 0,
          repeatDelay: 2.5,
        }}
        style={{ originX: "12px", originY: "12px" }}
      />
    </motion.svg>
  );
};

export const AnimatedLayersIcon: React.FC<AnimatedIconProps> = ({
  className = "w-5 h-5",
  active = false,
}) => {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      whileHover="hover"
      animate={active ? "active" : "rest"}
      aria-hidden="true"
    >
      <motion.path
        d="M12 3L3 8L12 13L21 8L12 3Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
        variants={{
          rest: { y: 0 },
          active: { y: -1.5 },
          hover: { y: -2.5 },
        }}
        transition={{ type: "spring", stiffness: 400, damping: 22 }}
      />
      <motion.path
        d="M3 12.5L12 17.5L21 12.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        variants={{
          rest: { y: 0 },
          active: { y: 0 },
          hover: { y: 0.5 },
        }}
      />
      <motion.path
        d="M3 17L12 22L21 17"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        variants={{
          rest: { y: 0 },
          active: { y: 1.5 },
          hover: { y: 3 },
        }}
        transition={{ type: "spring", stiffness: 400, damping: 22 }}
      />
    </motion.svg>
  );
};

export const AnimatedPulseChartIcon: React.FC<AnimatedIconProps> = ({
  className = "w-5 h-5",
  active = false,
}) => {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      whileHover={{ scale: 1.08 }}
      aria-hidden="true"
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="4"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <motion.path
        d="M7 15L10.5 11L13.5 13.5L17 8.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...drawAnimation(0.6)}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />
      <motion.circle
        cx="17"
        cy="8.5"
        r="2"
        fill="currentColor"
        animate={
          active
            ? { scale: [1, 1.4, 1], opacity: [1, 0.7, 1] }
            : { scale: 1 }
        }
        transition={{ duration: 1.6, repeat: Infinity }}
      />
    </motion.svg>
  );
};

interface AnimatedArrowIconProps {
  className?: string;
}

export const AnimatedArrowIcon: React.FC<AnimatedArrowIconProps> = ({
  className = "w-4 h-4",
}) => {
  return (
    <motion.span
      className={`inline-flex items-center justify-center ${className}`}
      whileHover={{ x: 2, y: -2 }}
      transition={{ type: "spring", stiffness: 450, damping: 20 }}
    >
      <ArrowUpRight className="w-full h-full" />
    </motion.span>
  );
};

export const AnimatedBoltIcon: React.FC<AnimatedIconProps> = ({
  className = "w-5 h-5",
  active = true,
}) => {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      animate={
        active ? { scale: [1, 1.08, 1], rotate: [0, -4, 4, 0] } : { scale: 1 }
      }
      transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
      aria-hidden="true"
    >
      <path
        d="M13 2L4 14H12L11 22L20 10H12L13 2Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </motion.svg>
  );
};
