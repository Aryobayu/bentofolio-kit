import type { Transition } from "framer-motion";

export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;

export const SPRING_TACTILE: Transition = {
  type: "spring",
  stiffness: 420,
  damping: 30,
  mass: 0.8,
};

export const SPRING_FLOATING: Transition = {
  type: "spring",
  stiffness: 220,
  damping: 22,
};

export const TRANSITION_SMOOTH: Transition = {
  duration: 0.36,
  ease: MOTION_EASE,
};
