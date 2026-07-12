# Jesel Cura Brand-Kit Rebrand + Gap-Close Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Bring `jeselcura.me` onto the delivered Brand Style Kit (cool blue-green palette + new logo/favicons) and close the one remaining content gap, without a structural rewrite.

**Architecture:** The site is Next.js App Router with Tailwind v4. Colors live as semantic tokens in `app/globals.css` (`@theme` + `:root`) and are used as utility classes everywhere. We remap token *values* in one file, retint the handful of hard-coded hex values in components, wire in the new asset files, add favicon/manifest metadata, and fix one About-page content array. No page structure changes.

**Tech Stack:** Next.js (latest), React, Tailwind CSS v4, TypeScript, `next/image`, pnpm.

## Global Constraints

- Package manager: **pnpm** (`pnpm@10.0.0`). Lint = `pnpm lint` (`tsc --noEmit`). Build = `pnpm build`. Preservation test = `pnpm test:preservation`.
- `@/*` resolves to `./src/*`. Live code: `app/**`, `src/components/**`, `src/content/**`, `src/lib/**`, `src/assets/**`, `public/**`.
- **Do NOT touch dead code:** `src/app/**`, `src/main.tsx`, `index.html`, `src/styles/**`, `src/imports/**`.
- Brand palette (exact): Primary `#4F7C86`, Secondary/Mist `#7FA3AA`, Sand `#D8C4A8`, Off-white `#F7F5F1`, Light Neutral `#E7E2D9`, Charcoal `#2E3133`, Card `#FFFFFF`. Primary-tint `#DCE6E8`, soft section `#EEF1F0`.
- Accent rule: eyebrow/label/step text uses **primary `#4F7C86`** on light; **sand `#D8C4A8`** or mist on dark (charcoal) surfaces. Sand is decorative-fill only on light.
- Preserve all existing functionality: contact form, links, tracking, JSON-LD schema, sitemap, robots, reduced-motion + focus-visible behavior.
- Light-only. No dark mode.
- Asset source directory: `/Users/jeselcura/IONOS HiDrive/users/jesscura28/JeselCura-Macbook/JeselCuraMe/`.
- Commit after each task.

---

### Task 1: Import brand logo + favicon assets into `public/`

**Files:**
- Create: `public/brand/jesel-cura-logo-horizontal.png`, `public/brand/jesel-cura-icon.png`, `public/brand/jesel-cura-logo-horizontal-reversed.png`
- Create: `public/favicon.ico`, `public/apple-touch-icon.png`, `public/android-chrome-192x192.png`, `public/android-chrome-512x512.png`

**Interfaces:**
- Produces: static asset paths `/brand/jesel-cura-logo-horizontal.png`, `/brand/jesel-cura-icon.png`, `/favicon.ico`, `/apple-touch-icon.png`, `/android-chrome-192x192.png`, `/android-chrome-512x512.png` used by Tasks 4 and 5.

- [ ] **Step 1: Copy the asset files**

```bash
cd "/Users/jeselcura/IONOS HiDrive/users/jesscura28/JeselCura-Macbook/Github/JeselCura-New"
SRC="/Users/jeselcura/IONOS HiDrive/users/jesscura28/JeselCura-Macbook/JeselCuraMe"
mkdir -p public/brand
cp "$SRC/jesel-cura-logo-horizontal.png" public/brand/jesel-cura-logo-horizontal.png
cp "$SRC/jesel-cura-icon.png" public/brand/jesel-cura-icon.png
cp "$SRC/jesel-cura-logo-horizontal-reversed.png" public/brand/jesel-cura-logo-horizontal-reversed.png
cp "$SRC/favicon.ico" public/favicon.ico
cp "$SRC/apple-touch-icon.png" public/apple-touch-icon.png
cp "$SRC/android-chrome-192x192.png" public/android-chrome-192x192.png
cp "$SRC/android-chrome-512x512.png" public/android-chrome-512x512.png
```

- [ ] **Step 2: Verify files exist and capture the horizontal logo's pixel dimensions**

