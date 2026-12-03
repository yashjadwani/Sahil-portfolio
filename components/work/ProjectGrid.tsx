"use client";
import { useState, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { LayoutGrid, List } from "lucide-react";
import {
  projects,
  projectCategories,
  ProjectCategory,
} from "@/lib/data/projects";
import type { Project } from "@/lib/data/projects";
import ProjectVisualPreview from "@/components/ui/ProjectVisualPreview";

const categories: ProjectCategory[] = ["All", ...projectCategories];

type CategoryName = Exclude<ProjectCategory, "All">;
type ViewMode = "showcase" | "index";

export default function ProjectGrid() {
  const [active, setActive] = useState<ProjectCategory>("All");
  const [viewMode, setViewMode] = useState<ViewMode>("showcase");

  const visibleCategories: CategoryName[] =
    active === "All" ? projectCategories : [active as CategoryName];

  const filteredList =
    active === "All"
      ? projects
      : projects.filter((p) => p.primaryCategory === active);

  return (
    <div>
      {/* Minimal Discipline Filter Ribbon + Showcase/Index Switch */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-14 border-b border-line">
        <nav
          aria-label="Project categories"
          className="flex flex-wrap items-center gap-x-3.5 sm:gap-x-8 gap-y-3"
        >
          {categories.map((cat) => {
            const isSelected = active === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActive(cat)}
                className={`relative whitespace-nowrap pb-2 text-[13px] sm:text-base font-display font-semibold tracking-tight transition-colors duration-200 ${
                  isSelected ? "text-ink" : "text-muted hover:text-secondary"
                }`}
              >
                <span>{cat}</span>
                {isSelected && (
                  <motion.span
                    layoutId="work-ribbon-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute left-0 right-0 -bottom-[21px] h-[2px] bg-accent"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="inline-flex items-center rounded-full border border-line bg-surface p-1">
          {[
            { id: "showcase" as const, label: "Showcase", icon: LayoutGrid },
            { id: "index" as const, label: "Index", icon: List },
          ].map(({ id, label, icon: Icon }) => {
            const activeMode = viewMode === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setViewMode(id)}
                className={`relative inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono transition-colors ${
                  activeMode ? "text-accent-ink" : "text-secondary hover:text-ink"
                }`}
              >
                {activeMode && (
                  <motion.span
                    layoutId="work-view-toggle"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 bg-accent rounded-full"
                  />
                )}
                <Icon className="relative z-10 w-3.5 h-3.5" />
                <span className="relative z-10">{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Category Sections or Hover Index */}
      <AnimatePresence mode="wait">
        {viewMode === "index" ? (
          <KineticIndexView key={`index-${active}`} items={filteredList} />
        ) : (
          <motion.div
            key={`showcase-${active}`}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
            className="space-y-24 md:space-y-32"
          >
            {visibleCategories.map((catName) => {
              const catIdx = projectCategories.indexOf(catName);
              const items = projects.filter((p) => p.primaryCategory === catName);
              return (
                <DisciplineSection
                  key={catName}
                  catName={catName}
                  catIdx={catIdx}
                  items={items}
                  isFiltered={active !== "All"}
                  onFocus={() => setActive(catName)}
                  onReset={() => setActive("All")}
                />
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function DisciplineSection({
  catName,
  catIdx,
  items,
  isFiltered,
  onFocus,
  onReset,
}: {
  catName: CategoryName;
  catIdx: number;
  items: Project[];
  isFiltered: boolean;
  onFocus: () => void;
  onReset: () => void;
}) {
  const isLogoCategory = catName === "Logo Design";
  const pairItems =
    !isLogoCategory && items.length > 1
      ? items.slice(0, items.length - (items.length % 2))
      : [];
  const trailingSingle =
    !isLogoCategory && items.length % 2 === 1
      ? items[items.length - 1]
      : null;

  return (
    <section className="relative">
      {/* Architectural Discipline Heading */}
      <div className="flex flex-wrap items-end justify-between gap-4 mb-10 md:mb-14">
        <div className="flex items-baseline gap-4 sm:gap-6">
          <span
            aria-hidden="true"
            className="font-display font-black text-5xl sm:text-7xl leading-none text-line select-none"
          >
            {String(catIdx + 1).padStart(2, "0")}
          </span>
          <div>
            <p className="text-[11px] font-mono text-accent uppercase tracking-widest mb-1">
              {isLogoCategory ? "Brand & Emblem Wall" : "Discipline"}
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-ink tracking-tight">
              {catName}
            </h2>
          </div>
        </div>

        <button
          type="button"
          onClick={isFiltered ? onReset : onFocus}
          className="text-xs font-mono text-muted hover:text-accent transition-colors pb-1 border-b border-transparent hover:border-accent"
        >
          {isFiltered ? "← All Disciplines" : "Focus View ↗"}
        </button>
      </div>

      {isLogoCategory ? (
        /* Logo Design — Visual + Name Only (No Internal Detail Page) */
        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 sm:gap-x-8 gap-y-12 items-start">
          {items.map((project, i) => (
            <LogoGalleryItem key={project.id} project={project} index={i} />
          ))}
        </div>
      ) : (
        <div className="space-y-16 md:space-y-24">
          {/* 2-Column Staggered Layout — Right Column Lifted Upwards */}
          {pairItems.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-14 gap-y-14 md:gap-y-20 items-start">
              {pairItems.map((project, i) => {
                const isRightLifted = i % 2 === 1;
                return (
                  <StaggeredCaseCard
                    key={project.id}
                    project={project}
                    index={i}
                    lifted={isRightLifted}
                  />
                );
              })}
            </div>
          )}

          {/* Clean Full-Width Horizontal Spotlight for Odd 3rd/1st Project */}
          {trailingSingle && (
            <PanoramicFeature
              project={trailingSingle}
              index={items.length - 1}
              isSoleItem={items.length === 1}
            />
          )}
        </div>
      )}
    </section>
  );
}

function CoverArtwork({ project }: { project: Project }) {
  if (project.coverImage) {
    return (
      <img
        src={project.coverImage}
        alt={project.title}
        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
      />
    );
  }
  return <ProjectVisualPreview type={project.previewType} />;
}

function StaggeredCaseCard({
  project,
  index,
  lifted,
}: {
  project: Project;
  index: number;
  lifted: boolean;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: lifted ? 22 : 42 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.14 }}
      transition={{
        duration: 0.65,
        delay: lifted ? 0.1 : 0,
        ease: [0.19, 1, 0.22, 1],
      }}
      whileHover={{ y: -8 }}
      className={`group relative ${lifted ? "md:mt-0" : "md:mt-16"}`}
    >
      <Link
        href={`/work/${project.slug}`}
        data-cursor-label="CASE STUDY"
        className="block space-y-5"
      >
        {/* Frameless Cover Artwork with Ambient Halo */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none -inset-4 absolute rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-2xl bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-accent)_18%,transparent),transparent_72%)]"
          />

          <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-surface shadow-[0_20px_60px_rgba(0,0,0,0.55)]">
            <CoverArtwork project={project} />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas/75 via-transparent to-transparent" />

            {/* Minimal Floating Corner Index */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-[11px] font-mono">
              <span className="px-2.5 py-1 rounded-full bg-canvas/80 backdrop-blur-md text-accent">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-canvas/75 backdrop-blur-md text-ink/80">
                {project.year}
              </span>
            </div>
          </div>
        </div>

        {/* Clean Unboxed Editorial Details */}
        <div className="space-y-3 pt-1">
          <div className="flex items-center justify-between gap-4">
            <span className="text-[11px] font-mono text-muted uppercase tracking-widest">
              {project.clientType}
            </span>
            <span className="text-xs font-mono text-accent opacity-80 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
              Case Study ↗
            </span>
          </div>

          <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink leading-[1.1] tracking-tight group-hover:text-accent transition-colors duration-300">
            {project.title}
          </h3>

          <p className="text-sm sm:text-base text-secondary font-body leading-relaxed line-clamp-2">
            {project.shortDescription}
          </p>

          <div className="pt-2 border-t border-line flex items-center justify-between text-[11px] font-mono text-muted">
            <span>{project.role}</span>
            <span>{project.tools.slice(0, 2).join(" · ")}</span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

function PanoramicFeature({
  project,
  index,
  isSoleItem,
}: {
  project: Project;
  index: number;
  isSoleItem: boolean;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.14 }}
      transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
      whileHover={{ y: -6 }}
      className="group relative"
    >
      <Link
        href={`/work/${project.slug}`}
        data-cursor-label="CASE STUDY"
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
      >
        <div className="lg:col-span-7 relative">
          <div
            aria-hidden="true"
            className="pointer-events-none -inset-5 absolute rounded-3xl opacity-35 group-hover:opacity-100 transition-opacity duration-700 blur-3xl bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--color-accent)_16%,transparent),transparent_75%)]"
          />
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-surface shadow-[0_24px_70px_rgba(0,0,0,0.6)]">
            <CoverArtwork project={project} />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas/65 via-transparent to-transparent" />
            <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-canvas/80 backdrop-blur-md text-[11px] font-mono text-accent">
              {isSoleItem
                ? "FEATURED WEB APP"
                : `${String(index + 1).padStart(2, "0")} · SPOTLIGHT`}
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-5">
          <div className="flex items-center gap-3 text-xs font-mono text-muted">
            <span className="text-accent">{project.year}</span>
            <span className="w-6 h-px bg-line group-hover:w-10 group-hover:bg-accent transition-all duration-300" />
            <span>{project.clientType}</span>
          </div>

          <h3 className="font-display font-bold text-3xl sm:text-4xl text-ink leading-[1.08] tracking-tight group-hover:text-accent transition-colors">
            {project.title}
          </h3>

          <p className="text-sm sm:text-base text-secondary font-body leading-relaxed">
            {project.shortDescription}
          </p>

          <p className="text-xs font-mono text-muted">
            {project.role} · {project.tools.slice(0, 3).join(" / ")}
          </p>

          <div className="pt-2">
            <span className="inline-flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-ink group-hover:text-accent transition-colors">
              <span>Explore Case Study</span>
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">
                →
              </span>
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

function LogoGalleryItem({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const isMiddleLifted = index % 3 === 1;
  return (
    <motion.figure
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.14 }}
      transition={{
        duration: 0.5,
        delay: index * 0.05,
        ease: [0.19, 1, 0.22, 1],
      }}
      whileHover={{ y: -6 }}
      className={`group ${isMiddleLifted ? "md:-mt-4" : "md:mt-4"}`}
    >
      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-canvas transition-shadow duration-500 group-hover:shadow-[0_20px_50px_color-mix(in_srgb,var(--color-accent)_12%,transparent)]">
        {project.coverImage ? (
          <img
            src={project.coverImage}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          <ProjectVisualPreview type={project.previewType} logoOnly />
        )}
      </div>

      <figcaption className="mt-3.5 pt-2.5 border-t border-line flex items-baseline justify-between gap-2">
        <span className="font-display font-semibold text-sm sm:text-base text-ink group-hover:text-accent transition-colors">
          {project.title}
        </span>
        <span className="text-[11px] font-mono text-muted flex-shrink-0">
          {String(index + 1).padStart(2, "0")}
        </span>
      </figcaption>
    </motion.figure>
  );
}

function KineticIndexView({ items }: { items: Project[] }) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pointerY, setPointerY] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);

  const activeProject = items.find((p) => p.id === hoveredId) ?? null;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!listRef.current) return;
    const rect = listRef.current.getBoundingClientRect();
    setPointerY(
      Math.max(40, Math.min(rect.height - 200, e.clientY - rect.top - 95))
    );
  };

  return (
    <motion.div
      ref={listRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setHoveredId(null)}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3, ease: [0.19, 1, 0.22, 1] }}
      className="relative divide-y divide-line border-b border-line"
    >
      <AnimatePresence>
        {activeProject && activeProject.coverImage && (
          <motion.div
            key={activeProject.id}
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0, y: pointerY }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="hidden lg:block pointer-events-none absolute right-16 top-0 z-20 w-[340px] aspect-[16/10] rounded-2xl overflow-hidden border border-line bg-surface shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
          >
            <img
              src={activeProject.coverImage}
              alt={activeProject.title}
              className="w-full h-full object-cover"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {items.map((project, idx) => {
        const isLogo = project.hasDetailPage === false;
        const rowContent = (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-6 sm:py-7 px-1">
            <div className="flex items-baseline gap-5 sm:gap-8 min-w-0">
              <span className="text-xs font-mono text-muted group-hover:text-accent transition-colors flex-shrink-0">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl text-ink group-hover:text-accent group-hover:translate-x-2 transition-all duration-300 truncate">
                {project.title}
              </h3>
            </div>

            <div className="flex items-center gap-5 sm:gap-8 pl-9 sm:pl-0 flex-shrink-0">
              <span className="text-xs font-mono text-muted">
                {project.primaryCategory}
              </span>
              <span className="text-xs font-mono text-muted">{project.year}</span>
              <span className="text-xs font-mono text-accent w-24 whitespace-nowrap text-right">
                {isLogo ? "Logo Mark" : "Case Study →"}
              </span>
            </div>
          </div>
        );

        return (
          <div
            key={project.id}
            onMouseEnter={() => setHoveredId(project.id)}
            className="group relative transition-colors hover:bg-surface/60"
          >
            {isLogo ? (
              <div className="block">{rowContent}</div>
            ) : (
              <Link href={`/work/${project.slug}`} className="block">
                {rowContent}
              </Link>
            )}
          </div>
        );
      })}
    </motion.div>
  );
}
