"use client";
import { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useInView,
  useReducedMotion,
  animate,
} from "framer-motion";
import Magnetic from "@/components/ui/Magnetic";
import RevealImage from "@/components/ui/RevealImage";
import SplitText from "@/components/ui/SplitText";
import { profile } from "@/lib/data/profile";

function AnimatedStatCounter({
  target,
  decimals = 0,
  suffix = "",
}: {
  target: number;
  decimals?: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: false, amount: 0.2 });
  const prefersReducedMotion = useReducedMotion();
  const [animated, setAnimated] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion || !inView) return;

    const controls = animate(0, target, {
      duration: 0.55,
      ease: "easeOut",
      onUpdate: setAnimated,
    });

    return () => controls.stop();
  }, [inView, target, prefersReducedMotion]);

  const value = prefersReducedMotion ? target : inView ? animated : 0;
  const formatted =
    decimals > 0 ? value.toFixed(decimals) : String(Math.round(value));

  return (
    <p
      ref={ref}
      className="font-display font-extrabold text-2xl md:text-3xl text-accent tabular-nums"
    >
      {formatted}
      {suffix}
    </p>
  );
}

const methodologySteps = [
  {
    step: "01",
    name: "Discover",
    summary: "Map user pain points, product constraints, and real behavior before opening Figma.",
    deliverable: "UX Audits & Journey Maps",
  },
  {
    step: "02",
    name: "Architect",
    summary: "Shape calm information hierarchies and task flows that strip away cognitive friction.",
    deliverable: "IA Trees & Wireframes",
  },
  {
    step: "03",
    name: "Craft",
    summary: "Establish expressive typography, semantic tokens, and responsive visual systems.",
    deliverable: "Design Systems & Hi-Fi UI",
  },
  {
    step: "04",
    name: "Animate",
    summary: "Prototype tactile transitions and micro-interactions that guide attention naturally.",
    deliverable: "Interactive Motion Specs",
  },
];

export default function AboutPreview() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="py-24 md:py-36 bg-surface border-y border-line">
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-accent font-mono text-xs tracking-widest uppercase">
              02 / About &amp; Approach
            </p>

            <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl text-ink leading-[1.02] tracking-tight">
              <SplitText text="Designing with" />{" "}
              <span className="text-gradient-lime">
                Intentionality.
              </span>
            </h2>

            <p className="text-secondary font-body leading-relaxed text-base md:text-lg">
              {profile.aboutIntro[0]}
            </p>

            {/* Interactive 4-Step Methodology Switcher */}
            <div className="pt-2">
              <p className="text-[11px] font-mono text-muted uppercase tracking-widest mb-3">
                Design Methodology — Select a Stage
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-4">
                {methodologySteps.map((s, idx) => (
                  <button
                    key={s.step}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`py-2.5 px-3 rounded-xl border text-left transition-all duration-300 ${
                      activeStep === idx
                        ? "bg-accent text-accent-ink border-accent"
                        : "bg-surface text-secondary border-line hover:border-line-strong hover:text-ink"
                    }`}
                  >
                    <span className="block text-[10px] font-mono opacity-75">{s.step}</span>
                    <span className="block font-display font-bold text-xs sm:text-sm">
                      {s.name}
                    </span>
                  </button>
                ))}
              </div>

              <div className="rounded-xl bg-surface border border-line p-5 min-h-[112px] flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p className="text-sm text-ink font-body leading-relaxed mb-2">
                      {methodologySteps[activeStep].summary}
                    </p>
                    <span className="text-[11px] font-mono text-accent">
                      Deliverable: {methodologySteps[activeStep].deliverable}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="pt-2">
              <Magnetic strength={0.2}>
                <a
                  href="#about"
                  className="inline-flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-ink border border-line-strong px-6 py-3.5 rounded-full hover:border-accent hover:text-accent transition-colors duration-300"
                >
                  Read Full Story →
                </a>
              </Magnetic>
            </div>
          </div>

          {/* Right Column: Editorial Portrait & Stats Card */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-surface border border-line p-6 md:p-8 space-y-6">
              <div className="relative h-72 sm:h-80 rounded-xl overflow-hidden border border-line">
                <RevealImage
                  src={profile.portraitImage}
                  alt={profile.portraitAlt}
                  className="w-full h-full"
                  imgClassName="object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-canvas/85 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <div>
                    <h3 className="font-display font-bold text-xl text-ink">
                      {profile.name}
                    </h3>
                    <p className="text-xs font-mono text-accent">{profile.title}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono bg-accent text-accent-ink font-medium px-3 py-1 rounded-full">
                    Open ✦
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 border-y border-line py-5">
                <div>
                  <AnimatedStatCounter target={2.5} decimals={1} suffix="+" />
                  <p className="text-xs text-secondary font-body mt-1">Years Exp.</p>
                </div>
                <div>
                  <AnimatedStatCounter target={20} decimals={0} suffix="+" />
                  <p className="text-xs text-secondary font-body mt-1">Projects</p>
                </div>
                <a
                  href={profile.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-label="CERT"
                  className="group block"
                >
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.4 }}
                    transition={{ duration: 0.6 }}
                    className="font-display font-extrabold text-2xl md:text-3xl text-accent group-hover:text-ink transition-colors inline-flex items-baseline gap-1.5"
                  >
                    <span>Google</span>
                    <span className="text-xs font-mono opacity-75 group-hover:opacity-100">↗</span>
                  </motion.p>
                  <p className="text-xs text-secondary group-hover:text-accent font-body mt-1 transition-colors">
                    UX Certified
                  </p>
                </a>
              </div>

              <div className="flex flex-wrap gap-2">
                {[
                  "Figma",
                  "Adobe Creative Suite",
                  "Adobe Illustrator",
                  "Adobe Photoshop",
                  "Adobe XD",
                  "Figma AI",
                  "UX Pilot",
                  "Design Systems",
                  "HTML / CSS",
                ].map(
                  (t) => (
                    <span
                      key={t}
                      className="text-xs text-secondary border border-line bg-surface px-3 py-1 rounded-full font-body hover:border-accent hover:text-accent transition-colors"
                    >
                      {t}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
