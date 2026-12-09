"use client";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import {
  getCaseStudyBySlug,
  getCaseStudyProjects,
} from "@/lib/data/projects";

const CaseStudyLayout = dynamic(
  () => import("@/components/work/CaseStudyLayout"),
  {
    ssr: false,
    loading: () => (
      <div className="flex min-h-screen items-center justify-center">
        <span className="font-mono text-xs uppercase tracking-widest text-muted">
          Loading case study…
        </span>
      </div>
    ),
  }
);

interface CaseStudyContextValue {
  openCaseStudy: (slug: string) => void;
  closeCaseStudy: () => void;
  activeSlug: string | null;
}

const CaseStudyContext = createContext<CaseStudyContextValue | null>(null);

export function useCaseStudy() {
  const ctx = useContext(CaseStudyContext);
  if (!ctx) {
    throw new Error("useCaseStudy must be used inside CaseStudyProvider");
  }
  return ctx;
}

const HASH_PATTERN = /^#work\/(.+)$/;

function slugFromHash(hash: string): string | null {
  const match = hash.match(HASH_PATTERN);
  if (!match) return null;
  const slug = decodeURIComponent(match[1]);
  return getCaseStudyBySlug(slug) ? slug : null;
}

export default function CaseStudyProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  // Sync state with the URL hash on first paint, hash edits and back/forward.
  useEffect(() => {
    const sync = () => setActiveSlug(slugFromHash(window.location.hash));
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, []);

  const openCaseStudy = useCallback((slug: string) => {
    if (!getCaseStudyBySlug(slug)) return;
    window.history.pushState(null, "", `#work/${slug}`);
    setActiveSlug(slug);
  }, []);

  const closeCaseStudy = useCallback(() => {
    const work = document.getElementById("work");
    // A cold `/#work/<slug>` link opens the overlay with the page still at the
    // top, so closing would strand the visitor above the grid.
    const coldOpen = !!work && work.getBoundingClientRect().top > 200;

    window.history.pushState(null, "", "#work");
    setActiveSlug(null);

    if (coldOpen) {
      requestAnimationFrame(() =>
        work?.scrollIntoView({ behavior: "instant", block: "start" })
      );
    }
  }, []);

  // Lock the page behind the overlay, close on Escape, and start each case
  // study at the top.
  useEffect(() => {
    if (!activeSlug) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    overlayRef.current?.scrollTo({ top: 0 });

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeCaseStudy();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeSlug, closeCaseStudy]);

  const value = useMemo(
    () => ({ openCaseStudy, closeCaseStudy, activeSlug }),
    [openCaseStudy, closeCaseStudy, activeSlug]
  );

  const caseStudyProjects = useMemo(() => getCaseStudyProjects(), []);
  const project = activeSlug ? getCaseStudyBySlug(activeSlug) : undefined;
  const projectIndex = project
    ? caseStudyProjects.findIndex((item) => item.slug === project.slug)
    : -1;
  const nextProject =
    projectIndex >= 0
      ? caseStudyProjects[(projectIndex + 1) % caseStudyProjects.length]
      : undefined;
  const prevProject =
    projectIndex >= 0
      ? caseStudyProjects[
          (projectIndex - 1 + caseStudyProjects.length) %
            caseStudyProjects.length
        ]
      : undefined;

  return (
    <CaseStudyContext.Provider value={value}>
      {children}

      <AnimatePresence>
        {project && nextProject && prevProject && (
          <motion.div
            ref={overlayRef}
            key={project.slug}
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} case study`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.19, 1, 0.22, 1] }}
            className="fixed inset-0 z-[80] overflow-y-auto bg-canvas overscroll-contain"
          >
            <button
              type="button"
              onClick={closeCaseStudy}
              aria-label="Close case study"
              data-cursor-label="CLOSE"
              className="fixed top-5 right-5 md:top-6 md:right-10 z-[90] inline-flex items-center gap-2 rounded-full border border-line bg-surface/90 px-4 py-2.5 font-mono text-xs uppercase tracking-widest text-ink backdrop-blur-md transition-colors hover:border-accent hover:text-accent"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              Close
            </button>

            <CaseStudyLayout
              project={project}
              nextProject={nextProject}
              prevProject={prevProject}
              onClose={closeCaseStudy}
              onNavigate={openCaseStudy}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </CaseStudyContext.Provider>
  );
}
