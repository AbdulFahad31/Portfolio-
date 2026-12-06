import type { Variants } from 'framer-motion';

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const DURATION_FAST = 0.6;
export const DURATION_BASE = 0.72;
export const DURATION_SLOW = 0.85;
export const STAGGER_BASE = 0.09;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.15,
} as const;

export const fadeUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATION_BASE,
      ease: EASE_EDITORIAL,
    },
  },
};

export const staggerContainerVariants = (
  staggerChildren = STAGGER_BASE,
  delayChildren = 0,
): Variants => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren,
      delayChildren,
    },
  },
});

export const lineRevealVariants: Variants = {
  hidden: {
    y: '100%',
    opacity: 0,
  },
  visible: (delay = 0) => ({
    y: '0%',
    opacity: 1,
    transition: {
      duration: DURATION_SLOW,
      delay,
      ease: EASE_EDITORIAL,
    },
  }),
};

export const fadeItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
  },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATION_BASE,
      delay,
      ease: EASE_EDITORIAL,
    },
  }),
};
