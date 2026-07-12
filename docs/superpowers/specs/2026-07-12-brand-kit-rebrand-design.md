# Jesel Cura — Brand-Kit Rebrand + Gap-Close Design

Date: 2026-07-12
Status: Approved (scope + token approach confirmed by user)

## Context

`jeselcura.me` is a Next.js App Router site (Tailwind v4, `next/image`, static
content modules). It was redesigned on 2026-07-12 (commit `d6e3af8`) and already
implements almost the entire target spec: full homepage narrative flow, four
service pages with the Who/What/Outcomes/How-it-works structure, case studies,
resources/blog with topic clusters, about, contact (with form), FAQ, complete
JSON-LD schema (Person + ProfessionalService + Organization + WebSite + FAQ +
breadcrumbs), sitemap, and robots. Fonts already match the brand kit (Sora
headings, Inter body).

Two things are out of date: the **color system** (warm sage-green + gold) does
not match the newly delivered **Brand Style Kit** (cool muted blue-green), and
the **new logo + favicon assets are not wired in**. This project brings the site
onto the brand kit and closes remaining content gaps.

### Live vs. dead code

- **Live** (part of the Next build; `@/*` → `./src/*`, per `tsconfig.json`):
  `app/**`, `src/components/**`, `src/content/**`, `src/lib/**`, `src/assets/**`,
  `public/**`.
- **Dead** (NOT in the build; leave untouched): `src/app/**` (a legacy
  Vite/shadcn SPA), `src/main.tsx`, `index.html`, `src/styles/**`, `src/imports/**`.

### Source of the new assets

Real files exist in
`/Users/jeselcura/IONOS HiDrive/users/jesscura28/JeselCura-Macbook/JeselCuraMe/`:
`favicon.ico`, `apple-touch-icon.png`, `android-chrome-192x192.png`,
`android-chrome-512x512.png`, `jesel-cura-icon.png`,
`jesel-cura-logo-horizontal.png`, `jesel-cura-logo-horizontal-no-tagline.png`,
`jesel-cura-logo-horizontal-reversed.png`, `jesel-cura-logo-stacked.png`,
`BrandKit-1.png`, `BrandKit-2.png`.

## Goals

1. Rebrand the site to the Brand Style Kit palette without a structural rewrite.
2. Wire in the new logo set and full favicon/manifest support.
3. Close real content/structure gaps against the target spec.
4. Preserve all existing functionality (contact form, links, tracking, schema,
   sitemap) and accessibility.

## Non-Goals

- No dark mode (kit marks it optional; site stays light-only).
- No changes to the dead `src/app/` Vite code.
- No re-architecture of the page structure or content model (it already fits).
- No copy rewrite beyond filling identified gaps.

## Design

### 1. Color system (single-source remap in `app/globals.css`)

The site references colors as semantic Tailwind v4 tokens defined once in the
`@theme` block plus `:root` custom properties, then used as utility classes
(`text-charcoal`, `bg-ivory`, `text-gold`, `bg-sage-soft`, …) across all
components. We keep the class names and remap the underlying hex values, plus add
two new tokens.

| Token (class unchanged) | Old | New | Role |
|---|---|---|---|
| `ivory` | `#f7f2e8` | `#F7F5F1` | Page background (off-white) |
| `cream` | `#fffaf0` | `#FFFFFF` | Card / surface |
| `charcoal` | `#292b25` | `#2E3133` | Text / ink |
| `sage` | `#8f9b7a` | `#4F7C86` | Primary — links, hover, CTA fill, accents |
| `sage-soft` | `#dfe5d8` | `#DCE6E8` | Primary tint — hover fills, glows |
| `stone` | `#cfc3b3` | `#E7E2D9` | Light neutral — dividers, subtle fills |
| `gold` | `#ad884c` | `#4F7C86` | Remapped to primary (see accent rule) |
| `sand` (new) | — | `#D8C4A8` | Decorative fills / dividers / icon bg only |
| `mist` (new) | — | `#7FA3AA` | Secondary accent |

Also update in `globals.css`:
- `--background` → `#F7F5F1`, `--foreground` → `#2E3133`, `--card` → `#FFFFFF`,
  `--sage`/`--sage-soft`/`--gold` `:root` mirrors to match the table.
- `--border` → recompute from the new charcoal (`rgba(46,49,51,0.14)`).
- `.button-primary`: background `var(--foreground)` → **primary `#4F7C86`**,
  keep light text; shadow tuned to the blue-green.
- `.section-soft` background `#eee8dc` → cool neutral (`#EEF1F0`).
- `::selection` already uses `--sage` (now blue-green) — fine.

### 2. Accent + contrast rule

Soft Sand (`#D8C4A8`) fails AA as text on off-white (~1.7:1). Therefore:
- **Eyebrow / label / step-number accent text → primary `#4F7C86`** (passes AA on
  off-white). `.eyebrow` color becomes primary. This is why `gold` is remapped to
  the primary value rather than to sand.
- **Sand is used only for decorative fills, dividers, glows, and icon
  backgrounds** — matching the kit's stated role for sand.
- **On dark surfaces** (the `bg-charcoal` CTA band): the eyebrow flips to **sand
  or mist** for contrast on charcoal. Update `CTA.tsx` `text-gold` → `text-sand`.
  The CTA "Book a Call" button (currently `bg-ivory text-charcoal`) stays a light
  pill on the dark band; verify AA.

