"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Download } from "lucide-react";
import { experience } from "@/lib/data/experience";
import { profile } from "@/lib/data/profile";
import Magnetic from "@/components/ui/Magnetic";

const typeColors: Record<string, string> = {
  "Full-time": "text-secondary border-line-strong",
  Freelance: "text-muted border-line",
  Contract: "text-ink border-line-strong",
  Internship: "text-secondary border-line",
};

export default function ExperiencePageClient() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 70%"],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div className="pt-24 md:pt-28 bg-canvas min-h-screen">
      {/* Header */}
      <section className="pt-8 pb-16 border-b border-line">
        <div className="container-editorial flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-secondary font-mono text-xs tracking-widest uppercase mb-4"
            >
              Professional Experience
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: [0.19, 1, 0.22, 1] }}
              className="font-display font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-ink leading-[0.95] tracking-tight mb-6"
            >
              Career{" "}
              <span className="text-highlight">Timeline.</span>
            </motion.h1>
            <p className="text-secondary text-base md:text-lg font-body max-w-2xl leading-relaxed">
              A visual record of product design roles, design systems leadership, and creative
              collaborations shaping intuitive digital products.
            </p>
          </div>

          <Magnetic strength={0.2}>
            <a
              href={profile.resumeUrl}
              download="Sahil-Harish-Jadwani-Resume.pdf"
              data-cursor-label="PDF"
              className="group inline-flex items-center gap-3 bg-accent text-accent-ink font-display font-bold px-7 py-4 rounded-full text-sm tracking-wide hover:bg-accent-hover transition-colors duration-300 flex-shrink-0"
            >
              <Download className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              <span>Download Resume</span>
            </a>
          </Magnetic>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 md:py-28">
        <div className="container-editorial">
          <div ref={timelineRef} className="relative">
            {/* Base line aligned exactly at x=12px (mobile) / x=210px (md+) */}
            <div className="absolute left-3 md:left-[210px] top-3 bottom-3 w-px bg-line" />
            <motion.div
              style={{ scaleY: lineScaleY, transformOrigin: "top" }}
              className="absolute left-3 md:left-[210px] top-3 bottom-3 w-px bg-accent"
            />

            <div className="space-y-14">
              {experience.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.7, delay: i * 0.08, ease: [0.19, 1, 0.22, 1] }}
                  className="relative flex flex-col md:flex-row md:items-start gap-4 md:gap-0 pl-9 md:pl-0"
                >
                  {/* Dot centered directly on the vertical line */}
                  <div className="absolute left-3 md:left-[210px] top-3 w-3 h-3 rounded-full bg-accent -translate-x-1/2 z-10 ring-4 ring-canvas" />

                  {/* Left meta column: strictly ends 36px left of x=210px */}
                  <div className="md:w-[210px] md:flex-shrink-0 md:pr-9 md:text-right pt-1.5">
                    <span className="text-xs font-mono text-ink block mb-2 whitespace-nowrap">
                      {item.period}
                    </span>
                    <span
                      className={`text-[11px] font-mono border px-3 py-1 rounded-full inline-block ${typeColors[item.type]}`}
                    >
                      {item.type}
                    </span>
                    <p className="text-xs text-muted font-mono mt-2.5">{item.location}</p>
                  </div>

                  {/* Right card column: strictly starts 40px right of x=210px */}
                  <div className="md:flex-1 md:pl-10">
                    <div className="bg-surface border border-line hover:border-line-strong rounded-2xl p-6 md:p-8 transition-colors">
                      <p className="text-secondary text-xs font-mono uppercase tracking-widest mb-2">
                        {item.company}
                      </p>
                      <h2 className="font-display font-bold text-2xl md:text-3xl text-ink mb-3">
                        {item.role}
                      </h2>
                      <p className="text-secondary text-sm md:text-base font-body leading-relaxed mb-6">
                        {item.description}
                      </p>

                      <div className="mb-6">
                        <p className="text-[11px] font-mono text-muted uppercase tracking-widest mb-3">
                          Key Responsibilities
                        </p>
                        <ul className="space-y-2">
                          {item.responsibilities.map((r, j) => (
                            <li key={j} className="flex items-start gap-3 text-sm text-secondary font-body">
                              <span className="text-muted mt-0.5 flex-shrink-0">▸</span>
                              <span>{r}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {item.achievements.length > 0 && (
                        <div className="mb-6 bg-surface border border-line rounded-xl p-4">
                          <p className="text-[11px] font-mono text-secondary uppercase tracking-widest mb-2">
                            Outcomes &amp; Highlights
                          </p>
                          <ul className="space-y-1.5">
                            {item.achievements.map((a, j) => (
                              <li key={j} className="flex items-start gap-2.5 text-sm text-ink/80 font-body">
                                <span className="text-muted mt-0.5 flex-shrink-0">★</span>
                                <span>{a}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="flex flex-wrap gap-2 pt-4 border-t border-line">
                        {item.skills.map((skill, idx) => (
                          <span
                            key={`${skill}-${idx}`}
                            className="text-xs text-secondary bg-canvas border border-line px-3 py-1 rounded-full font-body"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Bottom Resume Banner */}
          <div className="mt-16 rounded-2xl bg-surface border border-line p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-mono text-secondary uppercase tracking-widest mb-2">
                Curriculum Vitae
              </p>
              <h3 className="font-display font-bold text-xl md:text-2xl text-ink">
                Need an offline copy of my experience?
              </h3>
            </div>
            <Magnetic strength={0.2}>
              <a
                href={profile.resumeUrl}
                download="Sahil-Harish-Jadwani-Resume.pdf"
                data-cursor-label="PDF"
                className="group inline-flex items-center gap-3 bg-accent text-accent-ink font-display font-bold px-7 py-4 rounded-full text-sm tracking-wide hover:bg-accent-hover transition-colors flex-shrink-0"
              >
                <Download className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                <span>Download Resume</span>
              </a>
            </Magnetic>
          </div>
        </div>
      </section>
    </div>
  );
}
