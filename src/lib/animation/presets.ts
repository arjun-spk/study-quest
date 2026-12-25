import type { Transition, Variants } from "framer-motion";

/**
 * Study Quest — Motion Design System Presets
 *
 * Ownership rule (no simultaneous transform conflicts):
 * - Framer Motion: React component transitions, reveals, layout animations, hover/tap, accordions, counters.
 * - GSAP + ScrollTrigger: Coordinated timelines, scrubbed storytelling, pinned sections.
 * - Lenis: Smooth document scrolling (automatically disabled for reduced-motion users).
 */

export const MOTION_DURATION = {
  /** Micro-interactions: buttons, icons, focus rings (150–250ms) */
  micro: 0.2,
  /** Standard UI transitions: dropdowns, tabs, form feedback (250–450ms) */
  standard: 0.36,
  /** Section & card scroll reveals (500–800ms) */
  reveal: 0.72,
  /** Coordinated hero entrance sequences (800–1500ms) */
  hero: 1.0,
} as const;

export const MOTION_EASE = {
  /** Refined deceleration for UI entrances */
  outExpo: [0.16, 1, 0.3, 1] as const,
  /** Balanced ease for drawers, modals, and layout transitions */
  inOutQuart: [0.76, 0, 0.24, 1] as const,
  /** Crisp standard curve */
  standard: [0.22, 1, 0.36, 1] as const,
} as const;

export const MOTION_SPRING = {
  soft: { type: "spring", stiffness: 260, damping: 28, mass: 0.9 } satisfies Transition,
  snappy: { type: "spring", stiffness: 420, damping: 32, mass: 0.7 } satisfies Transition,
} as const;

export const DEFAULT_VIEWPORT = {
  once: true,
  amount: "some" as const,
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: MOTION_DURATION.reveal, ease: MOTION_EASE.standard },
  },
  exit: {
    opacity: 0,
    transition: { duration: MOTION_DURATION.micro, ease: MOTION_EASE.standard },
  },
};

export const slideUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: MOTION_DURATION.reveal, ease: MOTION_EASE.outExpo },
  },
  exit: {
    opacity: 0,
    y: 12,
    transition: { duration: MOTION_DURATION.micro, ease: MOTION_EASE.standard },
  },
};

export const slideDown: Variants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: MOTION_DURATION.reveal, ease: MOTION_EASE.outExpo },
  },
  exit: {
    opacity: 0,
    y: -12,
    transition: { duration: MOTION_DURATION.micro, ease: MOTION_EASE.standard },
  },
};

export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -28 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: MOTION_DURATION.reveal, ease: MOTION_EASE.outExpo },
  },
};

export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 28 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: MOTION_DURATION.reveal, ease: MOTION_EASE.outExpo },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: MOTION_DURATION.reveal, ease: MOTION_EASE.outExpo },
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    transition: { duration: MOTION_DURATION.micro, ease: MOTION_EASE.standard },
  },
};

export const imageReveal: Variants = {
  hidden: { opacity: 0, clipPath: "inset(8% 0% 8% 0% round 12px)", scale: 1.04 },
  visible: {
    opacity: 1,
    clipPath: "inset(0% 0% 0% 0% round 12px)",
    scale: 1,
    transition: { duration: 0.85, ease: MOTION_EASE.outExpo },
  },
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: MOTION_DURATION.reveal * 0.85, ease: MOTION_EASE.outExpo },
  },
};

export const pageTransition: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: MOTION_DURATION.standard, ease: MOTION_EASE.outExpo },
  },
  exit: {
    opacity: 0,
    y: -6,
    transition: { duration: MOTION_DURATION.micro, ease: MOTION_EASE.standard },
  },
};

export const accordionContent: Variants = {
  collapsed: { height: 0, opacity: 0, overflow: "hidden" },
  expanded: {
    height: "auto",
    opacity: 1,
    overflow: "hidden",
    transition: { duration: MOTION_DURATION.standard, ease: MOTION_EASE.outExpo },
  },
};

export const MOTION_VARIANTS = {
  fade: fadeIn,
  up: slideUp,
  down: slideDown,
  left: slideInLeft,
  right: slideInRight,
  scale: scaleIn,
  imageReveal,
} as const;

export type RevealVariant = keyof typeof MOTION_VARIANTS;
