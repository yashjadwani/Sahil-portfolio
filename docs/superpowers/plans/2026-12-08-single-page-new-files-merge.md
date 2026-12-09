# Single-Page New Files Merge — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the current portfolio with the newer `New Files` components, content and animations, keep the amber token theme, and serve everything from one route with overlay case studies.

**Architecture:** Port `New Files` component/data files into the existing tree and re-tokenise their colours to the amber semantic tokens. Replace the five routes with one `/` page composed of section components. A client `CaseStudyProvider` owns overlay state and hash sync; cards call `openCaseStudy(slug)`.

**Tech Stack:** Next.js 16 App Router, React 19, Tailwind v4 tokens, Framer Motion, GSAP, TypeScript.

**Spec:** `docs/superpowers/specs/2026-12-08-single-page-new-files-merge-design.md`

## Global Constraints

- Every colour comes from `--color-canvas|surface|ink|secondary|muted|line|line-strong|accent|accent-hover|accent-ink`. No hardcoded hex in components.
- One route only: `/`. No `app/work`, `app/about`, `app/experience`, `app/contact` pages.
- Do not install Three.js. Skip `Canvas`, `useFrame`, `Torus`, `Float`.
- Keep `app/api/contact` and `app/api/resume` unchanged.
- Keep `app/globals.css` token values byte-identical.
- Project artwork keeps its own colours.

## Review Focus

- Deep link `/#work/<slug>` opened cold must mount the overlay with that project, not the home page.
- Browser back/forward while an overlay is open must open/close it correctly and not trap scroll.
- Opening a case study from any of the three card surfaces (showcase, archive, index) must work.
- Mobile 390px: footer signature, project grid, nav overlay and case-study hero must not overflow horizontally.
- Contact form submit must still reach `/api/contact` after the page is merged.

---

### Task 1: Port data, assets and shared libraries

**Files:**
- Replace: `lib/data/projects.ts`, `lib/data/profile.ts`, `lib/data/skills.ts`, `lib/animations.ts`
- Copy: `New Files/public/images/projects/*`, `New Files/public/images/sahil-portrait.jpg`
- Keep: `lib/data/experience.ts`, `lib/utils.ts`, `lib/data/experience.ts`
- Modify: `lib/data/profile.ts` (external Behance/Dribbble URLs)

**Interfaces:**
- Produces: `projects`, `projectCategories`, `getFeaturedProjects()`, `getCaseStudyProjects()`, `getCaseStudyBySlug(slug)`, `Project`, `ProjectPreviewId`, `ProjectGalleryImage`; animation variants including `pageTransitionVariants`, `fadeIn`, `clipReveal`, `scaleIn`, `slideInLeft`, `overlayWipe`.

- [ ] Copy `New Files/lib/data/projects.ts` over `lib/data/projects.ts`.
- [ ] Copy `New Files/lib/data/profile.ts` over `lib/data/profile.ts`; set Behance to `https://www.behance.net/sahiljadwani` and Dribbble to `https://dribbble.com/sahiljadwani`.
- [ ] Copy `New Files/lib/data/skills.ts` over `lib/data/skills.ts`.
- [ ] Copy `New Files/lib/animations.ts` over `lib/animations.ts`.
- [ ] Copy the 32 project images and the portrait from `New Files/public/images/`.
- [ ] Delete project images in `public/images/projects/` not referenced by the new `projects.ts` (old SVG screens/specimens, logo marks, obsolete covers).
- [ ] Run `npx tsc --noEmit`; expected failures only from components still importing removed fields (`previewType` may now exist, so note any real breakage).

### Task 2: Port UI primitives and add theme utilities

**Files:**
- Replace: `components/ui/SpotlightCard.tsx`
- Create: `components/ui/ProjectVisualPreview.tsx`, `components/ui/AnimatedGridBeams.tsx`
- Modify: `app/globals.css` (utilities only, tokens untouched)

