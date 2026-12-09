"use client";
import { useState, useEffect } from "react";
import Magnetic from "@/components/ui/Magnetic";
import { profile } from "@/lib/data/profile";

const SIGNATURE = "SAHIL JADWANI";

const footerLinks = [
  { label: "Home", href: "#top" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const [year, setYear] = useState(2026);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const getLetterOffset = (idx: number) => {
    if (hoveredIdx === null) return 0;
    const dist = Math.abs(idx - hoveredIdx);
    if (dist === 0) return -12;
    if (dist === 1) return -7;
    if (dist === 2) return -3;
    return 0;
  };

  const copyEmail = () => {
    navigator.clipboard?.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="bg-canvas border-t border-line pt-20 pb-10 overflow-hidden">
      <div className="container-editorial">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-line">
          {/* Brand */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
                <span className="font-display font-extrabold text-accent-ink text-sm">
                  {profile.initials}
                </span>
              </div>
              <div>
                <span className="font-display font-bold text-ink text-lg block leading-none transition-all duration-300 hover:drop-shadow-[0_0_8px_color-mix(in srgb, var(--color-accent) 22%, transparent)]">
                  {profile.name}
                </span>
                <span className="text-[11px] font-mono text-muted">{profile.title}</span>
              </div>
            </div>
            <p className="text-secondary text-sm font-body leading-relaxed max-w-sm">
              {profile.tagline}
            </p>
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-surface border border-line">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-xs font-mono text-secondary">
                {profile.availabilityLabel}
              </span>
            </div>
          </div>

          {/* Sitemap */}
          <div className="md:col-span-3">
            <h4 className="font-mono text-[11px] text-muted tracking-widest uppercase mb-5">
              Index
            </h4>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-3">
              {footerLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-secondary hover:text-accent transition-colors font-body link-underline"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-4">
            <h4 className="font-mono text-[11px] text-muted tracking-widest uppercase mb-5">
              Connect
            </h4>
            <div className="space-y-3 mb-6">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="font-display font-semibold text-base text-ink hover:text-accent transition-colors"
                >
                  {profile.email}
                </a>
                <Magnetic strength={0.18}>
                  <button
                    type="button"
                    onClick={copyEmail}
                    data-cursor-label="COPY"
                    className="text-[11px] font-mono px-2.5 py-1 rounded-full border border-line text-secondary hover:border-accent hover:text-accent transition-colors"
                  >
                    {copied ? "Copied ✓" : "Copy"}
                  </button>
                </Magnetic>
              </div>

              <div>
                <a
                  href={profile.phoneHref}
                  className="inline-flex items-center gap-2 font-mono text-sm text-secondary hover:text-accent transition-colors"
                >
                  <span>Call / WhatsApp:</span>
                  <span className="text-ink hover:text-accent">
                    {profile.phone}
                  </span>
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {profile.socials.map((s) => {
                const isExternal = s.href.startsWith("http");
                const cls =
                  "text-xs text-secondary border border-line bg-surface px-3.5 py-1.5 rounded-full hover:border-accent hover:text-accent transition-colors font-body";
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className={cls}
                  >
                    {s.label} ↗
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Oversized Vertical-Gradient & Pointer-Lift Signature */}
        <div
          onMouseLeave={() => setHoveredIdx(null)}
          className="relative py-12 md:py-16 border-b border-line select-none overflow-hidden group cursor-pointer"
        >
          {/* Ambient vertical backdrop glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <div className="w-[65%] h-20 rounded-full bg-gradient-to-b from-accent/14 via-accent/8 to-transparent blur-[64px] opacity-65 group-hover:opacity-100 transition-opacity duration-500" />
          </div>

          <p
            className="relative z-10 font-display font-bold text-[10.5vw] md:text-[8.2vw] leading-[0.95] tracking-tighter text-center whitespace-nowrap flex items-center justify-center"
          >
            <span className="sr-only">{SIGNATURE}</span>
            {SIGNATURE.split("").map((char, idx) =>
              char === " " ? (
                <span key={idx} aria-hidden="true" className="inline-block w-[0.26em]" />
              ) : (
                <span
                  key={idx}
                  aria-hidden="true"
                  onMouseEnter={() => setHoveredIdx(idx)}
                  style={{
                    transform: `translateY(${getLetterOffset(idx)}px)`,
                    backgroundImage:
                      "linear-gradient(to bottom, var(--color-ink) 0%, var(--color-accent) 54%, var(--color-line) 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                  className="inline-block transition-transform duration-300 ease-out will-change-transform"
                >
                  {char}
                </span>
              )
            )}
          </p>
        </div>

        {/* Bottom Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs font-mono text-muted">
          <p>© {year} {profile.name}. Crafted with intent.</p>
          <p>UI/UX · INTERACTION · SYSTEMS</p>
        </div>
      </div>
    </footer>
  );
}
