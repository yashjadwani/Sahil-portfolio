"use client";
import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Download } from "lucide-react";
import { experience } from "@/lib/data/experience";
import { profile } from "@/lib/data/profile";
import Magnetic from "@/components/ui/Magnetic";

export default function ExperienceTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 60%"],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="py-24 md:py-36 bg-surface border-y border-line">
      <div className="container-editorial">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-16">
          <div>
            <motion.p
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              className="text-secondary font-mono text-xs tracking-widest uppercase mb-3"
            >
              04 / Career Timeline
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
              className="font-display font-bold text-4xl sm:text-5xl md:text-6xl text-ink leading-[1.02] tracking-tight"
            >
              Professional{" "}
              <span className="text-highlight">Journey</span>
            </motion.h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Magnetic strength={0.2}>
              <a
                href={profile.resumeUrl}
                download="Sahil-Harish-Jadwani-Resume.pdf"
                data-cursor-label="PDF"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest bg-accent text-accent-ink font-medium px-5 py-3 rounded-full hover:bg-accent-hover transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Resume</span>
              </a>
            </Magnetic>
            <Magnetic strength={0.2}>
              <Link
                href="/experience"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-secondary border border-line px-5 py-3 rounded-full hover:border-accent hover:text-accent transition-colors"
              >
                Full Timeline →
              </Link>
            </Magnetic>
          </div>
        </div>

        <div ref={containerRef} className="relative">
          {/* Base line aligned exactly at x=12px (mobile) / x=200px (md+) */}
          <div className="absolute left-3 md:left-[200px] top-3 bottom-3 w-px bg-line" />
          {/* Scroll-driven active accent progress line */}
          <motion.div
            style={{ scaleY: lineScaleY, transformOrigin: "top" }}
            className="absolute left-3 md:left-[200px] top-3 bottom-3 w-px bg-accent"
          />

          <div className="space-y-12">
            {experience.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.65, delay: i * 0.08, ease: [0.19, 1, 0.22, 1] }}
                className="relative flex flex-col md:flex-row md:items-start gap-4 md:gap-0 pl-9 md:pl-0"
              >
                {/* Node dot centered directly on the vertical line */}
                <div className="absolute left-3 md:left-[200px] top-3 w-3 h-3 rounded-full bg-accent -translate-x-1/2 z-10 ring-4 ring-surface" />

                {/* Left meta block: strictly ends 36px before the x=200px spine */}
                <div className="md:w-[200px] md:flex-shrink-0 md:pr-9 md:text-right pt-1.5">
                  <span className="text-xs font-mono text-secondary block whitespace-nowrap">
                    {item.period}
                  </span>
                  <span
                    className={`text-[11px] font-mono mt-2 inline-block px-2.5 py-0.5 rounded-full border ${
                      item.type === "Full-time"
                        ? "text-secondary border-line-strong"
                        : item.type === "Internship"
                        ? "text-muted border-line"
                        : "text-secondary border-line"
                    }`}
                  >
                    {item.type}
                  </span>
                </div>

                {/* Right card: strictly starts 40px after the x=200px spine */}
                <div className="md:flex-1 md:pl-10">
                  <div className="rounded-2xl bg-surface border border-line hover:border-line-strong p-6 md:p-8 transition-colors">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                      <h3 className="font-display font-bold text-xl md:text-2xl text-ink">
                        {item.role}
                      </h3>
                      <span className="text-xs font-mono text-muted">{item.location}</span>
                    </div>
                    <p className="text-secondary text-sm font-mono mb-3">{item.company}</p>
                    <p className="text-secondary text-sm font-body leading-relaxed mb-5">
                      {item.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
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

        {/* Bottom Resume Action Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mt-14 pt-10 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div>
            <p className="font-display font-bold text-lg text-ink">
              Looking for a detailed role &amp; credentials breakdown?
            </p>
            <p className="text-xs font-mono text-secondary mt-1">
              Download the complete PDF resume or explore the full career view.
            </p>
          </div>
          <Magnetic strength={0.2}>
            <a
              href={profile.resumeUrl}
              download="Sahil-Harish-Jadwani-Resume.pdf"
              data-cursor-label="PDF"
              className="group inline-flex items-center gap-2.5 bg-accent text-accent-ink font-display font-bold px-6 py-3.5 rounded-full text-xs tracking-wide uppercase hover:bg-accent-hover transition-colors flex-shrink-0"
            >
              <Download className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              <span>Download Resume (PDF)</span>
            </a>
          </Magnetic>
        </motion.div>
      </div>
    </section>
  );
}