**Interfaces:**
- Produces: `SpotlightCard({ accentColor?: string })`, `ProjectVisualPreview({ type, compact?, logoOnly? })`, `AnimatedGridBeams()`.
- Produces CSS utilities: `.text-gradient-lime`, `.text-stroke-subtle`, `.text-stroke-lime`, `.bg-grid-editorial`, `.link-underline` (width-based).

- [ ] Copy `New Files/components/ui/SpotlightCard.tsx`.
- [ ] Copy `New Files/components/ui/ProjectVisualPreview.tsx`, then replace every `[#hex]` with amber tokens: canvas/surface/ink/secondary/muted/line/line-strong/accent; `rgba(158,134,110,a)` → `color-mix(in srgb, var(--color-accent) a%, transparent)`; `rgba(107,110,112,a)` → `color-mix(in srgb, var(--color-muted) a%, transparent)`.
- [ ] Copy `New Files/components/ui/AnimatedGridBeams.tsx`, map beam `lime` → accent gradient, `violet` → muted gradient, node colours to accent/muted; keep the 64px grid.
- [ ] Add the four utilities to `app/globals.css` using tokens; gradient `ink → accent → line-strong`; grid lines `color-mix(in srgb, var(--color-ink) 3%, transparent)`; update `.link-underline` to animate width.
- [ ] Run `npx tsc --noEmit`; expected pass except not-yet-ported consumers.

### Task 3: Port layout components

**Files:**
- Replace: `components/layout/Navigation.tsx`, `components/layout/Footer.tsx`
- Delete: `components/layout/PageTransition.tsx`
- Modify: `app/layout.tsx` (remove PageTransition, keep Preloader/ScrollProgress/CustomCursor/Navigation/Footer)

**Interfaces:**
- Produces: `Navigation` with `navLinks = [{ id: "work"|"about"|"experience"|"contact", label }]`, active state via scroll spy, `<a href="#id">` links.
- Produces: `Footer` with hash links and letter-lift signature.

- [ ] Copy `New Files/components/layout/Footer.tsx`; re-tokenise all colours; change footer links to `#work`, `#about`, `#experience`, `#contact`, home `#top`.
- [ ] Copy `New Files/components/layout/Navigation.tsx`; remove `usePathname`; add `useEffect` IntersectionObserver scroll spy over the four section ids; render anchor links that close the menu; map colours to tokens.
- [ ] Remove `PageTransition` import/usage from `app/layout.tsx`; delete the component file.
- [ ] Run `npx tsc --noEmit`.

### Task 4: Port home, work and page-section components

**Files:**
- Replace: `components/home/Hero.tsx`, `SelectedWork.tsx`, `AboutPreview.tsx`, `Marquee.tsx`
- Delete: `components/home/Expertise.tsx`, `components/home/ExperienceTimeline.tsx`, `components/home/ContactCTA.tsx`
- Replace: `components/work/ProjectGrid.tsx`, `WorkHero.tsx`, `CaseStudyLayout.tsx`
- Replace: `components/about/AboutPageClient.tsx` (trim top hero; becomes About details section)
- Replace: `components/experience/ExperiencePageClient.tsx`, `components/contact/ContactPageClient.tsx`

**Interfaces:**
- Produces: `Hero`, `Marquee`, `SelectedWork`, `AboutPreview`, `AboutDetails`, `ExperienceSection`, `ContactSection`, `WorkHero`, `ProjectGrid`, `CaseStudyLayout({ project, nextProject, prevProject, onClose, onNavigate })`.
- Consumes: `useCaseStudy()` from Task 5 (cards and case study navigation).

