/** Shared Framer Motion physics, curves, and reusable variants. */
export const EASE_EDITORIAL = [0.22, 1, 0.36, 1];
export const EASE_CURTAIN = [0.76, 0, 0.24, 1];

export const DURATION = {
  fast: 0.3,
  base: 0.5,
  slow: 0.62,
  trace: 0.72,
};

export const HERO_TIMING = {
  eyebrowDelay: 0.04,
  eyebrowDuration: 0.34,
  headlineDelay: 0.1,
  headlineDuration: 0.58,
  subheadlineDelay: 0.2,
  subheadlineDuration: 0.44,
  bodyDelay: 0.28,
  bodyDuration: 0.4,
  ctaDelay: 0.34,
  ctaDuration: 0.36,
  ctaStagger: 0.08,
  metaDelay: 0.46,
  metaDuration: 0.34,
  visualDelay: 0.16,
};

export const SPRING_SNAPPY = {
  type: 'spring',
  stiffness: 380,
  damping: 32,
  mass: 0.85,
};

export const SPRING_MAGNETIC = {
  type: 'spring',
  stiffness: 260,
  damping: 20,
  mass: 0.4,
};

export const VIEWPORT_DEFAULT = {
  once: true,
  amount: 0.08,
};

export const revealUp = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.52, ease: EASE_EDITORIAL },
  },
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.095,
      delayChildren: 0.04,
    },
  },
};

export const staggerItem = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE_EDITORIAL },
  },
};

export const pageVariants = {
  initial: { opacity: 0, y: 10 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.26, ease: EASE_EDITORIAL },
  },
  exit: {
    opacity: 0,
    y: -6,
    transition: { duration: 0.14, ease: 'easeIn' },
  },
};
