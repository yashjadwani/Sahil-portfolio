"use client";
import { motion } from "framer-motion";
import SplitText from "@/components/ui/SplitText";
import { projects } from "@/lib/data/projects";

export default function WorkHero() {
  return (
    <div className="relative mb-10 md:mb-14 pb-10 overflow-hidden">
      {/* Subtle Ambient Spotlight */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
        className="pointer-events-none -top-28 left-1/4 absolute w-[520px] h-[280px] rounded-full bg-accent/[0.05] blur-[120px]"
      />

      <motion.p
        initial={{ opacity: 0, x: -18 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
        className="text-accent font-mono text-xs tracking-widest uppercase mb-5 flex items-center gap-2.5"
      >
        <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
        Portfolio Archive
      </motion.p>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <h1 className="font-display font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[6.25rem] text-ink leading-[0.92] tracking-tight">
          <SplitText text="Selected" />{" "}
          <motion.span
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.19, 1, 0.22, 1] }}
            className="inline-block text-gradient-lime"
          >
            Work.
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.22, ease: [0.19, 1, 0.22, 1] }}
          className="text-secondary text-sm md:text-base font-body leading-relaxed max-w-md md:text-right"
        >
          {projects.length} works across Mobile Apps, Websites, and Web App case studies—crafted from research and flows to high-fidelity interfaces.
        </motion.p>
      </div>

      {/* Animated Sweep Hairline Divider */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.9, delay: 0.25, ease: [0.19, 1, 0.22, 1] }}
        style={{ transformOrigin: "left" }}
        className="mt-10 h-px w-full bg-gradient-to-r from-accent/60 via-line to-transparent"
      />
    </div>
  );
}
