"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem, fadeInUp } from "@/lib/animations";
import { skillCategories, tools } from "@/lib/data/skills";
import { profile } from "@/lib/data/profile";

export default function AboutDetails() {
  const [activeCat, setActiveCat] = useState(0);

  return (
    <div className="bg-canvas">
      {/* ─── My Journey ─── */}
      <section className="py-20 md:py-28 bg-surface border-y border-line">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4">
              <p className="text-accent font-mono text-xs tracking-widest uppercase mb-3">
                My Journey
              </p>
              <h2 className="font-display font-bold text-3xl md:text-5xl text-ink leading-tight tracking-tight">
                How I Got{" "}
                <span className="text-gradient-lime">
                  Here.
                </span>
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-5 text-secondary font-body text-base md:text-lg leading-relaxed">
              {profile.journeyParagraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Interactive Skills Explorer ─── */}
      <section className="py-20 md:py-28">
        <div className="container-editorial">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-accent font-mono text-xs tracking-widest uppercase mb-3">
                Skills &amp; Toolkit
              </p>
              <h2 className="font-display font-bold text-4xl md:text-5xl text-ink tracking-tight">
                Capabilities{" "}
                <span className="text-gradient-lime">
                  Matrix
                </span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {skillCategories.map((cat, idx) => (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => setActiveCat(idx)}
                  className={`px-4 py-2 rounded-full text-xs font-mono transition-colors ${
                    activeCat === idx
                      ? "bg-accent text-accent-ink font-medium"
                      : "bg-surface border border-line text-secondary hover:text-ink"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-14">
            {skillCategories[activeCat].skills.map((skill) => (
              <div
                key={skill.name}
                className="bg-surface border border-line rounded-xl p-5 flex items-center justify-between gap-6"
              >
                <span className="font-display font-semibold text-base text-ink">
                  {skill.name}
                </span>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((dot) => (
                    <span
                      key={dot}
                      className={`w-5 h-1.5 rounded-full transition-colors ${
                        dot <= skill.level ? "bg-accent" : "bg-line"
                      }`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-line">
            <p className="text-xs font-mono text-muted uppercase tracking-widest mb-5">
              Daily Tools
            </p>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.15 }}
              className="flex flex-wrap gap-2.5"
            >
              {tools.map((tool) => (
                <motion.span
                  key={tool.name}
                  variants={staggerItem}
                  className={`text-xs font-mono px-4 py-2 rounded-full border transition-colors ${
                    tool.proficiency === "Expert"
                      ? "border-line-strong bg-surface text-ink"
                      : "border-line bg-surface text-secondary"
                  }`}
                >
                  {tool.name}
                  {tool.proficiency === "Expert" && (
                    <span className="ml-1.5 text-accent">★</span>
                  )}
                </motion.span>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── Education & Interests ─── */}
      <section className="py-20 md:py-28 bg-surface border-t border-line">
        <div className="container-editorial grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-accent font-mono text-xs tracking-widest uppercase">
              Education &amp; Credentials
            </p>
            {profile.education.map((item, i) => {
              const certHref = "href" in item ? item.href : undefined;
              const content = (
                <>
                  <span className="text-xs font-mono text-muted sm:w-16 flex-shrink-0 pt-1">
                    {item.year}
                  </span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <p className="text-accent text-xs font-mono uppercase tracking-widest">
                        {item.institution}
                      </p>
                      {certHref && (
                        <span className="text-[11px] font-mono text-accent opacity-80 group-hover:opacity-100 transition-opacity">
                          View Certificate ↗
                        </span>
                      )}
                    </div>
                    <h3 className="font-display font-bold text-lg text-ink group-hover:text-accent transition-colors mb-2">
                      {item.credential}
                    </h3>
                    <p className="text-sm text-secondary font-body leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </>
              );

              return (
                <motion.div
                  key={i}
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: false, amount: 0.2 }}
                >
                  {certHref ? (
                    <a
                      href={certHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor-label="CERT"
                      className="group bg-surface border border-line hover:border-accent/70 rounded-2xl p-6 md:p-8 flex flex-col sm:flex-row gap-4 sm:gap-8 transition-colors"
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="bg-surface border border-line rounded-2xl p-6 md:p-8 flex flex-col sm:flex-row gap-4 sm:gap-8">
                      {content}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

          <div className="lg:col-span-5">
            <p className="text-accent font-mono text-xs tracking-widest uppercase mb-6">
              Beyond the Screen
            </p>
            <div className="bg-surface border border-line rounded-2xl p-6 md:p-8">
              <div className="flex flex-wrap gap-2.5">
                {profile.interests.map((interest) => (
                  <span
                    key={interest}
                    className="text-xs font-body text-secondary bg-canvas border border-line px-4 py-2 rounded-full hover:border-accent hover:text-accent transition-colors"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
