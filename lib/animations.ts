// lib/animations.ts
// Shared Framer Motion variants

import { Variants } from "framer-motion";

// ─── Fade In Up ───────────────────────────────────────────
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay,
      ease: [0.19, 1, 0.22, 1],
    },
  }),
};

// ─── Stagger Container ───────────────────────────────────
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

// ─── Stagger Item ─────────────────────────────────────────
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.19, 1, 0.22, 1] },
  },
};

// ─── Text Word Split Variants ────────────────────────────
export const wordReveal: Variants = {
  hidden: { y: "110%" },
  visible: (delay = 0) => ({
    y: "0%",
    transition: {
      duration: 0.8,
      delay,
      ease: [0.19, 1, 0.22, 1],
    },
  }),
};

// ─── Drawer (full-screen menu) ───────────────────────────
export const drawerVariants: Variants = {
  closed: {
    clipPath: "inset(0 0 100% 0)",
    transition: { duration: 0.6, ease: [0.87, 0, 0.13, 1] },
  },
  open: {
    clipPath: "inset(0 0 0% 0)",
    transition: { duration: 0.6, ease: [0.19, 1, 0.22, 1] },
  },
};
