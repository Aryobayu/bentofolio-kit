import React from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { MOTION_EASE, SPRING_FLOATING } from "./presets";

interface MotionRevealProps extends HTMLMotionProps<"div"> {
  delay?: number;
  yOffset?: number;
}

export const MotionReveal: React.FC<MotionRevealProps> = ({
  children,
  delay = 0,
  yOffset = 18,
  className = "",
  ...rest
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.42, delay, ease: MOTION_EASE }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

interface FloatingCardProps extends HTMLMotionProps<"div"> {
  floatAmplitude?: number;
  floatDuration?: number;
}

export const FloatingCard: React.FC<FloatingCardProps> = ({
  children,
  floatAmplitude = 6,
  floatDuration = 4.4,
  className = "",
  ...rest
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 12 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: [0, -floatAmplitude, 0],
      }}
      transition={{
        opacity: { duration: 0.35, ease: MOTION_EASE },
        scale: { duration: 0.35, ease: MOTION_EASE },
        y: {
          duration: floatDuration,
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut",
        },
      }}
      whileHover={{ scale: 1.02, transition: SPRING_FLOATING }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
};
