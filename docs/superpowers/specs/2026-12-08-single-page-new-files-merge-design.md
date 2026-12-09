# Single-page merge of New Files into the golden portfolio

## Intent

Replace the site's components, data, artwork and interactions with the newer
version supplied in `New Files/`, keep the existing amber/gold theme from
`app/globals.css`, and collapse the five top-level routes into one page so
navigation is instant instead of a route change with a fade transition.

The visitor should feel one continuous scroll: hero → work → about → experience
→ contact, with case studies opening as a full-screen overlay rather than
leaving the page.

## Goals

- New Files' layout, copy, case studies, buttons and animation are the source of
  truth for everything except colour.
- The amber palette (`#e0a458` accent on `#101010` canvas) and its semantic
  token system stay exactly as they are.
- One route (`/`). No `/work`, `/work/[slug]`, `/about`, `/experience` or
  `/contact` pages.
- Navigation scrolls to sections with smooth scrolling and shows the current
  section.
- Case studies open in a full-screen overlay; URL becomes `/#work/<slug>` so
  refresh, sharing and browser back/forward still work.
- Performance: no Three.js, no route prefetching, case-study code loaded only
  when a case study opens.

## Non-goals

- Repainting the artwork or case-study mockups to amber. Project artwork keeps
  its own colours, as before.
- Changing the contact relay, resume API or metadata strategy.
- Search-engine parity for deleted URLs beyond permanent redirects.

## Approaches considered

1. **Keep five routes and add view transitions.** Smallest change, but does not
   meet the one-router request; users still wait on navigations.
2. **One page, all case studies inline.** Literal single page, but the page
   becomes enormous and duplicates artwork already shown in cards.
3. **One page + overlay case studies (chosen).** One route, instant section
   navigation, case studies mounted on demand in an overlay with a shareable
   hash.

## Page composition

```
/ (app/page.tsx)
├── Hero                 (new typing roles, grid beams; no 3D canvas)
├── Marquee
├── SelectedWork         (horizontal GSAP showcase)
├── #work
│   ├── WorkHero
│   └── ProjectGrid      (showcase ⇄ index, category filter)
├── #about
│   ├── AboutPreview     (methodology switcher, counter, portrait)
│   └── About details    (journey, skill matrix, tools, education, interests)
├── #experience          (full career timeline with responsibilities)
└── #contact             (full contact form and direct channels)
```

Retired because their content now lives in the full sections: home
`Expertise`, home `ExperienceTimeline`, home `ContactCTA`. `AboutPreview`
stays because its count-up/methodology interactions are new and unique.

## Case-study overlay

- A client provider at page level owns `openSlug` state.
- Cards call `openCaseStudy(slug)` instead of `next/link` navigation.
- Opening pushes `#work/<slug>`; closing restores `#work`.
- `hashchange`/`popstate` sync the overlay, so deep links and back/forward work.
- Overlay is `fixed inset-0 z-80 overflow-y-auto bg-canvas`, locks body scroll,
  and has a close control. `CaseStudyLayout` is dynamically imported.
- Prev/next inside the case study switch projects without closing the overlay.

## Colour mapping

New Files uses a tan palette; every value maps to an existing semantic token:

| New Files | Token |
| --- | --- |
| `#141413`, `#141414`, `#0b0b0b` | `canvas` |
| `#191917`, `#1a1a18`, `#1d1d1a` | `surface` |
| `#b8b3aa`, `#c4bfb6` | `ink` |
| `#837f77`, `#777`, `#6b6e70` | `secondary` / `muted` |
| `#5c5952`, `#666` | `muted` |
| `#9e866e` | `accent` |
| `#b8b3aa` used as a CTA hover fill | `accent-hover` |
| `#282824`, `#2e2e2a`, `#32322d`, `#333`, borders | `line` / `line-strong` |

Inline `rgba(158,134,110,…)` and `rgba(107,110,112,…)` become
`color-mix(in srgb, var(--color-accent|--color-muted) X%, transparent)`.
Per-project glow conditions disappear; every project uses the amber glow.

`app/globals.css` gains the new utilities (`text-gradient-lime` renamed
semantically in place but kept as class name, `bg-grid-editorial`,
`text-stroke-*`) implemented with tokens. The token block itself is untouched.

## Assets and data

- Copy `New Files/public/images/projects/*` (JPG covers, PNG screen captures,
  JPG design-system sheets) and the new portrait.
- Copy `New Files/lib/data/*` (new image paths, phone, certificate URL,
  education link, tool list).
- Point Behance and Dribbble at real external URLs; New Files' `/behance` and
  `/dribbble` targets do not exist.
- Remove project images that no project references after the swap.

## Three.js

New Files re-adds a torus and particle canvas at `z-0` behind the opaque
full-bleed portrait at `z-[2]`. It paints nothing the visitor can see, so it is
not ported. The visible new motion — typing roles, animated grid beams, footer
signature — is kept, all CSS/Framer Motion.

## Constraints

- Keep `app/api/contact` and `app/api/resume`.
- Keep the existing token names; no new palette.
- Existing conventions: client components for motion, data in `lib/data`.
- `tsc`, `next build` and lint must stay clean.

## Verification

- `npx tsc --noEmit`, `npm run build`, `npm run lint`.
- Dev server: one `/` route; nav scrolls; active section updates.
- Open every project from the showcase, archive and index views; close with
  button and Escape; refresh on a `#work/<slug>` URL.
- Browser back/forward after opening a case study.
- Contact form submit path still reaches `/api/contact`.
- Desktop 1440 and mobile 390: no horizontal overflow, no console errors,
  no broken images.
