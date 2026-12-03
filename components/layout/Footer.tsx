"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Magnetic from "@/components/ui/Magnetic";
import { profile } from "@/lib/data/profile";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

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
                <span className="font-display font-bold text-ink text-lg block leading-none transition-all duration-300">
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
                  <Link
                    href={l.href}
                    className="text-sm text-secondary hover:text-accent transition-colors font-body link-underline"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-4">
            <h4 className="font-mono text-[11px] text-muted tracking-widest uppercase mb-5">
              Connect
            </h4>
            <div className="flex flex-wrap items-center gap-3 mb-6">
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

            <div className="flex flex-wrap gap-3">
              {profile.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="text-xs text-secondary border border-line bg-surface px-3.5 py-1.5 rounded-full hover:border-accent hover:text-accent transition-colors font-body"
                >
                  {s.label} ↗
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Oversized Signature */}
        <div className="relative py-10 md:py-14 border-b border-line select-none overflow-hidden group">
          <p className="relative z-10 font-display font-bold text-[10.5vw] md:text-[8.2vw] leading-[0.9] tracking-tighter text-center whitespace-nowrap transition-colors duration-500 text-line-strong group-hover:text-ink/90">
            SAHIL{" "}
            <span className="text-line-strong group-hover:text-accent transition-colors duration-500">
              JADWANI
            </span>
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
