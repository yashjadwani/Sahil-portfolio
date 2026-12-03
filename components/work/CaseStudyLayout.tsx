"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Project } from "@/lib/data/projects";
import { staggerContainer, staggerItem, fadeInUp } from "@/lib/animations";
import RevealImage from "@/components/ui/RevealImage";

interface Props {
  project: Project;
  nextProject: Project;
  prevProject: Project;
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
    <p className="text-accent font-mono text-xs tracking-widest uppercase mb-3">
      {label}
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
    <h2 className="font-display font-bold text-3xl md:text-4xl text-ink leading-tight tracking-tight mb-5">
      {main}{" "}
      {accent && (
        <span className="text-highlight">
          {accent}
        </span>
      )}
    </h2>
  );
}

export default function CaseStudyLayout({ project, nextProject, prevProject }: Props) {
  const cs = project.caseStudy;
  const [activeId, setActiveId] = useState("overview");
  const hasPhoto = Boolean(project.coverImage);
  const previewShot = project.galleryImages?.[0];
  const [stageMode, setStageMode] = useState<"visual" | "interactive">(
    hasPhoto ? "visual" : "interactive"
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-25% 0px -60% 0px" }
    );

    tocItems.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <article className="bg-canvas">
      {/* ─── Hero Header ─── */}
      <section className="relative pt-28 md:pt-32 pb-16 overflow-hidden border-b border-line">
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(ellipse_at_50%_0%,color-mix(in_srgb,var(--color-accent)_40%,transparent),transparent_70%)]" />
        <div className="container-editorial relative z-10">
          <div className="flex flex-wrap items-center gap-3 mb-8 text-xs font-mono text-muted">
            <Link href="/work" className="hover:text-accent transition-colors">
              ← Back to All Projects
            </Link>
            <span>/</span>
            <span className="text-secondary">{project.shortTitle}</span>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.category.map((cat) => (
              <span
                key={cat}
                className="text-xs font-mono border border-line bg-surface px-3 py-1 rounded-full text-ink"
              >
                {cat}
              </span>
            ))}
            <span className="text-xs font-mono text-accent border border-accent/30 px-3 py-1 rounded-full">
              {project.year} · {project.clientType}
            </span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.19, 1, 0.22, 1] }}
            className="font-display font-extrabold text-4xl sm:text-6xl md:text-7xl text-ink leading-[0.98] tracking-tight mb-6 max-w-5xl"
          >
            {project.title}
          </motion.h1>

          <p className="text-secondary text-lg md:text-xl font-body leading-relaxed max-w-3xl mb-12">
            {project.description}
          </p>

          {/* Aligned 4-Column Project Metadata */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-line pt-8">
            {[
              { label: "Role", value: project.role },
              { label: "Timeline", value: `${project.year} · ${project.duration}` },
              { label: "Toolchain", value: project.tools.join(", ") },
              { label: "Disciplines", value: project.category.join(" / ") },
            ].map((item) => (
              <div key={item.label}>
                <p className="text-[11px] font-mono text-muted uppercase tracking-widest mb-1.5">
                  {item.label}
                </p>
                <p className="font-display font-semibold text-sm md:text-base text-ink">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Interactive Hero Stage ─── */}
      <section className="py-12 md:py-16 border-b border-line bg-surface">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-8 min-h-[300px] md:min-h-[420px] rounded-2xl border border-line bg-canvas p-5 md:p-6 flex flex-col justify-between">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-mono text-muted">
                  {stageMode === "visual" && project.coverImage
                    ? "STUDIO SHOWCASE"
                    : "DESIGN PREVIEW"}{" "}
                  · <span className="text-accent">{project.shortTitle.toUpperCase()}</span>
                </span>
                {project.coverImage && (
                  <div className="inline-flex rounded-full bg-surface border border-line p-0.5">
                    <button
                      type="button"
                      onClick={() => setStageMode("visual")}
                      className={`px-3 py-1 rounded-full text-[11px] font-mono transition-colors ${
                        stageMode === "visual"
                          ? "bg-accent text-accent-ink font-medium"
                          : "text-secondary hover:text-ink"
                      }`}
                    >
                      Visual Showcase
                    </button>
                    <button
                      type="button"
                      onClick={() => setStageMode("interactive")}
                      className={`px-3 py-1 rounded-full text-[11px] font-mono transition-colors ${
                        stageMode === "interactive"
                          ? "bg-accent text-accent-ink font-medium"
                          : "text-secondary hover:text-ink"
                      }`}
                    >
                      UI Preview
                    </button>
                  </div>
                )}
              </div>

              <div className="my-4 aspect-video max-h-[380px] w-full rounded-xl overflow-hidden border border-line bg-canvas">
                {stageMode === "visual" || !previewShot ? (
                  <RevealImage
                    src={project.coverImage ?? ""}
                    alt={project.title}
                    priority
                    parallax={false}
                    className="w-full h-full"
                  />
                ) : (
                  <RevealImage
                    src={previewShot.src}
                    alt={`${project.title} — ${previewShot.caption}`}
                    priority
                    parallax={false}
                    className="w-full h-full"
                  />
                )}
              </div>

              <p className="text-xs font-mono text-muted">
                {project.role} · {project.duration} · {project.tools.join(" / ")}
              </p>
            </div>

            <div className="lg:col-span-4 rounded-2xl border border-line bg-canvas p-6 md:p-8 flex flex-col justify-between">
              <div>
                <p className="text-[11px] font-mono text-accent uppercase tracking-widest mb-4">
                  Case Study Snapshot
                </p>
                <p className="font-display font-medium text-xl text-ink leading-snug mb-6">
                  &ldquo;{project.shortDescription}&rdquo;
                </p>
              </div>
              <div className="space-y-3 pt-4 border-t border-line">
                <p className="text-[11px] font-mono text-muted uppercase tracking-widest">
                  Keywords
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono text-secondary border border-line px-2.5 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Sticky Sidebar + 15-Section Editorial Narrative ─── */}
      <section className="py-20 md:py-28">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Mobile / Tablet Quick Section Jump Strip */}
            <div className="lg:hidden flex gap-2 overflow-x-auto pb-2 snap-x-mandatory">
              {tocItems.map((item) => {
                const active = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`flex-shrink-0 snap-start px-3 py-1.5 rounded-full text-[11px] font-mono border transition-colors ${
                      active
                        ? "bg-accent text-accent-ink border-accent font-medium"
                        : "bg-surface text-secondary border-line"
                    }`}
                  >
                    {item.num} {item.label}
                  </a>
                );
              })}
            </div>

            {/* Sticky Scroll-Spy Index */}
            <aside className="hidden lg:block lg:col-span-3 sticky top-10">
              <div className="rounded-2xl bg-surface border border-line p-5">
                <p className="text-[11px] font-mono text-muted uppercase tracking-widest mb-4 pb-3 border-b border-line">
                  Case Study Index
                </p>
                <nav aria-label="Case study sections" className="space-y-1">
                  {tocItems.map((item) => {
                    const active = activeId === item.id;
                    return (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        className={`flex items-center gap-3 px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                          active
                            ? "bg-accent/10 text-accent"
                            : "text-muted hover:text-ink"
                        }`}
                      >
                        <span className="opacity-70">{item.num}</span>
                        <span className="truncate">{item.label}</span>
                      </a>
                    );
                  })}
                </nav>
              </div>
            </aside>

            {/* Main 9-Column Narrative */}
            <div className="lg:col-span-9 space-y-20">
              {/* 01 Overview */}
              <div id="overview" className="scroll-mt-12">
                <SectionLabel label="01 / Overview" />
                <SectionHeading main="Project" accent="Overview" />
                <p className="text-secondary font-body leading-relaxed text-base md:text-lg">
                  {cs.overview}
                </p>
              </div>

              {/* 02 Problem */}
              <div
                id="problem"
                className="scroll-mt-12 bg-surface border border-line rounded-2xl p-8 md:p-10"
              >
                <SectionLabel label="02 / Problem" />
                <SectionHeading main="Problem" accent="Statement" />
                <p className="text-ink/90 font-body text-base md:text-lg leading-relaxed">
                  {cs.problem}
                </p>
              </div>

              {/* 03 Objectives */}
              <div id="objectives" className="scroll-mt-12">
                <SectionLabel label="03 / Objectives" />
                <SectionHeading main="Project" accent="Objectives" />
                <motion.ul
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: false, amount: 0.15 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-4"
                >
                  {cs.objectives.map((obj, i) => (
                    <motion.li
                      key={i}
                      variants={staggerItem}
                      className="bg-surface border border-line rounded-xl p-5 flex items-start gap-4 text-sm text-secondary font-body"
                    >
                      <span className="text-accent font-mono text-xs mt-0.5 flex-shrink-0">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>{obj}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              </div>

              {/* 04 Research */}
              <div id="research" className="scroll-mt-12">
                <SectionLabel label="04 / Research" />
                <SectionHeading main="Research &" accent="Discovery" />
                <p className="text-secondary font-body leading-relaxed text-base">{cs.research}</p>
              </div>

              {/* 05 Personas */}
              <div id="personas" className="scroll-mt-12">
                <SectionLabel label="05 / Personas" />
                <SectionHeading main="User" accent="Personas" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {cs.personas.map((persona, i) => (
                    <motion.div
                      key={i}
                      variants={fadeInUp}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: false, amount: 0.15 }}
                      className="bg-surface border border-line rounded-2xl p-6 space-y-5"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent/30 to-muted/40 border border-line flex items-center justify-center">
                          <span className="font-display font-bold text-accent">
                            {persona.name[0]}
                          </span>
                        </div>
                        <div>
                          <h4 className="font-display font-bold text-ink">
                            {persona.name}
                          </h4>
                          <p className="text-xs text-secondary font-mono">
                            {persona.role} · Age {persona.age}
                          </p>
                        </div>
                      </div>

                      <div>
                        <p className="text-[11px] font-mono text-accent uppercase tracking-widest mb-2">
                          Goals
                        </p>
                        <ul className="space-y-1.5">
                          {persona.goals.map((g, j) => (
                            <li key={j} className="text-sm text-secondary font-body flex gap-2">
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
                            <li key={j} className="text-sm text-secondary font-body flex gap-2">
                              <span className="text-muted">—</span>
                              <span>{p}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* 06 User Journey */}
              <div id="journey" className="scroll-mt-12">
                <SectionLabel label="06 / User Journey" />
                <SectionHeading main="User Journey" accent="Mapping" />
                <p className="text-secondary font-body leading-relaxed mb-6">{cs.userJourney}</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {cs.journeyStages.map((stage, idx) => (
                    <div
                      key={stage}
                      className="rounded-xl border border-line bg-surface p-4 space-y-2.5"
                    >
                      <span className="text-[11px] font-mono text-accent block">{stage}</span>
                      <div className="h-1.5 rounded-full bg-line overflow-hidden">
                        <div
                          className="h-full bg-accent"
                          style={{ width: `${(idx + 1) * 25}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 07 IA */}
              <div id="architecture" className="scroll-mt-12">
                <SectionLabel label="07 / Architecture" />
                <SectionHeading main="Information" accent="Architecture" />
                <p className="text-secondary font-body leading-relaxed mb-6">
                  {cs.informationArchitecture}
                </p>
                <div className="rounded-2xl border border-line bg-surface p-6">
                  <div className="flex flex-col items-center gap-4">
                    <span className="px-4 py-1.5 rounded-full bg-accent text-accent-ink font-mono text-xs font-medium">
                      {project.shortTitle} Root
                    </span>
                    <div className="h-4 w-px bg-line" />
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full">
                      {cs.iaNodes.map((node) => (
                        <div
                          key={node}
                          className="text-center py-2.5 px-3 rounded-lg border border-line bg-surface text-xs font-mono text-secondary"
                        >
                          {node}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* 08 Wireframes */}
              <div id="wireframes" className="scroll-mt-12">
                <SectionLabel label="08 / Wireframes" />
                <SectionHeading main="Wireframes &" accent="Structure" />
                <p className="text-secondary font-body leading-relaxed mb-6">{cs.wireframes}</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {cs.wireframeFrames.map((frameLabel, idx) => (
                    <div
                      key={frameLabel}
                      className="rounded-xl border border-line bg-surface p-4 space-y-3"
                    >
                      <div className="flex items-center justify-between text-[10px] font-mono text-muted">
                        <span>LO-FI 0{idx + 1}</span>
                        <span className="text-accent truncate max-w-[120px]">
                          {frameLabel}
                        </span>
                      </div>
                      <div className="space-y-2">
                        <div className="h-3 w-2/3 rounded bg-line" />
                        <div className="h-14 rounded bg-line border border-dashed border-line" />
                        <div className="grid grid-cols-2 gap-2">
                          <div className="h-8 rounded bg-line" />
                          <div className="h-8 rounded bg-line" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 09 Design Exploration */}
              <div id="exploration" className="scroll-mt-12">
                <SectionLabel label="09 / Exploration" />
                <SectionHeading main="Design" accent="Exploration" />
                <p className="text-secondary font-body leading-relaxed">{cs.designExploration}</p>
              </div>

              {/* 10 Visual System */}
              <div id="system" className="scroll-mt-12">
                <SectionLabel label="10 / Visual System" />
                <SectionHeading main="Visual" accent="Design System" />

                {/* Project Visual System Specimen */}
                {cs.visualSystem.specimenImage && (
                  <figure className="mb-8 rounded-2xl border border-line bg-surface overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
                    <RevealImage
                      src={cs.visualSystem.specimenImage}
                      alt={`${project.title} visual design system — colour tokens, typography and components`}
                      parallax={false}
                      className="w-full aspect-[1600/1040]"
                    />
                  </figure>
                )}

                {/* Project Color Swatches */}
                {!cs.visualSystem.specimenImage && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                    {cs.visualSystem.swatches.map((sw) => (
                      <div
                        key={sw.name}
                        className="rounded-xl border border-line bg-surface p-3 flex items-center gap-3"
                      >
                        <span
                          className="w-8 h-8 rounded-lg border border-line flex-shrink-0"
                          style={{ backgroundColor: sw.hex }}
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-display font-semibold text-ink truncate">
                            {sw.name}
                          </p>
                          <p className="text-[10px] font-mono text-muted uppercase">{sw.hex}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { title: "Color Palette", content: cs.visualSystem.colors },
                    { title: "Typography", content: cs.visualSystem.typography },
                    { title: "Components", content: cs.visualSystem.components },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="bg-surface border border-line rounded-2xl p-6"
                    >
                      <h4 className="font-display font-bold text-ink mb-3 text-base">
                        {item.title}
                      </h4>
                      <p className="text-sm text-secondary font-body leading-relaxed">
                        {item.content}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 11 Hi-Fi Screens */}
              <div id="screens" className="scroll-mt-12">
                <SectionLabel label="11 / Hi-Fidelity" />
                <SectionHeading main="High-Fidelity" accent="Screens" />

                {project.galleryImages && project.galleryImages.length > 0 && (
                  <div className="grid grid-cols-1 gap-6 mb-8">
                    {project.galleryImages.map((img, idx) => (
                      <figure
                        key={img.src}
                        className="group rounded-2xl border border-line bg-surface overflow-hidden"
                      >
                        <div className="relative aspect-video bg-canvas overflow-hidden border-b border-line">
                          <RevealImage
                            src={img.src}
                            alt={`${project.title} — ${img.caption}`}
                            parallax={false}
                            className="w-full h-full"
                          />
                        </div>
                        <figcaption className="px-6 py-4 flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <span className="text-[11px] font-mono text-accent uppercase tracking-widest block mb-0.5">
                              {img.label}
                            </span>
                            <p className="text-sm font-display font-semibold text-ink">
                              {img.caption}
                            </p>
                          </div>
                          <span className="text-xs font-mono text-muted">
                            0{idx + 1} / 0{project.galleryImages!.length}
                          </span>
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {cs.hiFiScreens.map((screen, i) => (
                    <div
                      key={i}
                      className="rounded-2xl border border-line bg-surface p-6 flex flex-col justify-between gap-4"
                    >
                      <div className="flex items-center justify-between text-xs font-mono text-muted">
                        <span>SCREEN {String(i + 1).padStart(2, "0")}</span>
                        <span className="text-accent">HI-FI</span>
                      </div>
                      <p className="text-sm text-ink font-body leading-relaxed">{screen}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 12–15 Final Chapters */}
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
                {
                  id: "learnings",
                  label: "15 / Learnings",
                  main: "Key",
                  accent: "Learnings",
                  content: cs.learnings,
                },
              ].map((sec) => (
                <div key={sec.id} id={sec.id} className="scroll-mt-12">
                  <SectionLabel label={sec.label} />
                  <SectionHeading main={sec.main} accent={sec.accent} />
                  <p className="text-secondary font-body leading-relaxed">{sec.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Next / Previous Case Study Rail ─── */}
      <section className="border-t border-line bg-surface py-14">
        <div className="container-editorial grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Link
            href={`/work/${prevProject.slug}`}
            className="group rounded-2xl border border-line bg-canvas p-6 hover:border-line-strong transition-colors"
          >
            <div className="text-xs font-mono text-muted uppercase tracking-widest mb-2">
              ← Previous Case Study
            </div>
            <h3 className="font-display font-bold text-2xl text-ink group-hover:text-accent transition-colors">
              {prevProject.shortTitle}
            </h3>
          </Link>

          <Link
            href={`/work/${nextProject.slug}`}
            className="group rounded-2xl border border-line bg-canvas p-6 sm:text-right hover:border-line-strong transition-colors"
          >
            <div className="text-xs font-mono text-muted uppercase tracking-widest mb-2">
              Next Case Study →
            </div>
            <h3 className="font-display font-bold text-2xl text-ink group-hover:text-accent transition-colors">
              {nextProject.shortTitle}
            </h3>
          </Link>
        </div>
      </section>
    </article>
  );
}
