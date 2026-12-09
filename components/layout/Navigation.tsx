"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { drawerVariants, staggerItem, staggerContainer } from "@/lib/animations";
import Magnetic from "@/components/ui/Magnetic";
import { profile } from "@/lib/data/profile";

const navLinks = [
  { id: "top", label: "Home" },
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [istTime, setIstTime] = useState("");
  const [activeId, setActiveId] = useState("top");

  useEffect(() => {
    const updateClock = () => {
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
      setIstTime(formatted);
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Scroll spy: mark the section currently occupying the viewport centre.
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((el): el is HTMLElement => el !== null);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleJump = () => setIsOpen(false);

  return (
    <>
      {/* Left Floating Brand Logo */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
        className="fixed top-5 md:top-6 left-6 md:left-10 z-[60]"
      >
        <Magnetic strength={0.2}>
          <a
            href="#top"
            onClick={handleJump}
            className="group inline-flex items-center gap-3 rounded-full bg-surface/85 backdrop-blur-md border border-line hover:border-accent p-1.5 sm:pr-4 transition-colors shadow-[0_10px_35px_rgba(0,0,0,0.45)]"
          >
            <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
              <span className="font-display font-bold text-accent-ink text-xs tracking-tight leading-none">
                {profile.initials}
              </span>
            </div>
            <div className="hidden sm:flex flex-col leading-none">
              <span className="font-display font-bold text-xs tracking-tight text-ink">
                {profile.name}
              </span>
              <span className="text-[10px] font-mono text-secondary mt-0.5">
                UI/UX Designer
              </span>
            </div>
          </a>
        </Magnetic>
      </motion.div>

      {/* Right Floating Time Clock + Menu Div Only */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
        className="fixed top-5 md:top-6 right-6 md:right-10 z-[60] flex items-center gap-2.5 md:gap-3"
      >
        {/* Live IST Time Clock Pill */}
        <div className="flex items-center gap-2 text-[11px] font-mono text-secondary bg-surface/90 backdrop-blur-md border border-line px-3.5 py-2.5 rounded-full shadow-[0_10px_35px_rgba(0,0,0,0.45)]">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          <span className="tabular-nums">
            <span className="hidden sm:inline">IN · </span>
            {istTime || "--:--"} IST
          </span>
        </div>

        {/* Menu Div Trigger */}
        <Magnetic strength={0.2}>
          <div
            role="button"
            tabIndex={0}
            onClick={() => setIsOpen((prev) => !prev)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setIsOpen((prev) => !prev);
              }
            }}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            data-cursor-label={isOpen ? "CLOSE" : "MENU"}
            className={`group flex items-center gap-3 px-4 py-2.5 rounded-full border backdrop-blur-md transition-all duration-300 shadow-[0_10px_35px_rgba(0,0,0,0.55)] ${
              isOpen
                ? "bg-accent border-accent text-accent-ink"
                : "bg-surface/90 border-line text-ink hover:border-accent"
            }`}
          >
            <span className="font-mono text-xs tracking-widest uppercase font-medium">
              {isOpen ? "Close" : "Menu"}
            </span>

            <span className="flex flex-col items-center justify-center gap-[5px] w-4 h-4">
              <motion.span
                animate={isOpen ? { rotate: 45, y: 3.25 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.25 }}
                className={`block w-4 h-[1.5px] origin-center transition-colors ${
                  isOpen
                    ? "bg-canvas"
                    : "bg-accent-hover group-hover:bg-accent"
                }`}
              />
              <motion.span
                animate={isOpen ? { rotate: -45, y: -3.25 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.25 }}
                className={`block w-4 h-[1.5px] origin-center transition-colors ${
                  isOpen
                    ? "bg-canvas"
                    : "bg-accent-hover group-hover:bg-accent"
                }`}
              />
            </span>
          </div>
        </Magnetic>
      </motion.div>

      {/* Full-Screen Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={drawerVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="fixed inset-0 z-50 bg-canvas flex flex-col justify-between pt-24 pb-10 overflow-y-auto"
          >
            <div className="absolute inset-0 opacity-5 pointer-events-none">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full bg-accent blur-[200px]" />
            </div>

            <div className="container-editorial relative z-10 flex-1 flex flex-col justify-center py-6">
              {/* Sections */}
              <motion.ul
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="w-full max-w-4xl divide-y divide-line"
              >
                {navLinks.map((link, i) => {
                  const active = activeId === link.id;
                  return (
                    <motion.li key={link.id} variants={staggerItem}>
                      <a
                        href={`#${link.id}`}
                        onClick={handleJump}
                        className={`group flex items-center justify-between py-4 md:py-5 ${
                          active ? "text-accent" : "text-ink"
                        }`}
                      >
                        <div className="flex items-baseline gap-4 md:gap-6">
                          <span className="text-xs text-muted font-mono">
                            0{i + 1}
                          </span>
                          <span className="font-display font-bold text-3xl sm:text-5xl md:text-6xl tracking-tight leading-none group-hover:text-accent group-hover:translate-x-2 transition-all duration-300">
                            {link.label}
                          </span>
                        </div>
                        <span className="text-accent text-2xl opacity-0 -translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                          →
                        </span>
                      </a>
                    </motion.li>
                  );
                })}
              </motion.ul>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="container-editorial relative z-10 pt-8 border-t border-line flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <p className="text-muted text-xs font-mono uppercase tracking-widest">
                {profile.name} · Based in {profile.location} — {profile.availabilityShort}
              </p>
              <div className="flex gap-6">
                {profile.socials.map((s) => {
                  const isExternal = s.href.startsWith("http");
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="text-xs text-secondary hover:text-accent transition-colors font-body link-underline"
                    >
                      {s.label}
                    </a>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
