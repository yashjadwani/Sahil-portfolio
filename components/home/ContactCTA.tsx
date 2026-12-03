"use client";
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Magnetic from "@/components/ui/Magnetic";
import { profile } from "@/lib/data/profile";

export default function ContactCTA() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative py-28 md:py-40 overflow-hidden bg-surface border-t border-line">
      <div className="container-editorial relative z-10 text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          className="text-secondary font-mono text-xs tracking-widest uppercase mb-5"
        >
          05 / Let&apos;s Collaborate
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.19, 1, 0.22, 1] }}
          className="font-display font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-ink leading-[0.98] tracking-tight mb-7"
        >
          Have an Idea?
          <br />
          <span className="text-highlight">
            Let&apos;s Shape It.
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="text-secondary text-base md:text-lg font-body max-w-xl mx-auto mb-12"
        >
          Whether you need a zero-to-one product design partner, a scalable design system,
          or an expressive digital flagship—I&apos;d love to collaborate.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3.5 sm:gap-4"
        >
          <Magnetic strength={0.24} className="w-full sm:w-auto">
            <Link
              href="/contact"
              data-cursor-label="HELLO"
              className="w-full sm:w-auto justify-center group inline-flex items-center gap-3 bg-accent text-accent-ink font-display font-bold px-8 py-4 rounded-full text-sm tracking-wide hover:bg-accent-hover transition-colors duration-300"
            >
              Start a Project
              <span className="group-hover:translate-x-1 transition-transform duration-300">
                →
              </span>
            </Link>
          </Magnetic>

          <Magnetic strength={0.2} className="w-full sm:w-auto">
            <button
              type="button"
              onClick={handleCopy}
              data-cursor-label="COPY"
              className="w-full sm:w-auto justify-center inline-flex items-center gap-3 border border-line-strong bg-canvas text-ink font-mono px-6 sm:px-7 py-4 rounded-full text-xs sm:text-sm hover:border-accent hover:text-accent transition-colors duration-300 break-all"
            >
              <span>{copied ? "Copied to clipboard ✓" : profile.email}</span>
            </button>
          </Magnetic>
        </motion.div>
      </div>
    </section>
  );
}
