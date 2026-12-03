"use client";
import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { Download } from "lucide-react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Torus } from "@react-three/drei";
import * as THREE from "three";
import { fadeInUp, wordReveal } from "@/lib/animations";
import Magnetic from "@/components/ui/Magnetic";
import { profile } from "@/lib/data/profile";

// ─── Subtle 3D Orbital Ring Behind Portrait ───────────────
function AmbientOrbitalRing({ wireframe }: { wireframe: boolean }) {
  const ringRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);

  // The ring is painted from the same token as the rest of the page, read once
  // on mount. Doing it imperatively keeps the palette single-source without a
  // state round-trip.
  useEffect(() => {
    const material = materialRef.current;
    if (!material) return;
    const accent = getComputedStyle(document.documentElement)
      .getPropertyValue("--color-accent")
      .trim();
    if (!accent) return;
    material.color.setStyle(accent);
    material.emissive.setStyle(accent);
    material.opacity = 0.45;
  }, []);

  useFrame(({ clock, mouse }) => {
    if (!ringRef.current) return;
    const t = clock.getElapsedTime();
    ringRef.current.rotation.x = 0.6 + Math.sin(t * 0.4) * 0.15 + mouse.y * 0.15;
    ringRef.current.rotation.y = t * 0.25 + mouse.x * 0.2;
  });

  return (
    <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.35}>
      <Torus ref={ringRef} args={[1.95, 0.025, 16, 100]}>
        <meshStandardMaterial
          ref={materialRef}
          emissiveIntensity={0.45}
          wireframe={wireframe}
          transparent
          opacity={0}
        />
      </Torus>
    </Float>
  );
}

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const isInView = useInView(heroRef, { amount: 0.08 });
  const [showGuides, setShowGuides] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      (window as unknown as { __sjPreloaderDone?: boolean }).__sjPreloaderDone
    ) {
      setReady(true);
      return;
    }
    const onDone = () => setReady(true);
    window.addEventListener("sj-preloader-done", onDone);
    const fallback = setTimeout(() => setReady(true), 1600);
    return () => {
      window.removeEventListener("sj-preloader-done", onDone);
      clearTimeout(fallback);
    };
  }, []);

  const show = ready && isInView;

  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 8, ry: x * 10 });
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex flex-col justify-between pt-24 md:pt-28 pb-10 overflow-hidden bg-canvas"
    >
      {/* Ambient edge vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,var(--color-canvas)_95%)] z-[1]" />

      {/* Main Aligned Grid */}
      <div className="container-editorial relative z-10 flex-1 flex items-center py-6 lg:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center w-full">
          {/* Left Column: Editorial Typography */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={show ? { opacity: 1, x: 0 } : { opacity: 0, x: -24 }}
              transition={{ duration: 0.6, delay: 0.05, ease: [0.19, 1, 0.22, 1] }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="inline-block w-8 h-px bg-accent" />
              <span className="text-secondary font-mono text-xs tracking-widest uppercase">
                Hello, I&apos;m {profile.name}
              </span>
            </motion.div>

            {/* Kinetic Mixed Editorial Headline */}
            <h1 className="mb-7 space-y-1">
              <span className="block overflow-hidden">
                <motion.span
                  custom={0.12}
                  variants={wordReveal}
                  initial="hidden"
                  animate={show ? "visible" : "hidden"}
                  className="block font-display font-extrabold text-5xl sm:text-6xl md:text-7xl xl:text-[5.5rem] leading-[0.94] tracking-tight text-ink"
                >
                  DESIGNING
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  custom={0.22}
                  variants={wordReveal}
                  initial="hidden"
                  animate={show ? "visible" : "hidden"}
                  className="block font-display font-bold text-5xl sm:text-6xl md:text-7xl xl:text-[5.5rem] leading-[0.94] tracking-tight text-highlight"
                >
                  DIGITAL
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  custom={0.32}
                  variants={wordReveal}
                  initial="hidden"
                  animate={show ? "visible" : "hidden"}
                  className="block font-display font-extrabold text-5xl sm:text-6xl md:text-7xl xl:text-[5.5rem] leading-[0.94] tracking-tight text-ink"
                >
                  EXPERIENCES.
                </motion.span>
              </span>
            </h1>

            <motion.p
              custom={0.38}
              variants={fadeInUp}
              initial="hidden"
              animate={show ? "visible" : "hidden"}
              className="text-secondary text-base md:text-lg font-body leading-relaxed max-w-xl mb-8"
            >
              {profile.tagline} Crafting intuitive interfaces, scalable design
              systems, and expressive web journeys from {profile.location}.
            </motion.p>

            {/* Aligned Metadata Badges */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-wrap items-center gap-3 mb-10"
            >
              <span className="inline-flex items-center gap-2 text-xs font-mono text-secondary px-3.5 py-1.5 rounded-full bg-surface border border-line">
                <span className="w-1.5 h-1.5 rounded-full bg-muted" />
                Based in {profile.location}
              </span>
              <span className="inline-flex items-center gap-2 text-xs font-mono text-ink px-3.5 py-1.5 rounded-full bg-surface border border-line">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                {profile.availabilityShort}
              </span>
              <span className="inline-flex items-center gap-2 text-xs font-mono text-secondary px-3.5 py-1.5 rounded-full bg-surface border border-line">
                UI/UX · Systems · Motion
              </span>
            </motion.div>

            {/* Magnetic CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.6, delay: 0.52 }}
              className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4"
            >
              <Magnetic strength={0.22} className="w-full sm:w-auto">
                <a
                  href={profile.resumeUrl}
                  download="Sahil-Harish-Jadwani-Resume.pdf"
                  data-cursor-label="PDF"
                  className="w-full sm:w-auto justify-center group inline-flex items-center gap-3 bg-accent text-accent-ink font-display font-bold px-7 py-4 rounded-full text-sm tracking-wide hover:bg-accent-hover transition-colors duration-300"
                >
                  <Download className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                  <span>Download Resume</span>
                </a>
              </Magnetic>
              <Magnetic strength={0.22} className="w-full sm:w-auto">
                <Link
                  href="/contact"
                  className="w-full sm:w-auto justify-center inline-flex items-center gap-3 border border-line-strong bg-surface text-ink font-display font-semibold px-7 py-4 rounded-full text-sm hover:border-accent hover:text-accent transition-colors duration-300"
                >
                  Let&apos;s Talk
                </Link>
              </Magnetic>
            </motion.div>
          </div>

          {/* Right Column: Interactive Character Portrait Stage + 3D Ambient Layer */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={show ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.19, 1, 0.22, 1] }}
            className="lg:col-span-5 relative"
            style={{ perspective: 900 }}
          >
            <motion.div
              onMouseMove={handlePointerMove}
              onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
              animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
              transition={{ type: "spring", stiffness: 180, damping: 20 }}
              data-cursor-label="DESIGNER"
              className="relative h-[370px] sm:h-[450px] lg:h-[520px] w-full rounded-3xl border border-line bg-surface overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.7)]"
            >
              {/* Subtle Ambient 3D Particle & Orbital Canvas */}
              <div className="absolute inset-0 z-0 pointer-events-none opacity-80">
                <Canvas
                  camera={{ position: [0, 0, 4.4], fov: 45 }}
                  gl={{ antialias: true, alpha: true }}
                  style={{ background: "transparent" }}
                >
                  <ambientLight intensity={0.4} />
                  <AmbientOrbitalRing wireframe={showGuides} />
                </Canvas>
              </div>

              {/* Character Portrait */}
              <img
                src={profile.portraitImage}
                alt={profile.portraitAlt}
                loading="eager"
                className="relative z-[2] w-full h-full object-cover object-top scale-[1.02] transition-transform duration-700"
              />

              {/* Smooth Bottom Editorial Vignette */}
              <div className="absolute inset-0 z-[3] pointer-events-none bg-gradient-to-t from-canvas via-canvas/20 to-transparent" />

              {/* Figma-Style Interactive UI Spec Overlay (Toggled by user) */}
              {showGuides && (
                <div className="absolute inset-0 z-[4] pointer-events-none">
                  <div className="absolute inset-4 border border-dashed border-accent/60 rounded-2xl" />
                  <div className="absolute top-1/2 left-0 right-0 h-px bg-accent/30" />
                  <div className="absolute left-1/2 top-0 bottom-0 w-px bg-accent/30" />
                  <span className="absolute top-6 right-6 text-[10px] font-mono bg-accent text-accent-ink px-2 py-0.5 rounded">
                    GRID: 12-COL · 64PX
                  </span>
                </div>
              )}

              {/* Top HUD Header */}
              <div className="absolute top-4 left-4 right-4 z-[5] flex items-center justify-between pointer-events-none">
                <span className="inline-flex items-center gap-2 text-[10px] font-mono text-ink bg-canvas/80 backdrop-blur-sm border border-line px-3 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                  {profile.initials} / STUDIO
                </span>
                <span className="text-[10px] font-mono text-secondary bg-canvas/80 backdrop-blur-sm border border-line px-3 py-1 rounded-full">
                  UI/UX LEAD
                </span>
              </div>

              {/* Floating UI/UX Micro-Badge */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:flex absolute right-4 top-1/3 z-[5] items-center gap-2 rounded-xl bg-surface/90 backdrop-blur-md border border-line px-3 py-2 pointer-events-none"
              >
                <span className="w-2 h-2 rounded-full bg-muted" />
                <span className="text-[10px] font-mono text-ink">Figma → Motion</span>
              </motion.div>

              {/* Bottom Identity & Spec Toggle */}
              <div className="absolute bottom-4 left-4 right-4 z-[5] flex items-end justify-between gap-3">
                <div>
                  <p className="font-display font-bold text-lg text-ink leading-tight">
                    {profile.name}
                  </p>
                  <p className="text-[11px] font-mono text-secondary">
                    {profile.title}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowGuides((s) => !s)}
                  className={`text-[11px] font-mono px-3 py-1.5 rounded-full border transition-colors ${
                    showGuides
                      ? "bg-accent text-accent-ink border-accent font-medium"
                      : "bg-canvas/90 border-line text-secondary hover:border-accent hover:text-accent"
                  }`}
                >
                  {showGuides ? "Hide UX Grid" : "UX Grid ⊞"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Aligned Bottom Utility Rail */}
      <div className="container-editorial relative z-10 pt-6 border-t border-line/70 flex items-center justify-between">
        <div className="flex items-center gap-3 text-xs font-mono text-muted">
          <span className="inline-block w-2 h-2 rounded-full border border-accent" />
          <span>SCROLL TO EXPLORE</span>
        </div>
        <div className="hidden sm:flex items-center gap-6 text-xs font-mono text-muted">
          <span>08 CASE STUDIES</span>
          <span>UI/UX &amp; DESIGN SYSTEMS</span>
        </div>
      </div>

      {/* Subtle SJ Watermark */}
      <div className="absolute -bottom-8 right-4 z-0 opacity-[0.025] pointer-events-none select-none">
        <span className="font-display font-black text-[22vw] leading-none text-ink block">
          SJ
        </span>
      </div>
    </section>
  );
}
