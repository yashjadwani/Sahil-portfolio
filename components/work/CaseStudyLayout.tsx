"use client";
import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Maximize2, X } from "lucide-react";
import type { Project, ProjectGalleryImage } from "@/lib/data/projects";
import { staggerContainer, staggerItem, fadeInUp } from "@/lib/animations";
import ProjectVisualPreview from "@/components/ui/ProjectVisualPreview";
import RevealImage from "@/components/ui/RevealImage";
import SplitText from "@/components/ui/SplitText";
import Magnetic from "@/components/ui/Magnetic";

interface Props {
  project: Project;
  nextProject: Project;
  prevProject: Project;
  onClose: () => void;
  onNavigate: (slug: string) => void;
}

const tocItems = [
  { id: "overview", num: "01", label: "Overview" },
  { id: "problem", num: "02", label: "Problem" },
  { id: "objectives", num: "03", label: "Objectives" },
  { id: "research", num: "04", label: "Research" },
  { id: "personas", num: "05", label: "Personas" },
  { id: "journey", num: "06", label: "User Journey" },
  { id: "architecture", num: "07", label: "Architecture" },
  { id: "wireframes", num: "08", label: "Wireframes" },
  { id: "exploration", num: "09", label: "Exploration" },
  { id: "system", num: "10", label: "Visual System" },
  { id: "screens", num: "11", label: "Hi-Fi Screens" },
  { id: "interactions", num: "12", label: "Interactions" },
  { id: "solution", num: "13", label: "Final Solution" },
  { id: "outcomes", num: "14", label: "Outcomes" },
  { id: "learnings", num: "15", label: "Learnings" },
];

function SectionLabel({ label }: { label: string }) {
  return (
    <p className="text-accent font-mono text-xs tracking-widest uppercase mb-2.5 flex items-center gap-2.5">
      <span className="inline-block w-5 h-px bg-accent" />
      <span>{label}</span>
    </p>
  );
}

function SectionHeading({
  main,
  accent,
}: {
  main: string;
  accent?: string;
}) {
  return (
    <h2 className="font-display font-bold text-3xl md:text-4xl text-ink leading-tight tracking-tight mb-6">
      {main}{" "}
      {accent && (
        <span className="text-gradient-lime">
          {accent}
        </span>
      )}
    </h2>
  );
}

