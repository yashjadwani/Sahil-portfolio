"use client";
import { motion } from "framer-motion";
import type { ProjectPreviewId } from "@/lib/data/projects";

export default function ProjectVisualPreview({
  type,
  compact = false,
  logoOnly = false,
}: {
  type: ProjectPreviewId;
  compact?: boolean;
  logoOnly?: boolean;
}) {
  // ─── MOBILE APPS (4) ────────────────────────────────────
  if (type === "food-recipe") {
    return (
      <div className="w-full h-full bg-canvas border border-line rounded-xl p-4 flex flex-col justify-between overflow-hidden select-none">
        <div className="flex items-center justify-between text-[10px] font-mono">
          <span className="text-muted">COOK MODE · STEP 02/05</span>
          <span className="px-2 py-0.5 rounded-full bg-accent/15 text-accent border border-accent/30">
            18 MIN
          </span>
        </div>
        <div className="grid grid-cols-12 gap-3 items-center my-2">
          <div className="col-span-7 space-y-1.5">
            <p className={`font-display font-bold text-ink leading-tight ${compact ? "text-base" : "text-lg"}`}>
              Roasted Garlic Pasta
            </p>
            <div className="flex flex-wrap gap-1">
              {["Pantry ✓", "Garlic ✓", "Basil"].map((tag, i) => (
                <span
                  key={tag}
                  className={`text-[9px] font-mono px-2 py-0.5 rounded-full border ${
                    i < 2
                      ? "border-accent/40 text-accent bg-accent/10"
                      : "border-line text-secondary"
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="col-span-5 flex justify-end">
            <div className="w-16 h-16 rounded-full border-2 border-accent flex flex-col items-center justify-center bg-surface">
              <span className="font-mono text-xs font-bold text-ink">04:30</span>
              <span className="text-[8px] font-mono text-muted">SIMMER</span>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-line text-[10px] font-mono text-muted">
          <span>2 SERVINGS</span>
          <span className="text-accent">NEXT STEP →</span>
        </div>
      </div>
    );
  }

  if (type === "hotel-booking") {
    return (
      <div className="w-full h-full bg-canvas border border-line rounded-xl p-4 flex flex-col justify-between overflow-hidden select-none">
        <div className="flex items-center justify-between text-[10px] font-mono">
          <span className="text-muted">STAY SEARCH · 2 NIGHTS</span>
          <span className="text-muted">FREE CANCEL ✓</span>
        </div>
        <div className="rounded-lg bg-surface border border-line p-3 my-1 flex items-center justify-between gap-3">
          <div className="space-y-1">
            <p className="font-display font-bold text-base text-ink">
              Atelier Suites
            </p>
            <p className="text-[10px] font-mono text-secondary">ALL-IN · TAX INCLUDED</p>
          </div>
          <div className="text-right">
            <span className="inline-block px-2.5 py-1 rounded-full bg-accent text-accent-ink font-mono text-[10px] font-bold">
              BOOK STAY
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2 text-[9px] font-mono text-muted">
          <span className="px-2 py-0.5 rounded bg-surface border border-line text-muted">MAP PIN</span>
          <span className="px-2 py-0.5 rounded bg-surface border border-line">DATES</span>
          <span className="ml-auto text-secondary">3-STEP CHECKOUT</span>
        </div>
      </div>
    );
  }

  if (type === "dating-app") {
    return (
      <div className="w-full h-full bg-canvas border border-line rounded-xl p-4 flex flex-col justify-between overflow-hidden select-none">
        <div className="flex items-center justify-between text-[10px] font-mono">
          <span className="text-muted">PROMPT STORY</span>
          <span className="text-accent">VERIFIED ✦</span>
        </div>
        <div className="rounded-lg bg-surface border border-line p-3 my-1 space-y-2">
          <p className="text-[10px] font-mono text-secondary">SUNDAY RITUAL</p>
          <p className="font-display font-semibold text-sm text-ink leading-snug">
            &ldquo;Pour-over coffee &amp; spontaneous coastal drives.&rdquo;
          </p>
        </div>
        <div className="flex items-center justify-between text-[10px] font-mono">
          <span className="px-2.5 py-1 rounded-full border border-muted/40 text-muted">
            Reply to Prompt
          </span>
          <span className="w-7 h-7 rounded-full bg-accent text-accent-ink flex items-center justify-center font-bold">
            ♥
          </span>
        </div>
      </div>
    );
  }

  if (type === "food-delivery") {
    return (
      <div className="w-full h-full bg-canvas border border-line rounded-xl p-4 flex flex-col justify-between overflow-hidden select-none">
        <div className="flex items-center justify-between text-[10px] font-mono">
          <span className="flex items-center gap-1.5 text-accent">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            ON THE WAY
          </span>
          <span className="text-ink">12 MIN ETA</span>
        </div>
        <div className="my-2 space-y-2">
          <div className="flex justify-between text-[10px] font-mono text-secondary">
            <span>Kitchen</span>
            <span className="text-accent">Courier</span>
            <span>Doorstep</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-line overflow-hidden">
            <motion.div
              initial={{ width: "45%" }}
              whileInView={{ width: "74%" }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.8 }}
              className="h-full bg-accent rounded-full"
            />
          </div>
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-line text-[10px] font-mono text-muted">
          <span>CUSTOM BOWL × 1</span>
          <span className="text-muted">LIVE MAP ↗</span>
        </div>
      </div>
    );
  }

  // ─── WEBSITES (3) ───────────────────────────────────────
  if (type === "it-company") {
    return (
      <div className="w-full h-full bg-canvas border border-line rounded-xl p-4 flex flex-col justify-between overflow-hidden select-none">
        <div className="flex items-center justify-between text-[10px] font-mono text-muted">
          <span>ENTERPRISE IT SYSTEMS</span>
          <span className="text-accent">CLOUD · WEB · QA</span>
        </div>
        <div className="grid grid-cols-3 gap-2 my-2">
          {["Cloud Arch", "Custom SaaS", "Design QA"].map((item, idx) => (
            <div
              key={item}
              className="rounded-lg bg-surface border border-line p-2.5 flex flex-col justify-between h-16"
            >
              <span className="text-[9px] font-mono text-accent">0{idx + 1}</span>
              <span className="text-[11px] font-display font-semibold text-ink leading-tight">
                {item}
              </span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between text-[10px] font-mono border-t border-line pt-2">
          <span className="text-secondary">AGILE SQUADS</span>
          <span className="text-accent">BOOK DISCOVERY →</span>
        </div>
      </div>
    );
  }

  if (type === "cyber-security") {
    return (
      <div className="w-full h-full bg-canvas border border-line rounded-xl p-4 flex flex-col justify-between overflow-hidden select-none">
        <div className="flex items-center justify-between text-[10px] font-mono">
          <span className="text-muted">ZERO-TRUST SHIELD</span>
          <span className="px-2 py-0.5 rounded-full bg-accent/15 text-accent border border-accent/30">
            PROTECTED
          </span>
        </div>
        <div className="flex items-center justify-center my-1">
          <div className="relative flex items-center justify-center w-20 h-20">
            <motion.div
              animate={{ scale: [1, 1.25, 1], opacity: [0.5, 0.15, 0.5] }}
              transition={{ duration: 2.8, repeat: Infinity }}
              className="absolute inset-0 rounded-full border border-accent"
            />
            <div className="w-12 h-12 rounded-xl bg-surface border border-accent/60 flex items-center justify-center">
              <span className="font-mono text-xs font-bold text-accent">SEC</span>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between text-[10px] font-mono text-secondary border-t border-line pt-2">
          <span>ENDPOINT</span>
          <span className="text-muted">SOC2 READY</span>
          <span className="text-accent">0 BREACHES</span>
        </div>
      </div>
    );
  }

  if (type === "ui-agency") {
    return (
      <div className="w-full h-full bg-canvas border border-line rounded-xl p-4 flex flex-col justify-between overflow-hidden select-none">
        <div className="flex items-center justify-between text-[10px] font-mono text-muted">
          <span>DESIGN STUDIO</span>
          <span className="text-muted">SPRINT MODEL</span>
        </div>
        <div className="my-2">
          <p className="font-display font-bold text-2xl text-ink leading-none tracking-tight">
            CRAFTING <span className="text-accent">BOLD</span>
          </p>
          <p className="font-display font-bold text-2xl text-muted leading-none tracking-tight">
            DIGITAL PRODUCTS.
          </p>
        </div>
        <div className="flex items-center gap-2 text-[9px] font-mono">
          <span className="px-2.5 py-1 rounded-full bg-accent text-accent-ink font-bold">
            START SPRINT
          </span>
          <span className="px-2.5 py-1 rounded-full border border-line text-secondary">
            VIEW REEL
          </span>
        </div>
      </div>
    );
  }

  // ─── WEB APPS (2) ───────────────────────────────────────
  if (type === "music-event") {
    return (
      <div className="w-full h-full bg-canvas border border-line rounded-xl p-4 flex flex-col justify-between overflow-hidden select-none">
        <div className="flex items-center justify-between text-[10px] font-mono">
          <span className="text-muted">LIVE ARENA MAP</span>
          <span className="text-accent">14 OCT · 20:00</span>
        </div>
        <div className="rounded-lg bg-surface border border-line p-3 my-1 space-y-2">
          <div className="h-2.5 w-2/3 mx-auto rounded-full bg-muted/40 border border-muted" />
          <div className="grid grid-cols-3 gap-1.5 pt-1">
            {["FAN PIT", "VIP DECK", "GA ZONE"].map((zone, idx) => (
              <span
                key={zone}
                className={`text-center py-1 rounded text-[9px] font-mono border ${
                  idx === 0
                    ? "border-accent bg-accent/15 text-accent"
                    : "border-line text-secondary"
                }`}
              >
                {zone}
              </span>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between text-[10px] font-mono text-muted">
          <span>QR PASS WALLET</span>
          <span className="text-accent">SELECT SEATS →</span>
        </div>
      </div>
    );
  }

  // ─── LOGO DESIGNS (6) ───────────────────────────────────
  if (type === "shubh-prarambh") {
    return (
      <div className="w-full h-full bg-canvas border border-line rounded-xl p-6 flex flex-col items-center justify-center gap-3 overflow-hidden select-none">
        {!logoOnly && (
          <div className="w-full flex justify-between text-[9px] font-mono text-muted mb-auto">
            <span>MONOGRAM</span>
            <span>IDENTITY 01</span>
          </div>
        )}
        <div className="flex flex-col items-center gap-3 my-auto">
          <svg width="64" height="64" viewBox="0 0 48 48" fill="none">
            <path
              d="M24 4C15 12 10 20 10 29C10 36.7 16.3 43 24 43C31.7 43 38 36.7 38 29C38 20 33 12 24 4Z"
              stroke="var(--color-accent)"
              strokeWidth="2"
            />
            <circle cx="24" cy="28" r="5" stroke="var(--color-ink)" strokeWidth="1.8" />
          </svg>
          <p className="font-display font-bold tracking-[0.18em] text-sm text-ink uppercase text-center">
            SHUBH PRARAMBH
          </p>
        </div>
        {!logoOnly && (
          <span className="text-[9px] font-mono text-muted mt-auto">SACRED GEOMETRY MARK</span>
        )}
      </div>
    );
  }

  if (type === "holo-collection") {
    return (
      <div className="w-full h-full bg-canvas border border-line rounded-xl p-6 flex flex-col items-center justify-center gap-3 overflow-hidden select-none">
        {!logoOnly && (
          <div className="w-full flex justify-between text-[9px] font-mono text-muted mb-auto">
            <span>LUXURY LABEL</span>
            <span className="text-muted">PRISM</span>
          </div>
        )}
        <div className="flex flex-col items-center gap-3 my-auto">
          <svg width="64" height="64" viewBox="0 0 48 48" fill="none">
            <polygon points="10,8 20,8 20,40 10,40" stroke="var(--color-muted)" strokeWidth="2" />
            <polygon points="28,8 38,8 38,40 28,40" stroke="var(--color-accent)" strokeWidth="2" />
            <line x1="16" y1="24" x2="32" y2="24" stroke="var(--color-ink)" strokeWidth="2" />
          </svg>
          <p className="font-display font-semibold tracking-[0.22em] text-xs text-ink uppercase text-center">
            THE HOLO COLLECTION
          </p>
        </div>
        {!logoOnly && (
          <span className="text-[9px] font-mono text-muted mt-auto">ISOMETRIC FACET LOGO</span>
        )}
      </div>
    );
  }

  if (type === "cafe-branding") {
    return (
      <div className="w-full h-full bg-canvas border border-line rounded-xl p-6 flex flex-col items-center justify-center gap-3 overflow-hidden select-none">
        {!logoOnly && (
          <div className="w-full flex justify-between text-[9px] font-mono text-muted mb-auto">
            <span>HOSPITALITY</span>
            <span>PACKAGING</span>
          </div>
        )}
        <div className="flex flex-col items-center gap-3 my-auto">
          <div className="w-16 h-16 rounded-full border border-dashed border-accent/70 flex items-center justify-center bg-surface">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--color-ink)" strokeWidth="1.6">
              <path d="M5 10h10v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4v-6Z" />
              <path d="M15 11h2a2 2 0 0 1 0 4h-2" />
              <path d="M8 5c0-1 1-1.5 1-2.5M12 5c0-1 1-1.5 1-2.5" stroke="var(--color-accent)" />
            </svg>
          </div>
          <p className="font-display font-bold tracking-[0.14em] text-xs text-ink uppercase text-center">
            CAFÉ &amp; ROASTERY SUITE
          </p>
        </div>
        {!logoOnly && (
          <span className="text-[9px] font-mono text-muted mt-auto">STAMP SEALS · SLEEVES</span>
        )}
      </div>
    );
  }

  if (type === "entrivis") {
    return (
      <div className="w-full h-full bg-canvas border border-line rounded-xl p-6 flex flex-col items-center justify-center gap-3 overflow-hidden select-none">
        {!logoOnly && (
          <div className="w-full flex justify-between text-[9px] font-mono text-muted mb-auto">
            <span>TECH BRAND</span>
            <span className="text-accent">SYSTEM</span>
          </div>
        )}
        <div className="flex items-center gap-3.5 my-auto">
          <svg width="52" height="52" viewBox="0 0 44 44" fill="none">
            <path d="M8 10H34L30 16H8V10Z" fill="var(--color-accent)" />
            <path d="M8 19H27L23 25H8V19Z" fill="var(--color-ink)" />
            <path d="M8 28H34L30 34H8V28Z" fill="var(--color-muted)" />
          </svg>
          <p className="font-display font-bold tracking-[0.12em] text-xl text-ink uppercase">
            ENTRIVIS
          </p>
        </div>
        {!logoOnly && (
          <span className="text-[9px] font-mono text-muted mt-auto">ARCHITECTURAL PORTAL MARK</span>
        )}
      </div>
    );
  }

  if (type === "aaraminn") {
    return (
      <div className="w-full h-full bg-canvas border border-line rounded-xl p-6 flex flex-col items-center justify-center gap-3 overflow-hidden select-none">
        {!logoOnly && (
          <div className="w-full flex justify-between text-[9px] font-mono text-muted mb-auto">
            <span>BOUTIQUE STAYS</span>
            <span className="text-muted">COMFORT</span>
          </div>
        )}
        <div className="flex flex-col items-center gap-3 my-auto">
          <svg width="58" height="48" viewBox="0 0 48 40" fill="none">
            <path d="M10 34V20a14 14 0 0 1 28 0v14" stroke="var(--color-muted)" strokeWidth="2.2" />
            <path d="M6 34H42" stroke="var(--color-ink)" strokeWidth="1.8" />
            <circle cx="24" cy="18" r="3" fill="var(--color-accent)" />
          </svg>
          <p className="font-display font-semibold tracking-[0.22em] text-sm text-ink uppercase">
            AARAMINN
          </p>
        </div>
        {!logoOnly && (
          <span className="text-[9px] font-mono text-muted mt-auto">ARCHWAY HOSPITALITY MARK</span>
        )}
      </div>
    );
  }

  // broholic
  return (
    <div className="w-full h-full bg-canvas border border-line rounded-xl p-6 flex flex-col items-center justify-center gap-3 overflow-hidden select-none">
      {!logoOnly && (
        <div className="w-full flex justify-between text-[9px] font-mono text-muted mb-auto">
          <span>STREETWEAR</span>
          <span className="text-accent">DROP MARK</span>
        </div>
      )}
      <div className="flex items-center gap-3 my-auto">
        <div className="w-12 h-12 rounded-lg bg-accent flex items-center justify-center -skew-x-6">
          <span className="font-display font-extrabold text-2xl text-accent-ink">B</span>
        </div>
        <p className="font-display font-extrabold tracking-tight text-2xl text-ink uppercase -skew-x-3">
          BROHOLIC
        </p>
      </div>
      {!logoOnly && (
        <span className="text-[9px] font-mono text-muted mt-auto">CUSTOM CONDENSED WORDMARK</span>
      )}
    </div>
  );
}