Run:
```bash
cd "/Users/jeselcura/IONOS HiDrive/users/jesscura28/JeselCura-Macbook/Github/JeselCura-New"
ls -la public/brand public/favicon.ico public/apple-touch-icon.png public/android-chrome-192x192.png public/android-chrome-512x512.png
sips -g pixelWidth -g pixelHeight public/brand/jesel-cura-logo-horizontal.png
```
Expected: all files listed; note the width×height (the horizontal logo's aspect ratio) — record it for Task 4's `width`/`height` props.

- [ ] **Step 3: Commit**

```bash
git add public/brand public/favicon.ico public/apple-touch-icon.png public/android-chrome-192x192.png public/android-chrome-512x512.png
git commit -m "chore: add brand logo and favicon assets"
```

---

### Task 2: Remap color tokens in `app/globals.css`

**Files:**
- Modify: `app/globals.css` (`@theme` block lines ~3-13, `:root` block lines ~15-43, `.button-primary` ~175-179, `.section-soft` ~191-193)

**Interfaces:**
- Produces: remapped Tailwind color utilities (`bg-ivory`, `bg-cream`, `text-charcoal`, `text-sage`, `bg-sage-soft`, `text-gold`, `bg-stone`) now resolving to the brand palette, plus two new utilities `*-sand` and `*-mist`. Consumed by all components and Task 3.

- [ ] **Step 1: Replace the `@theme` block**

In `app/globals.css`, replace the existing `@theme { … }` (lines ~3-13) with:

```css
@theme {
  --font-sans: Inter, "Plus Jakarta Sans", system-ui, sans-serif;
  --font-heading: Sora, "Plus Jakarta Sans", Inter, system-ui, sans-serif;
  --color-ivory: #f7f5f1;
  --color-cream: #ffffff;
  --color-sage: #4f7c86;
  --color-sage-soft: #dce6e8;
  --color-charcoal: #2e3133;
  --color-stone: #e7e2d9;
  --color-gold: #4f7c86;
  --color-sand: #d8c4a8;
  --color-mist: #7fa3aa;
}
```

- [ ] **Step 2: Replace the color-related `:root` custom properties**

In `app/globals.css` `:root` block, set these values (keep the `--text-*` scale untouched):

```css
:root {
  color-scheme: light;
  --background: #f7f5f1;
  --foreground: #2e3133;
  --card: #ffffff;
  --muted: #62655f;
  --border: rgba(46, 49, 51, 0.14);
  --sage: #4f7c86;
  --sage-soft: #dce6e8;
  --gold: #4f7c86;
  --sand: #d8c4a8;
  --mist: #7fa3aa;
  --shadow-soft: 0 22px 65px rgba(46, 49, 51, 0.1);
  --shadow-lift: 0 30px 90px rgba(46, 49, 51, 0.14);
  /* --text-* scale unchanged below */
```

- [ ] **Step 3: Point the primary button at the brand primary**

Replace `.button-primary` (lines ~175-179):

```css
.button-primary {
  background: var(--sage);
  color: #ffffff;
  box-shadow: 0 16px 34px rgba(79, 124, 134, 0.28);
}
```

- [ ] **Step 4: Cool the soft-section background**

Replace `.section-soft`:

```css
.section-soft {
  background: #eef1f0;
}
```

- [ ] **Step 5: Verify lint + build**

Run:
```bash
pnpm lint && pnpm build
```
Expected: both succeed (no TS errors; Tailwind compiles the new `sand`/`mist` utilities used later — utilities are generated on demand so this build has no consumer yet, which is fine).

- [ ] **Step 6: Commit**

```bash
git add app/globals.css
git commit -m "feat: remap color tokens to brand-kit blue-green palette"
```

---

### Task 3: Retint hard-coded hex in components

**Files:**
- Modify: `src/components/Hero.tsx:7` (gradient), `:31,:44,:57` (shadows), `:42-43` (glows)
- Modify: `src/components/Footer.tsx:8` (`#eee8dc`)
- Modify: `src/components/ServiceCard.tsx:6` (shadow rgba)
- Modify: `src/components/Header.tsx:26` (shadow rgba)
- Modify: `src/components/CTA.tsx:14` (eyebrow accent on dark band)
- Modify: `app/globals.css:149,175,186,187,312` (warm colors encoded as `rgba()` that the Task 2 hex remap did not cover)

**Interfaces:**
- Consumes: tokens from Task 2.
- Produces: no new interface; visual consistency only.

- [ ] **Step 1: Retint the Hero gradient and glows**

In `src/components/Hero.tsx` line 7, replace the warm gradient:
```
bg-[linear-gradient(135deg,#f7f2e8_0%,#fffaf0_46%,#dfe5d8_100%)]
```
with:
```
bg-[linear-gradient(135deg,#f7f5f1_0%,#ffffff_46%,#dce6e8_100%)]
```
On line 8, replace the two `rgba(255,250,240,…)` overlay stops with `rgba(255,255,255,…)` (same alphas).
On line 43, replace `bg-gold/16` with `bg-sand/30`.
On lines 31, 44, 57, replace each `rgba(41,43,37,` with `rgba(46,49,51,` (keep the trailing alpha and value).

- [ ] **Step 2: Cool the Footer background**

In `src/components/Footer.tsx` line 8, replace `bg-[#eee8dc]` with `bg-[#eef1f0]`.

- [ ] **Step 3: Recompute the two component shadow rgbas**

In `src/components/ServiceCard.tsx` line 6, replace `rgba(41,43,37,0.14)` with `rgba(46,49,51,0.14)`.
In `src/components/Header.tsx` line 26, replace `rgba(41,43,37,0.16)` with `rgba(46,49,51,0.16)`.

- [ ] **Step 4: Fix the CTA eyebrow accent on the dark band**

In `src/components/CTA.tsx` line 14, replace `<p className="eyebrow text-gold">Next step</p>` with `<p className="eyebrow text-sand">Next step</p>` (sand reads well on charcoal; the light-surface eyebrows keep the primary via the `.eyebrow` default).

- [ ] **Step 5: Retint the warm `rgba()` colors in `app/globals.css`**

Task 2's remap only changed hex tokens; these five lines encode old warm colors as `rgba()` and must be updated:
- Line ~149 `.surface` background: `rgba(255, 250, 240, 0.88)` → `rgba(255, 255, 255, 0.88)`
- Line ~175 `.button:focus-visible` outline: `rgba(173, 136, 76, 0.38)` → `rgba(79, 124, 134, 0.40)` (primary-based focus ring)
- Line ~186 `.button-secondary` border-color: `rgba(41, 43, 37, 0.2)` → `rgba(46, 49, 51, 0.2)`
- Line ~187 `.button-secondary` background: `rgba(255, 250, 240, 0.78)` → `rgba(255, 255, 255, 0.78)`
- Line ~312 `.prose-link` text-decoration-color: `rgba(143, 155, 122, 0.58)` → `rgba(79, 124, 134, 0.58)` (primary underline)

- [ ] **Step 6: Verify no warm color (hex OR rgba) remains in live code**

Run:
```bash
cd "/Users/jeselcura/IONOS HiDrive/users/jesscura28/JeselCura-Macbook/Github/JeselCura-New"
grep -rniE "#f7f2e8|#fffaf0|#dfe5d8|#8f9b7a|#ad884c|#292b25|#cfc3b3|#eee8dc|247, ?242, ?232|255, ?250, ?240|143, ?155, ?122|173, ?136, ?76|41, ?43, ?37|223, ?229, ?216" app src/components src/content src/lib
```
Expected: **no output** (exit 1). (`rgba(46, 49, 51, …)` — the new charcoal — is fine and must NOT match.)

- [ ] **Step 7: Verify build**

Run: `pnpm build`
Expected: succeeds.

- [ ] **Step 8: Commit**

```bash
git add src/components/Hero.tsx src/components/Footer.tsx src/components/ServiceCard.tsx src/components/Header.tsx src/components/CTA.tsx app/globals.css
git commit -m "feat: retint hard-coded component and rgba colors to brand palette"
```

---

### Task 4: Wire the new logo into header and footer

**Files:**
- Modify: `src/content/site.ts:18-23` (`brand` object)
- Modify: `src/components/Header.tsx:16` (logo `Image` props)
- Modify: `src/components/Footer.tsx:11` (logo `Image` props)

**Interfaces:**
- Consumes: `/brand/jesel-cura-logo-horizontal.png` and `/brand/jesel-cura-icon.png` from Task 1, and the recorded pixel dimensions from Task 1 Step 2.
- Produces: `brand.wordmark`, `brand.monogram` new paths.

- [ ] **Step 1: Update the `brand` object paths**

In `src/content/site.ts`, replace lines 19-20 (inside `export const brand = {`):
```ts
  wordmark: "/brand/jesel-cura-logo-horizontal.png",
  monogram: "/brand/jesel-cura-icon.png",
```
Leave `portrait` and `casualPortrait` unchanged.

- [ ] **Step 2: Set correct intrinsic dimensions on the header logo**

In `src/components/Header.tsx` line 16, update the `Image` `width`/`height` to match the PNG's real aspect ratio recorded in Task 1 Step 2 (e.g. if the file is 1024×220, use `width={1024} height={220}`). Keep the rendered classes `h-9 w-auto object-contain sm:h-10` and `priority`. Keep `alt="Jesel Cura logo"`.

- [ ] **Step 3: Set correct intrinsic dimensions on the footer logo**

In `src/components/Footer.tsx` line 11, update the `Image` `width`/`height` to the same real aspect ratio. Keep `className="h-10 w-auto object-contain"` and `alt="Jesel Cura logo"`.

- [ ] **Step 4: Verify build + visually confirm no distortion**

Run: `pnpm build`
Expected: succeeds. Then in Task 7's browser check, confirm the wordmark renders crisp and undistorted in header and footer.

- [ ] **Step 5: Commit**

```bash
git add src/content/site.ts src/components/Header.tsx src/components/Footer.tsx
git commit -m "feat: use new horizontal brand logo in header and footer"
```

---

### Task 5: Add favicon + web manifest metadata

**Files:**
- Create: `public/site.webmanifest`
- Modify: `src/lib/metadata.ts` (add `icons` to returned `Metadata`)
- Modify: `app/layout.tsx` (add `manifest` + `themeColor` via metadata/viewport)

**Interfaces:**
- Consumes: favicon assets from Task 1.
- Produces: `<link rel="icon">`/apple-touch/manifest tags site-wide.

- [ ] **Step 1: Create the web manifest**

Create `public/site.webmanifest`:
```json
{
  "name": "Jesel Cura",
  "short_name": "Jesel Cura",
  "icons": [
    { "src": "/android-chrome-192x192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/android-chrome-512x512.png", "sizes": "512x512", "type": "image/png" }
  ],
  "theme_color": "#4f7c86",
  "background_color": "#f7f5f1",
  "display": "standalone"
}
```

- [ ] **Step 2: Add `icons` to the metadata factory**

In `src/lib/metadata.ts`, add to the returned object (inside `return { … }`, after `robots`):
```ts
    icons: {
      icon: [{ url: "/favicon.ico", sizes: "any" }],
      shortcut: ["/favicon.ico"],
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    },
    manifest: "/site.webmanifest",
```

- [ ] **Step 3: Add theme color to the root layout**

In `app/layout.tsx`, after the existing `metadata` export, add:
```ts
import type { Viewport } from "next";

export const viewport: Viewport = {
  themeColor: "#4f7c86",
};
```
(Place the `import type { Viewport }` alongside the existing `import type { Metadata }` at top.)

- [ ] **Step 4: Verify build and rendered head**

Run: `pnpm build && pnpm start &` then
```bash
sleep 3 && curl -s http://localhost:3000/ | grep -iE "favicon|apple-touch|manifest|theme-color"
```
Expected: `<link rel="icon" href="/favicon.ico"...>`, apple-touch-icon, manifest, and `theme-color` meta present. Then `kill %1`.

- [ ] **Step 5: Commit**

```bash
git add public/site.webmanifest src/lib/metadata.ts app/layout.tsx
git commit -m "feat: wire favicon, apple-touch-icon, and web manifest"
```

---

### Task 6: Fix the About-page "Calm Systems for Recurring Work" framework content

**Files:**
- Modify: `src/content/site.ts` (add `calmSystemsFramework` export near `workStarts`, ~line 145)
- Modify: `app/about/page.tsx:4` (import) and `:47` (map source)

**Interfaces:**
- Consumes: nothing new.
- Produces: `calmSystemsFramework: { title: string; body: string }[]` (4 items).

**Why:** The About page currently maps `workStarts` (the *engagement* steps: Initial call / Audit / Design and prioritize / Implement and adjust) under the "Calm Systems for Recurring Work" heading. The spec names this framework's four stages differently: Diagnose friction → Map recurring work and workflows → Prioritize practical systems → Implement and adjust with the team.

- [ ] **Step 1: Add the framework data**

In `src/content/site.ts`, after the `workStarts` array (ends ~line 145), add:
```ts
export const calmSystemsFramework = [
  {
    title: "Diagnose friction",
    body: "Find where recurring customer work is breaking down before adding more process or another tool.",
  },
  {
    title: "Map recurring work and workflows",
    body: "Trace the real onboarding, support, SOP, and handoff work around the systems your team already uses.",
  },
  {
    title: "Prioritize practical systems",
    body: "Decide which workflows, SOPs, and routines will relieve the most pressure first, without overbuilding.",
  },
  {
    title: "Implement and adjust with the team",
    body: "Build the systems inside your live workflow, then refine them with the people who run the work day to day.",
  },
];
```

- [ ] **Step 2: Import and use it on the About page**

In `app/about/page.tsx` line 4, add `calmSystemsFramework` to the import:
```ts
import { audiences, brand, calmSystemsFramework, pageMetadata, workStarts } from "@/content/site";
```
Then on line 47, change `{workStarts.map((item) => (` to `{calmSystemsFramework.map((item) => (`.

Note: `workStarts` is still used elsewhere on the page? It is not — only the framework section used it. If `pnpm lint` reports `workStarts` unused, remove it from the import.

- [ ] **Step 3: Verify lint (catches unused import) + build**

Run: `pnpm lint && pnpm build`
Expected: both pass. If `workStarts` is flagged unused, remove it from the line-4 import and re-run.

- [ ] **Step 4: Commit**

```bash
git add src/content/site.ts app/about/page.tsx
git commit -m "fix: use correct four-stage framework on About page"
```

---

### Task 7: Full verification pass

**Files:** none (verification only).

- [ ] **Step 1: Lint, build, preservation test**

Run:
```bash
cd "/Users/jeselcura/IONOS HiDrive/users/jesscura28/JeselCura-Macbook/Github/JeselCura-New"
pnpm lint && pnpm build && pnpm test:preservation
```
Expected: all pass.

- [ ] **Step 2: Confirm no stray warm hex anywhere in live code**

Run:
```bash
grep -rniE "#f7f2e8|#fffaf0|#dfe5d8|#8f9b7a|#ad884c|#292b25|#cfc3b3|#eee8dc|247, ?242, ?232|255, ?250, ?240|143, ?155, ?122|173, ?136, ?76|41, ?43, ?37|223, ?229, ?216" app src/components src/content src/lib
```
Expected: no output.

- [ ] **Step 3: Browser smoke check (new palette + logo + favicon + links)**

Start the server (`pnpm start` after build, or `pnpm dev`), then via the in-app browser verify:
- Home `/`: blue-green primary buttons, cool off-white background, new horizontal logo in header + footer, favicon in the tab.
- `/fractional-customer-success-manager` (a service page): Who / What we work on / Outcomes / 4-step engagement all render; header Services dropdown lists all four priority services.
- `/case-studies/<any>`: "Results Snapshot" box shows 3 bullets, retinted panel reads well.
- `/about`: framework section shows **Diagnose friction / Map recurring work and workflows / Prioritize practical systems / Implement and adjust with the team**.
- `/contact`: form intact; "Book a call" primary is blue-green.
- No console errors. Click through nav + homepage resource-cluster links — no 404s.

- [ ] **Step 4: Spot-check AA contrast**

Confirm (via browser devtools or manual check) AA (≥4.5:1 text / ≥3:1 large) on: eyebrow text on off-white, primary button label, CTA band eyebrow (sand on charcoal), footer text, nav hover.

- [ ] **Step 5: Final commit if any fixes were made during verification**

```bash
git add -A && git commit -m "chore: verification fixes for brand rebrand" || echo "nothing to commit"
```

---

## Self-Review

**Spec coverage:**
- §1 color remap → Task 2. ✓
- §2 accent/contrast rule → Task 2 (gold→primary), Task 3 Step 4 (CTA sand), Task 7 Step 4 (verify). ✓
- §3 hero/decorative retint → Task 3. ✓
- §4 logo + favicon/manifest → Tasks 1, 4, 5. ✓
- §5 gap-close: internal links → Task 7 Step 3 (verified resolvable during planning: all cluster slugs exist); service pages → Task 7 Step 3; case-study snapshot → already compliant, verified Task 7; about framework → Task 6; contact → already compliant; breadcrumbs → schema present, unchanged. ✓
- §6 accessibility/responsive → Task 7 Step 4 + preserved behavior. ✓
- OG image regeneration → intentionally deferred (noted as lower-priority in spec); not blocking.

**Placeholder scan:** No TBD/TODO; all code shown. Task 1 Step 2 records a real measured value used in Task 4 (not a placeholder — an explicit measure step).

**Type consistency:** `calmSystemsFramework` shape `{ title, body }[]` matches how `workStarts` is consumed on the About page (`item.title`, `item.body`), so the map body needs no other change. `brand.wordmark`/`brand.monogram` remain strings.