export default function CaseStudyLayout({
  project,
  nextProject,
  prevProject,
  onClose,
  onNavigate,
}: Props) {
  const cs = project.caseStudy;
  const articleRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState("overview");
  const hasPhoto = Boolean(project.coverImage);
  const [stageMode, setStageMode] = useState<"visual" | "interactive">(
    hasPhoto ? "visual" : "interactive"
  );
  const [lightboxImg, setLightboxImg] = useState<ProjectGalleryImage | null>(
    null
  );

  const { scrollYProgress } = useScroll({
    target: articleRef,
    offset: ["start start", "end end"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-22% 0px -62% 0px" }
    );

    tocItems.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxImg(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const activeIndex = Math.max(
    0,
    tocItems.findIndex((t) => t.id === activeId)
  );

  return (
    <article ref={articleRef} className="relative bg-canvas">
      {/* Animated Sticky Top Reading Progress Line */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress, transformOrigin: "left" }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-accent via-muted to-accent z-[70]"
      />

      {/* ─── Asymmetric Creative Hero & Visual Stage ─── */}
      <section className="relative pt-28 md:pt-32 pb-16 md:pb-24 overflow-hidden border-b border-line">
        {/* Ambient Dual Glow */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 0.2, scale: 1 }}
          transition={{ duration: 1.1 }}
          className="pointer-events-none absolute -top-20 left-1/4 w-[620px] h-[360px] rounded-full blur-[150px]"
          style={{
            background:
              "radial-gradient(circle, color-mix(in srgb, var(--color-accent) 40%, transparent), transparent 70%)",
          }}
        />

        <div className="container-editorial relative z-10">
          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap items-center gap-3 mb-10 text-xs font-mono text-muted"
          >
            <button
              type="button"
              onClick={onClose}
              className="hover:text-accent transition-colors inline-flex items-center gap-2"
            >
              <span>← Back to Work</span>
            </button>
            <span>/</span>
            <span className="text-accent">{project.primaryCategory}</span>
            <span>/</span>
            <span className="text-ink/80">{project.shortTitle}</span>
          </motion.div>

          {/* Split Editorial Hero: Left Typographic Narrative / Right Floating Stage */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left 6 Cols */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex flex-wrap gap-2">
                {project.category.map((cat) => (
                  <span
                    key={cat}
                    className="text-[11px] font-mono border border-line bg-surface px-3 py-1 rounded-full text-ink"
                  >
                    {cat}
                  </span>
                ))}
                <span className="text-[11px] font-mono text-accent border border-accent/30 px-3 py-1 rounded-full">
                  {project.year} · {project.clientType}
                </span>
              </div>

              <h1 className="font-display font-extrabold text-4xl sm:text-5xl xl:text-6xl text-ink leading-[0.98] tracking-tight">
                <SplitText text={project.title} stagger={0.035} />
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.16 }}
                className="text-secondary text-base sm:text-lg font-body leading-relaxed"
              >
                {project.description}
              </motion.p>

              {/* Open 4-Item Metadata Hairline Grid */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.24 }}
                className="grid grid-cols-2 gap-x-6 gap-y-5 pt-6 border-t border-line"
              >
                {[
                  { label: "Role", value: project.role },
                  {
                    label: "Scope & Platform",
                    value: `${project.year} · ${project.duration}`,
                  },
                  { label: "Toolchain", value: project.tools.join(", ") },
                  {
                    label: "Focus Areas",
                    value: project.tags.slice(0, 2).join(" · "),
                  },
                ].map((item) => (
                  <div key={item.label}>
                    <p className="text-[10px] font-mono text-muted uppercase tracking-widest mb-1">
                      {item.label}
                    </p>
                    <p className="font-display font-semibold text-sm text-ink">
                      {item.value}
                    </p>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right 6 Cols: Frameless Interactive Cover Visual + Snapshot Callout */}
            <motion.div
              initial={{ opacity: 0, y: 26, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.12, ease: [0.19, 1, 0.22, 1] }}
              className="lg:col-span-6 space-y-5"
            >
              <div className="relative group">
                <div
                  aria-hidden="true"
                  className="pointer-events-none -inset-4 absolute rounded-3xl opacity-45 group-hover:opacity-90 transition-opacity duration-700 blur-2xl"
                  style={{
                    background:
                      "radial-gradient(circle, color-mix(in srgb, var(--color-accent) 18%, transparent), transparent 72%)",
                  }}
                />

                <div className="relative rounded-2xl overflow-hidden bg-surface border border-line shadow-[0_28px_80px_rgba(0,0,0,0.65)]">
                  {/* Top Bar Inside Stage */}
                  <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-line bg-canvas">
                    <span className="text-[11px] font-mono text-muted">
                      {stageMode === "visual" && project.coverImage
                        ? "COVER SHOWCASE"
                        : "INTERACTIVE WIRE"}{" "}
                      ·{" "}
                      <span className="text-accent">
                        {project.shortTitle.toUpperCase()}
                      </span>
                    </span>
                    {project.coverImage && (
                      <div className="inline-flex rounded-full bg-surface border border-line p-0.5">
                        <button
                          type="button"
                          onClick={() => setStageMode("visual")}
                          className={`px-3 py-1 rounded-full text-[10px] font-mono transition-colors ${
                            stageMode === "visual"
                              ? "bg-accent text-accent-ink font-bold"
                              : "text-secondary hover:text-ink"
                          }`}
                        >
                          Cover Art
                        </button>
                        <button
                          type="button"
                          onClick={() => setStageMode("interactive")}
                          className={`px-3 py-1 rounded-full text-[10px] font-mono transition-colors ${
                            stageMode === "interactive"
                              ? "bg-accent text-accent-ink font-bold"
                              : "text-secondary hover:text-ink"
                          }`}
                        >
                          UI Spec
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="aspect-video w-full bg-canvas overflow-hidden">
                    {stageMode === "visual" && project.coverImage ? (
                      <RevealImage
                        src={project.coverImage}
                        alt={project.title}
                        priority
                        parallax={false}
                        className="w-full h-full"
                      />
                    ) : (
                      <ProjectVisualPreview type={project.previewType} />
                    )}
                  </div>
                </div>
              </div>

              {/* Clean Snapshot & Keyword Tags */}
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-l-2 border-accent/60 pl-4">
                <p className="text-sm text-ink/90 font-display font-medium leading-snug max-w-md">
                  &ldquo;{project.shortDescription}&rdquo;
                </p>
                <div className="flex flex-wrap gap-1.5 flex-shrink-0">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono text-muted border border-line px-2.5 py-0.5 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── Editorial Body: Minimal Sticky Chapter Rail + Unboxed Chapters ─── */}
      <section className="py-20 md:py-28">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Mobile / Tablet Chapter Strip */}
            <div className="lg:hidden flex gap-2 overflow-x-auto pb-2 snap-x-mandatory">
              {tocItems.map((item) => {
                const active = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`flex-shrink-0 snap-start px-3 py-1.5 rounded-full text-[11px] font-mono border transition-colors ${
                      active
                        ? "bg-accent text-accent-ink border-accent font-bold"
                        : "bg-surface text-secondary border-line"
                    }`}
                  >
                    {item.num} {item.label}
                  </a>
                );
              })}
            </div>

            {/* Minimal Floating Sticky Index Spine (Non-Boxy Editorial Style) */}
            <aside className="hidden lg:block lg:col-span-3 sticky top-24">
              <div className="pb-5 mb-5 border-b border-line flex items-baseline justify-between">
                <span className="text-[11px] font-mono text-muted uppercase tracking-widest">
                  Chapters
                </span>
                <span className="font-mono text-xs text-accent">
                  {String(activeIndex + 1).padStart(2, "0")} / 15
                </span>
              </div>

              <nav
                aria-label="Case study sections"
                className="relative space-y-1 border-l border-line pl-3"
              >
                {tocItems.map((item) => {
                  const active = activeId === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={`relative flex items-center gap-3 py-1.5 px-2.5 rounded-lg text-xs font-mono transition-colors ${
                        active
                          ? "text-accent"
                          : "text-muted hover:text-ink"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="case-study-active-rail"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
                          className="absolute -left-[13px] top-1.5 bottom-1.5 w-[2px] bg-accent"
                        />
                      )}
                      <span className="opacity-75">{item.num}</span>
                      <span className="truncate">{item.label}</span>
                    </a>
                  );
                })}
              </nav>
            </aside>

            {/* 9-Column Flowing Case Study Chapters */}
            <div className="lg:col-span-9 space-y-24">
              {/* 01 Overview + 02 Problem Split Editorial Band */}
              <div className="space-y-14">
                <motion.div
                  id="overview"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.16 }}
                  transition={{ duration: 0.6 }}
                  className="scroll-mt-24"
                >
                  <SectionLabel label="01 / Overview" />
                  <SectionHeading main="Project" accent="Overview" />
                  <p className="text-ink/85 font-body leading-relaxed text-lg md:text-xl max-w-3xl">
                    {cs.overview}
                  </p>
                </motion.div>

                <motion.div
                  id="problem"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.16 }}
                  transition={{ duration: 0.6 }}
                  className="scroll-mt-24 relative pl-6 sm:pl-8 border-l-2 border-accent"
                >
                  <SectionLabel label="02 / Problem" />
                  <SectionHeading main="Problem" accent="Statement" />
                  <p className="text-secondary font-body text-base md:text-lg leading-relaxed max-w-3xl">
                    {cs.problem}
                  </p>
                </motion.div>
              </div>

              {/* 03 Objectives — Animated Numbered Rows */}
              <div id="objectives" className="scroll-mt-24">
                <SectionLabel label="03 / Objectives" />
                <SectionHeading main="Project" accent="Objectives" />
                <motion.ul
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: false, amount: 0.15 }}
                  className="divide-y divide-line border-y border-line"
                >
                  {cs.objectives.map((obj, i) => (
                    <motion.li
                      key={i}
                      variants={staggerItem}
                      className="group py-5 flex items-start gap-6 text-sm md:text-base text-secondary font-body transition-colors hover:text-ink"
                    >
                      <span className="text-accent font-mono text-xs mt-1 flex-shrink-0 group-hover:translate-x-1 transition-transform">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>{obj}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              </div>

              {/* 04 Research */}
              <motion.div
                id="research"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.16 }}
                transition={{ duration: 0.6 }}
                className="scroll-mt-24 border-l-2 border-muted pl-6 sm:pl-8"
              >
                <SectionLabel label="04 / Research" />
                <SectionHeading main="Research &" accent="Discovery" />
                <p className="text-secondary font-body leading-relaxed text-base md:text-lg">
                  {cs.research}
                </p>
              </motion.div>

              {/* 05 Personas */}
              <div id="personas" className="scroll-mt-24">
                <SectionLabel label="05 / Personas" />
                <SectionHeading main="User" accent="Personas" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {cs.personas.map((persona, i) => (
                    <motion.div
                      key={i}
                      variants={fadeInUp}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: false, amount: 0.15 }}
                      whileHover={{ y: -4 }}
                      className="bg-surface border border-line hover:border-line-strong rounded-2xl p-6 sm:p-7 space-y-6 transition-colors"
                    >
                      <div className="flex items-center gap-4 pb-5 border-b border-line">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent/30 to-muted/40 border border-line flex items-center justify-center flex-shrink-0">
                          <span className="font-display font-bold text-accent">
                            {persona.name[0]}
                          </span>
                        </div>
                        <div>
                          <h4 className="font-display font-bold text-lg text-ink">
                            {persona.name}
                          </h4>
                          <p className="text-xs text-secondary font-mono">
                            {persona.role} · Age {persona.age}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <p className="text-[11px] font-mono text-accent uppercase tracking-widest mb-2">
                            Goals
                          </p>
                          <ul className="space-y-1.5">
                            {persona.goals.map((g, j) => (
                              <li
                                key={j}
                                className="text-sm text-secondary font-body flex gap-2"
                              >
                                <span className="text-accent">+</span>
                                <span>{g}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <p className="text-[11px] font-mono text-muted uppercase tracking-widest mb-2">
                            Pain Points
                          </p>
                          <ul className="space-y-1.5">
                            {persona.painPoints.map((p, j) => (
                              <li
                                key={j}
                                className="text-sm text-secondary font-body flex gap-2"
                              >
                                <span className="text-muted">—</span>
                                <span>{p}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* 06 User Journey — Connected Progress Rail */}
              <div id="journey" className="scroll-mt-24">
                <SectionLabel label="06 / User Journey" />
                <SectionHeading main="User Journey" accent="Mapping" />
                <p className="text-secondary font-body leading-relaxed mb-8">
                  {cs.userJourney}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {cs.journeyStages.map((stage, idx) => (
                    <motion.div
                      key={stage}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: false, amount: 0.2 }}
                      transition={{ duration: 0.45, delay: idx * 0.06 }}
                      className="rounded-xl border border-line bg-surface p-4 space-y-3"
                    >
                      <span className="text-xs font-mono text-accent block font-semibold">
                        {stage}
                      </span>
                      <div className="h-1.5 rounded-full bg-line overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${(idx + 1) * 25}%` }}
                          viewport={{ once: false, amount: 0.2 }}
                          transition={{ duration: 0.7, delay: 0.1 + idx * 0.08 }}
                          className="h-full bg-gradient-to-r from-accent to-muted"
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* 07 IA */}
              <div id="architecture" className="scroll-mt-24">
                <SectionLabel label="07 / Architecture" />
                <SectionHeading main="Information" accent="Architecture" />
                <p className="text-secondary font-body leading-relaxed mb-8">
                  {cs.informationArchitecture}
                </p>
                <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
                  <div className="flex flex-col items-center gap-4">
                    <span className="px-5 py-2 rounded-full bg-accent text-accent-ink font-mono text-xs font-bold">
                      {project.shortTitle} Root
                    </span>
                    <div className="h-5 w-px bg-gradient-to-b from-accent to-line" />
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full">
                      {cs.iaNodes.map((node, i) => (
                        <motion.div
                          key={node}
                          initial={{ opacity: 0, y: 12 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: false, amount: 0.2 }}
                          transition={{ duration: 0.4, delay: i * 0.06 }}
                          className="text-center py-3 px-3 rounded-xl border border-line bg-surface text-xs font-mono text-ink/90 hover:border-accent/50 transition-colors"
                        >
                          {node}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* 08 Wireframes */}
              <div id="wireframes" className="scroll-mt-24">
                <SectionLabel label="08 / Wireframes" />
                <SectionHeading main="Wireframes &" accent="Structure" />
                <p className="text-secondary font-body leading-relaxed mb-8">
                  {cs.wireframes}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {cs.wireframeFrames.map((frameLabel, idx) => (
                    <motion.div
                      key={frameLabel}
                      whileHover={{ y: -4 }}
                      className="rounded-xl border border-line hover:border-line-strong bg-surface p-5 space-y-3 transition-colors"
                    >
                      <div className="flex items-center justify-between text-[10px] font-mono text-muted">
                        <span>LO-FI 0{idx + 1}</span>
                        <span className="text-accent truncate max-w-[130px]">
                          {frameLabel}
                        </span>
                      </div>
                      <div className="space-y-2">
                        <div className="h-3 w-2/3 rounded bg-line" />
                        <div className="h-14 rounded bg-canvas border border-dashed border-line" />
                        <div className="grid grid-cols-2 gap-2">
                          <div className="h-8 rounded bg-canvas" />
                          <div className="h-8 rounded bg-canvas" />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* 09 Design Exploration */}
              <motion.div
                id="exploration"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.16 }}
                transition={{ duration: 0.6 }}
                className="scroll-mt-24"
              >
                <SectionLabel label="09 / Exploration" />
                <SectionHeading main="Design" accent="Exploration" />
                <p className="text-secondary font-body leading-relaxed text-base md:text-lg">
                  {cs.designExploration}
                </p>
              </motion.div>

              {/* 10 Visual System */}
              <div id="system" className="scroll-mt-24">
                <SectionLabel label="10 / Visual System" />
                <SectionHeading main="Visual" accent="Design System" />

                {cs.visualSystem.specimenImage ? (
                  <motion.figure
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.14 }}
                    transition={{ duration: 0.6 }}
                    whileHover={{ y: -4 }}
                    onClick={() =>
                      setLightboxImg({
                        src: cs.visualSystem.specimenImage!,
                        label: "10 / Visual Design System",
                        caption: `${project.title} — Color Tokens, Typography & UI Component Kit`,
                      })
                    }
                    className="group cursor-pointer rounded-2xl border border-line bg-surface overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.6)]"
                  >
                    <div className="relative aspect-[1600/1040] w-full bg-canvas overflow-hidden">
                      <RevealImage
                        src={cs.visualSystem.specimenImage}
                        alt={`${project.title} Visual Design System — Colors, Fonts & Components`}
                        parallax={false}
                        className="w-full h-full"
                      />
                      <div className="absolute inset-0 bg-canvas/0 group-hover:bg-canvas/25 transition-colors flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent text-accent-ink text-xs font-mono font-bold shadow-lg">
                          <Maximize2 className="w-3.5 h-3.5" />
                          Inspect Design System
                        </span>
                      </div>
                    </div>
                  </motion.figure>
                ) : (
                  <>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                      {cs.visualSystem.swatches.map((sw) => (
                        <motion.div
                          key={sw.name}
                          whileHover={{ y: -4 }}
                          className="rounded-xl border border-line bg-surface p-3.5 flex items-center gap-3.5"
                        >
                          <span
                            className="w-9 h-9 rounded-lg border border-line flex-shrink-0"
                            style={{ backgroundColor: sw.hex }}
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-display font-semibold text-ink truncate">
                              {sw.name}
                            </p>
                            <p className="text-[10px] font-mono text-muted uppercase">
                              {sw.hex}
                            </p>
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-line pt-6">
                      {[
                        { title: "Color Palette", content: cs.visualSystem.colors },
                        {
                          title: "Typography",
                          content: cs.visualSystem.typography,
                        },
                        {
                          title: "Components",
                          content: cs.visualSystem.components,
                        },
                      ].map((item) => (
                        <div key={item.title} className="space-y-2">
                          <h4 className="font-display font-bold text-accent text-sm uppercase tracking-wider font-mono">
                            {item.title}
                          </h4>
                          <p className="text-sm text-secondary font-body leading-relaxed">
                            {item.content}
                          </p>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* 11 Hi-Fi Screens — Staggered 2-Up Lightbox Application Showcase */}
              <div id="screens" className="scroll-mt-24">
                <SectionLabel label="11 / Hi-Fidelity" />
                <SectionHeading main="High-Fidelity" accent="Screens" />

                {project.galleryImages && project.galleryImages.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start mb-12">
                    {project.galleryImages.map((img, idx) => {
                      const lifted = idx % 2 === 1;
                      return (
                        <motion.figure
                          key={img.src}
                          initial={{ opacity: 0, y: lifted ? 18 : 34 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: false, amount: 0.15 }}
                          transition={{ duration: 0.6, delay: idx * 0.08 }}
                          whileHover={{ y: -6 }}
                          className={`group cursor-pointer ${
                            lifted ? "md:mt-0" : "md:mt-10"
                          }`}
                          onClick={() => setLightboxImg(img)}
                        >
                          <div className="relative aspect-video rounded-2xl overflow-hidden border border-line bg-canvas shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
                            <RevealImage
                              src={img.src}
                              alt={`${project.title} — ${img.caption}`}
                              parallax={false}
                              className="w-full h-full"
                            />
                            <div className="absolute inset-0 bg-canvas/0 group-hover:bg-canvas/30 transition-colors flex items-center justify-center">
                              <span className="opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-accent-ink text-xs font-mono font-bold">
                                <Maximize2 className="w-3.5 h-3.5" />
                                Inspect View
                              </span>
                            </div>
                          </div>
                          <figcaption className="mt-4 pt-3 border-t border-line flex items-baseline justify-between gap-3">
                            <div>
                              <span className="text-[10px] font-mono text-accent uppercase tracking-widest block mb-0.5">
                                {img.label}
                              </span>
                              <p className="text-sm sm:text-base font-display font-semibold text-ink group-hover:text-accent transition-colors">
                                {img.caption}
                              </p>
                            </div>
                            <span className="text-xs font-mono text-muted flex-shrink-0">
                              0{idx + 1} / 0{project.galleryImages!.length}
                            </span>
                          </figcaption>
                        </motion.figure>
                      );
                    })}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {cs.hiFiScreens.map((screen, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: false, amount: 0.15 }}
                      transition={{ duration: 0.45, delay: i * 0.05 }}
                      className="rounded-xl border border-line bg-surface p-5 flex flex-col justify-between gap-3"
                    >
                      <div className="flex items-center justify-between text-[11px] font-mono text-muted">
                        <span>VIEW {String(i + 1).padStart(2, "0")}</span>
                        <span className="text-accent">HIGHLIGHT</span>
                      </div>
                      <p className="text-sm text-ink/90 font-body leading-relaxed">
                        {screen}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* 12–15 Closing Chapters */}
              <div className="space-y-16">
                {[
                  {
                    id: "interactions",
                    label: "12 / Interactions",
                    main: "Interaction",
                    accent: "Design",
                    content: cs.interactionDesign,
                  },
                  {
                    id: "solution",
                    label: "13 / Solution",
                    main: "Final",
                    accent: "Solution",
                    content: cs.finalSolution,
                  },
                  {
                    id: "outcomes",
                    label: "14 / Outcomes",
                    main: "Outcomes &",
                    accent: "Deliverables",
                    content: cs.outcomes,
                  },
                ].map((sec) => (
                  <motion.div
                    key={sec.id}
                    id={sec.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.16 }}
                    transition={{ duration: 0.55 }}
                    className="scroll-mt-24"
                  >
                    <SectionLabel label={sec.label} />
                    <SectionHeading main={sec.main} accent={sec.accent} />
                    <p className="text-secondary font-body leading-relaxed text-base">
                      {sec.content}
                    </p>
                  </motion.div>
                ))}

                {/* 15 Key Learnings Quote Highlight */}
                <motion.div
                  id="learnings"
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.16 }}
                  transition={{ duration: 0.6 }}
                  className="scroll-mt-24 relative rounded-2xl border border-line bg-gradient-to-br from-surface to-canvas p-7 sm:p-10 overflow-hidden"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none -right-12 -bottom-12 absolute w-64 h-64 rounded-full bg-accent/[0.06] blur-[80px]"
                  />
                  <SectionLabel label="15 / Learnings" />
                  <SectionHeading main="Key" accent="Takeaway" />
                  <p className="relative z-10 text-ink/90 font-body text-base md:text-lg leading-relaxed">
                    {cs.learnings}
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Next / Previous Case Study Rail with Hover Previews ─── */}
      <section className="border-t border-line bg-surface py-16">
        <div className="container-editorial grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Magnetic strength={0.12}>
            <button
              type="button"
              onClick={() => onNavigate(prevProject.slug)}
              className="group relative flex w-full items-center gap-5 rounded-2xl border border-line bg-canvas p-5 sm:p-6 text-left hover:border-accent/60 transition-colors"
            >
              {prevProject.coverImage && (
                <div className="hidden md:block w-24 aspect-[16/10] rounded-lg overflow-hidden border border-line flex-shrink-0">
                  <img
                    src={prevProject.coverImage}
                    alt={prevProject.shortTitle}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}
              <div>
                <div className="text-xs font-mono text-muted uppercase tracking-widest mb-1.5">
                  ← Previous Case Study
                </div>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-ink group-hover:text-accent transition-colors">
                  {prevProject.shortTitle}
                </h3>
              </div>
            </button>
          </Magnetic>

          <Magnetic strength={0.12}>
            <button
              type="button"
              onClick={() => onNavigate(nextProject.slug)}
              className="group relative flex w-full items-center justify-end gap-5 rounded-2xl border border-line bg-canvas p-5 sm:p-6 sm:text-right hover:border-accent/60 transition-colors"
            >
              <div>
                <div className="text-xs font-mono text-muted uppercase tracking-widest mb-1.5">
                  Next Case Study →
                </div>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-ink group-hover:text-accent transition-colors">
                  {nextProject.shortTitle}
                </h3>
              </div>
              {nextProject.coverImage && (
                <div className="hidden md:block w-24 aspect-[16/10] rounded-lg overflow-hidden border border-line flex-shrink-0">
                  <img
                    src={nextProject.coverImage}
                    alt={nextProject.shortTitle}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}
            </button>
          </Magnetic>
        </div>
      </section>

      {/* Fullscreen Lightbox Modal for Inspecting Application Screens */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImg(null)}
            className="fixed inset-0 z-[100] bg-canvas/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-6xl w-full rounded-2xl border border-line bg-surface overflow-hidden shadow-[0_30px_120px_rgba(0,0,0,0.9)]"
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-line">
                <div>
                  <span className="text-[10px] font-mono text-accent uppercase tracking-widest block">
                    {lightboxImg.label}
                  </span>
                  <p className="text-sm font-display font-semibold text-ink">
                    {lightboxImg.caption}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxImg(null)}
                  aria-label="Close fullscreen preview"
                  className="p-2 rounded-full border border-line text-secondary hover:border-accent hover:text-accent transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="aspect-video w-full bg-canvas">
                <img
                  src={lightboxImg.src}
                  alt={lightboxImg.caption}
                  className="w-full h-full object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