### 3. Hero + decorative surfaces

- `Hero.tsx` hard-coded warm gradient
  `linear-gradient(135deg,#f7f2e8,#fffaf0,#dfe5d8)` →
  cool `linear-gradient(135deg,#F7F5F1 0%,#FFFFFF 46%,#DCE6E8 100%)`.
- Hero glow blobs `bg-gold/16` → `bg-sand/30`; `bg-sage-soft/70` stays (now a
  blue-green tint).
- Any other hard-coded warm hex (footer `#eee8dc`, inline shadows using
  `rgba(41,43,37,…)`) recomputed to the new charcoal where visible.

### 4. Logo & favicon integration

- Create `public/brand/` and copy: `jesel-cura-logo-horizontal.png` (header,
  footer), `jesel-cura-icon.png` (monogram), `jesel-cura-logo-horizontal-reversed.png`
  (optional, for the dark CTA band).
- Copy favicon set to `public/`: `favicon.ico`, `apple-touch-icon.png`,
  `android-chrome-192x192.png`, `android-chrome-512x512.png`.
- Update `brand.wordmark` and `brand.monogram` in `src/content/site.ts` to the
  new paths. Header/Footer already render `brand.wordmark` via `next/image`;
  adjust `width`/`height` to the PNG's aspect ratio to avoid distortion.
- Add `metadata.icons` (icon, shortcut, apple) in `src/lib/metadata.ts` (or the
  root `layout.tsx` metadata) — there is currently **no** favicon config. Add a
  `public/site.webmanifest` referencing the android-chrome PNGs and theme color
  `#4F7C86`.
- Regenerate the OG image on-brand (`public/assets/og-image.*` is warm-palette).
  Lower priority; acceptable to defer but tracked.

### 5. Gap-close audit (fill only real gaps)

Walk every route against the target spec. Known checks:
- **Internal links resolve / no 404s** — `resourceClusters` in `site.ts` links to
  `/sop-consulting` and `/customer-onboarding-workflows`; confirm those service
  slugs exist in `services.ts` (spec's four services: Fractional CS & Ops,
  Shopify & Ecommerce Ops, Onboarding Workflow Cleanup, SOP Consulting) and fix
  any mismatch. Also verify `/fractional-customer-success-manager` and
  `/shopify-operations-support` targets.
- **Service pages** — each has Who this is for / What we work on / Outcomes /
  4-step How engagements work (data present via `workStarts`). Verify all four
  render fully and the dropdown in `Header.tsx` lists them.
- **Case studies** — each detail page has a "Results Snapshot" box with 3
  outcome bullets.
- **About** — founder story, "Who I typically help" list, and the named "Calm
  Systems for Recurring Work" framework with its four stages (Diagnose friction →
  Map recurring work → Prioritize practical systems → Implement and adjust).
- **Contact** — "Book a call" is the central action; includes who-it's-for
  reassurance, expected response time, and privacy-safe language. Form preserved.
- **Breadcrumbs** — consistent on subpages (schema breadcrumbs already exist).

Each gap found is a small, isolated content/markup edit — no structural change.

### 6. Accessibility & responsiveness (preserve + verify)

- Re-verify AA contrast for the new palette on: eyebrow text, primary/secondary
  buttons, CTA band, nav hover states, footer text, card body opacities
  (`text-charcoal/72` etc.).
- Preserve existing focus-visible outlines (retint outline color to the new
  primary/sand where it referenced gold).
- Preserve heading hierarchy, reduced-motion handling, and mobile behavior
  already in `globals.css`.

## Files touched (expected)

- `app/globals.css` — token remap, button/section/selection, new `sand`/`mist`.
- `src/components/Hero.tsx` — gradient + glow retint.
- `src/components/CTA.tsx` — eyebrow accent on dark band, verify button.
- `src/content/site.ts` — `brand.wordmark`/`monogram` paths.
- `src/lib/metadata.ts` and/or `app/layout.tsx` — `metadata.icons` + manifest.
- `public/` and `public/brand/` — new logo + favicon assets, `site.webmanifest`.
- Targeted content/markup edits in `app/about/page.tsx`, `app/contact/page.tsx`,
  `app/[slug]/page.tsx`, `app/case-studies/[slug]/page.tsx`,
  `src/content/*.ts`, and `Header.tsx`/`Footer.tsx` — only where the gap audit
  finds a real gap.

Untouched: all dead `src/app/**` code.

## Verification

- `pnpm lint` (`tsc --noEmit`) passes.
- `pnpm build` succeeds; `pnpm test:preservation` passes.
- Manual/browser check: home, one service page, one case study, about, contact,
  FAQ render with the new palette, correct logo in header/footer, favicon in tab.
- No console errors; no broken internal links (crawl nav + resource clusters).
- Spot-check AA contrast on the surfaces listed in §6.

## Risks

- Hard-coded warm hex values outside `globals.css` (gradients, shadows, inline
  `rgba`) must be found or the rebrand looks half-applied — mitigated by a
  repo-wide grep for the old hex codes as an explicit step.
- PNG logo aspect ratio differs from the old SVG — set correct `width`/`height`
  to avoid layout shift/distortion.
