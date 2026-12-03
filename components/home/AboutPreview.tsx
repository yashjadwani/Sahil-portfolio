"use client";
import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Magnetic from "@/components/ui/Magnetic";
import RevealImage from "@/components/ui/RevealImage";
import SplitText from "@/components/ui/SplitText";
import { profile } from "@/lib/data/profile";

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
            <p className="text-secondary font-mono text-xs tracking-widest uppercase">
              02 / About &amp; Approach
            </p>

            <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl text-ink leading-[1.02] tracking-tight">
              <SplitText text="Designing with" />{" "}
              <span className="text-highlight">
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
                    <span className="text-[11px] font-mono text-muted">
                      Deliverable: {methodologySteps[activeStep].deliverable}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="pt-2">
              <Magnetic strength={0.2}>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-ink border border-line-strong px-6 py-3.5 rounded-full hover:border-accent hover:text-accent transition-colors duration-300"
                >
                  Read Full Story →
                </Link>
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
                    <p className="text-xs font-mono text-secondary">{profile.title}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono bg-accent text-accent-ink font-medium px-3 py-1 rounded-full">
                    Open ✦
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 border-y border-line py-5">
                {[
                  { number: "2.5+", label: "Years Exp." },
                  { number: "40+", label: "Projects" },
                  { number: "Google", label: "UX Certified" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display font-extrabold text-2xl md:text-3xl text-ink">
                      {stat.number}
                    </p>
                    <p className="text-xs text-secondary font-body mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                {["Figma", "Figma AI", "UX Pilot", "Adobe XD", "HTML / CSS", "Design Systems"].map(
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
