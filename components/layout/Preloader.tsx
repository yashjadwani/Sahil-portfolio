"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { profile } from "@/lib/data/profile";

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(false);
      return;
    }

    document.body.style.overflow = "hidden";

    const duration = 1350;
    const start = performance.now();
    let frameId: number;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Ease-out cubic progression
      const eased = 1 - Math.pow(1 - t, 3);
      const value = Math.round(eased * 100);
      setProgress(value);

      if (t < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          (window as unknown as { __sjPreloaderDone?: boolean }).__sjPreloaderDone = true;
          setVisible(false);
          document.body.style.overflow = "";
          window.dispatchEvent(new Event("sj-preloader-done"));
        }, 180);
      }
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{
            clipPath: "inset(0 0 100% 0)",
            transition: { duration: 0.7, ease: [0.87, 0, 0.13, 1] },
          }}
          className="fixed inset-0 z-[100] bg-canvas flex flex-col justify-between p-6 md:p-10 pointer-events-auto"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between text-xs font-mono text-muted">
            <span className="text-accent tracking-widest uppercase">
              {profile.name}
            </span>
            <span className="tracking-widest uppercase">{profile.title}</span>
          </div>

          {/* Center Emblem Animation */}
          <div className="flex flex-col items-center justify-center gap-6">
            <div className="relative flex items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="w-24 h-24 rounded-full border border-dashed border-accent/40"
              />
              <motion.div
                initial={{ scale: 0.75, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.45, ease: [0.19, 1, 0.22, 1] }}
                className="absolute w-16 h-16 rounded-full bg-accent flex items-center justify-center"
              >
                <span className="font-display font-bold text-accent-ink text-xl tracking-tight">
                  {profile.initials}
                </span>
              </motion.div>
            </div>

            <div className="text-center space-y-1.5 overflow-hidden">
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="font-display font-bold text-lg md:text-xl text-ink tracking-tight"
              >
                Designing Digital Experiences
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="font-mono text-[11px] text-secondary tracking-widest uppercase"
              >
                UI/UX · Systems · Motion
              </motion.p>
            </div>
          </div>

          {/* Bottom Progress Counter */}
          <div className="space-y-3">
            <div className="flex items-end justify-between">
              <span className="text-xs font-mono text-muted uppercase tracking-widest">
                Loading Portfolio
              </span>
              <span className="font-display font-bold text-4xl md:text-5xl text-ink tabular-nums">
                {String(progress).padStart(2, "0")}%
              </span>
            </div>
            <div className="h-[2px] w-full bg-line overflow-hidden rounded-full">
              <div
                className="h-full bg-accent transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