- [ ] Copy `Hero.tsx`; remove the Three.js imports and `AmbientOrbitalRing`/`ParticleField`/`Canvas` block; keep typing roles, grid beams, portrait overlays; re-tokenise colours.
- [ ] Copy `SelectedWork.tsx`; replace cover `<Link>`s with `button type="button" onClick={() => openCaseStudy(project.slug)}`; replace `/work` links with `#work` anchors; re-tokenise; remove per-project glow condition.
- [ ] Copy `AboutPreview.tsx`; change `/about` link to `#about`; re-tokenise.
- [ ] Copy `Marquee.tsx`; re-tokenise.
- [ ] Copy `ProjectGrid.tsx`; replace project `<Link>`s with overlay buttons; remove logo/detail-page branches; re-tokenise; remove per-project glow condition.
- [ ] Copy `WorkHero.tsx`; re-tokenise.
- [ ] Copy `CaseStudyLayout.tsx`; re-tokenise; replace back `Link` with `onClose` button; replace prev/next `Link`s with `onNavigate(slug)` buttons; remove per-project glow condition.
- [ ] Copy `AboutPageClient.tsx`; delete its top hero/portrait section and return only Journey, Skills Matrix, Tools, Education & Interests; rename export to `AboutDetails`; wrap sections under `id="about"`; re-tokenise.
- [ ] Copy `ExperiencePageClient.tsx`; make root `<section id="experience" className="scroll-mt-24 ...">`; replace `/contact` link with `#contact`; re-tokenise.
- [ ] Copy `ContactPageClient.tsx`; make root `<section id="contact" className="scroll-mt-24 ...">`; re-tokenise; keep API submit logic.
- [ ] Run `npx tsc --noEmit`; fix remaining imports.

### Task 5: Add case-study overlay provider and single page

**Files:**
- Create: `components/work/CaseStudyProvider.tsx`
- Create: `components/home/PortfolioPage.tsx`
- Replace: `app/page.tsx`
- Modify: `app/layout.tsx` (remove metadata? no, keep root metadata)
- Delete: `app/work/page.tsx`, `app/work/[slug]/page.tsx`, `app/about/page.tsx`, `app/experience/page.tsx`, `app/contact/page.tsx`
- Modify: `next.config.ts` (permanent redirects)

**Interfaces:**
- Produces: `useCaseStudy(): { openCaseStudy(slug: string): void; closeCaseStudy(): void }`.
- Produces: `<PortfolioPage />` composition.
- Consumes: all Task 4 components.

- [ ] Create `CaseStudyProvider` with `openSlug`, hash parse (`#work/<slug>`), `pushState`, `hashchange`/`popstate` listener, body scroll lock, Escape close, and `dynamic(() => import("./CaseStudyLayout"), { ssr: false })` overlay with close button and prev/next wiring.
- [ ] Create `PortfolioPage` rendering Hero, Marquee, SelectedWork, `<section id="work">` WorkHero + ProjectGrid, AboutPreview + AboutDetails, ExperienceSection, ContactSection, wrapped in `CaseStudyProvider`.
- [ ] Replace `app/page.tsx` with metadata + `<PortfolioPage />`.
- [ ] Delete the five route directories.
- [ ] Add `redirects()` to `next.config.ts`: `/work` → `/#work`, `/work/:slug` → `/#work/:slug`, `/about` → `/#about`, `/experience` → `/#experience`, `/contact` → `/#contact`.
- [ ] Run `npx tsc --noEmit` and `npm run build`; fix errors.

### Task 6: Verification and cleanup

**Files:**
- Modify: `.agent-memory/CHANGELOG.md`, `DECISIONS.md`, `FLOW.md`
- Delete: `New Files/` after the port is verified (user folder; confirm before deleting)

- [ ] Run `npm run lint`; confirm no new errors beyond the existing baseline.
- [ ] Start dev server; open `/` at 1440 and 390.
- [ ] Verify nav scrolls and active section updates.
- [ ] Open all 8 case studies from showcase, archive and index; close via button and Escape.
- [ ] Load `/#work/food-recipe-application` cold; verify overlay.
- [ ] Browser back/forward after open/close.
- [ ] Submit contact form to a test address; verify request to `/api/contact`.
- [ ] Check no horizontal overflow and no console errors.
- [ ] Update memory files; ask before deleting `New Files/`.
