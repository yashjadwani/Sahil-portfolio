"use client";
import { useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { getFeaturedProjects, projects } from "@/lib/data/projects";
import ProjectVisualPreview from "@/components/ui/ProjectVisualPreview";
import SpotlightCard from "@/components/ui/SpotlightCard";
import Magnetic from "@/components/ui/Magnetic";
import { useCaseStudy } from "@/components/work/CaseStudyProvider";

gsap.registerPlugin(ScrollTrigger);

const featuredProjects = getFeaturedProjects();

export default function SelectedWork() {
  const { openCaseStudy } = useCaseStudy();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!wrapperRef.current || !trackRef.current) return;
      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const track = trackRef.current!;
          const getScrollDistance = () =>
            Math.max(0, track.scrollWidth - track.parentElement!.clientWidth);

          gsap.to(track, {
            x: () => -getScrollDistance(),
            ease: "none",
            scrollTrigger: {
              trigger: wrapperRef.current,
              start: "top top",
              end: "bottom bottom",
              scrub: 1,
              invalidateOnRefresh: true,
            },
          });
        }
      );

      return () => mm.revert();
    },
    { scope: wrapperRef }
  );

  return (
    <section className="relative">
      {/* Desktop Sticky GSAP Horizontal Showcase */}
      <div
        ref={wrapperRef}
        className="hidden lg:block relative h-[320vh]"
      >
        <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden py-16">
          <div className="container-editorial flex items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-accent font-mono text-xs tracking-widest uppercase mb-3">
                01 / Selected Work
              </p>
              <h2 className="font-display font-bold text-5xl xl:text-6xl text-ink leading-[1.02] tracking-tight">
                Crafted{" "}
                <span className="text-gradient-lime">
                  Case Studies
                </span>
              </h2>
            </div>

            <div className="flex items-center gap-6">
              <span className="text-xs font-mono text-muted uppercase tracking-widest">
                Scroll to glide horizontally →
              </span>
              <Magnetic strength={0.2}>
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-secondary border border-line px-5 py-3 rounded-full hover:border-accent hover:text-accent transition-colors"
                >
                  All {projects.length} Projects →
                </a>
              </Magnetic>
            </div>
          </div>

          <div className="container-editorial overflow-visible">
            <div ref={trackRef} className="flex gap-6 w-max will-change-transform">
              {featuredProjects.map((project, i) => (
                <button
                  type="button"
                  key={project.id}
                  onClick={() => openCaseStudy(project.slug)}
                  className="block w-[540px] xl:w-[600px] flex-shrink-0 text-left"
                >
                  <SpotlightCard
                    cursorLabel="CASE STUDY"
                    accentColor="color-mix(in srgb, var(--color-accent) 14%, transparent)"
                    className="group h-full rounded-2xl border border-line bg-surface hover:border-line-strong p-6 transition-colors duration-300"
                  >
                    <div className="h-[270px] xl:h-[300px] rounded-xl overflow-hidden border border-line bg-canvas mb-6">
                      {project.coverImage ? (
                        <img
                          src={project.coverImage}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <ProjectVisualPreview type={project.previewType} />
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-4 mb-3">
                      <span className="text-[11px] font-mono text-accent border border-line bg-surface px-2.5 py-0.5 rounded-full">
                        {project.primaryCategory}
                      </span>
                      <span className="text-xs font-mono text-muted">
                        0{i + 1} · {project.year}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-2xl xl:text-3xl text-ink group-hover:text-accent transition-colors mb-2">
                      {project.title}
                    </h3>
                    <p className="text-sm text-secondary font-body leading-relaxed line-clamp-2">
                      {project.shortDescription}
                    </p>
                  </SpotlightCard>
                </button>
              ))}

              {/* End Archive Card */}
              <a
                href="#work"
                className="w-[340px] flex-shrink-0 rounded-2xl border border-dashed border-line bg-surface hover:border-accent transition-colors p-8 flex flex-col justify-between group"
              >
                <span className="text-xs font-mono text-accent uppercase tracking-widest">
                  Full Archive
                </span>
                <div>
                  <p className="font-display font-extrabold text-4xl text-ink group-hover:text-accent transition-colors mb-3">
                    Explore All {projects.length} Projects
                  </p>
                  <p className="text-sm text-secondary font-body">
                    Browse by category: Mobile Apps, Websites, and Web App case studies.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-xs font-mono text-ink group-hover:text-accent">
                  View Category Archive →
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Tablet / Mobile Vertical Stack (Top 3 + View All CTA) */}
      <div className="lg:hidden py-20 sm:py-24 container-editorial">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="text-accent font-mono text-xs tracking-widest uppercase mb-3">
              01 / Selected Work
            </p>
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-ink leading-[1.02] tracking-tight">
              Crafted{" "}
              <span className="text-gradient-lime">
                Case Studies
              </span>
            </h2>
          </div>
          <a
            href="#work"
            className="text-xs font-mono uppercase tracking-widest text-accent"
          >
            View All {projects.length} Projects →
          </a>
        </div>

        <div className="space-y-5">
          {featuredProjects.slice(0, 3).map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.55, delay: i * 0.06, ease: [0.19, 1, 0.22, 1] }}
            >
              <button
                type="button"
                onClick={() => openCaseStudy(project.slug)}
                className="block w-full text-left"
              >
                <div className="group rounded-2xl border border-line bg-surface hover:border-line-strong p-4 sm:p-5 space-y-4 transition-colors">
                  <div className="h-48 sm:h-52 rounded-xl overflow-hidden border border-line bg-canvas">
                    {project.coverImage ? (
                      <img
                        src={project.coverImage}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <ProjectVisualPreview type={project.previewType} compact />
                    )}
                  </div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-muted">
                    <span className="truncate text-accent">{project.primaryCategory}</span>
                    <span className="flex-shrink-0">0{i + 1}</span>
                  </div>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-ink group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-secondary font-body leading-relaxed">
                    {project.shortDescription}
                  </p>
                </div>
              </button>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <a
            href="#work"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-accent text-accent-ink font-display font-bold px-7 py-4 rounded-full text-xs uppercase tracking-widest hover:bg-accent-hover transition-colors"
          >
            View All {projects.length} Projects →
          </a>
        </div>
      </div>
    </section>
  );
}
