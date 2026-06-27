# Jesel Cura — Premium Portfolio + Operations Consulting Site

## Context

Jesel Cura needs a high-end personal brand + consulting website (JeselCura.me) positioning her as a **Director of Operations / Customer Success Strategist / Business Operations Consultant** — not a generic VA. The brief (in `src/imports/pasted_text/jesel-cura-portfolio-figma.txt`) asks for a MultiplyMii-inspired, calm, editorial, conversion-focused multi-page site with a real, working contact form.

Decisions confirmed with the user:
- **Build the complete multi-page site now** (Home, About, Expertise, Experience, Blog index, Blog post, Case study, Contact, 404, shared Header/Footer).
- **Contact form uses a real Supabase backend** — submissions are saved and viewable later. (User acknowledged the PII caveat.)

Current state: `src/app/App.tsx` is an empty shell. The project ships a full shadcn-style Radix UI component library at `src/app/components/ui/` (button, card, accordion, input, select, form, tabs, navigation-menu, carousel, etc.), plus `motion`, `react-router` v7, `react-hook-form` 7.55.0, `lucide-react`, `sonner`. There is **no `@make-kits` design system** — the `ui/` library is what we build on. No routing is wired yet.

## Design direction (honoring the brief literally)

**Stance:** editorial / premium-minimal. Spacious, asymmetric editorial compositions, hairline dividers, generous whitespace, restrained motion.

**Palette** (brief's exact tokens) — write into `src/styles/theme.css` `:root` (keep `.dark` block and `@theme inline` mappings intact):
- `--background` Warm Ivory `#F6F2EA`
- `--foreground` Charcoal `#2D2D2D`
- `--card` `#FBF8F2` / `--card-foreground` `#2D2D2D`
- `--secondary` Soft Sage Mist `#DDE2D6`
- `--accent` Olive Sage `#8E987B`
- `--muted` `#E7E1D7` / `--muted-foreground` `#6B6F62`
- `--primary` Charcoal `#2D2D2D` / `--primary-foreground` ivory `#F6F2EA`
- `--border` stone hairline `rgba(45,45,45,0.12)`, `--ring` olive sage
- Add one custom warm-gold accent var `--gold: #B08D57` (echoes the logo's gold "C" + heart) used sparingly for eyebrow rules / small flourishes.

**Typography:** add `@import` for **Fraunces** (editorial display serif — matches the wordmark's high-contrast serif) and **Manrope** (clean humanist sans for body/UI) at the top of `src/styles/fonts.css`. Wire `--font-serif`/`--font-sans` and apply: serif to `h1–h6` and body to `body` via the base layer in `theme.css`. Do not use Tailwind font-size/weight classes (respect existing base styles).

**Brand assets** (import as ES modules; pass binding to `src`):
- `src/imports/2B33...png` (horizontal "Jesel Cura" wordmark) → Header + Footer.
- `src/imports/45D0...png` (JC monogram) → small mark / mobile menu / footer accent.
- `src/imports/8A68...png` (stacked wordmark) → optional hero/about flourish.
- `src/imports/Jess-Portrait.JPG` (professional suit headshot) → Home hero + About hero.
- `src/imports/IMG_1983.jpeg` (casual headshot) → About "philosophy" / human moment.
- Supplemental imagery (blog/case-study/industry photos) → Unsplash, muted professional tones, with descriptive alt text and a bg color on containers.

## Architecture

**Routing — react-router v7 Data mode.**
- `src/app/App.tsx` → `<RouterProvider router={router} />` (default export).
- `src/app/routes.tsx` → `createBrowserRouter` with a Root layout and children. Include a `ScrollToTop`/scroll-reset behavior on navigation.

Routes:
```
/                 RootLayout (Header + <Outlet/> + Footer)
  index           Home
  about           About
  expertise       Expertise (Services)
  experience      Experience (Portfolio)
  blog            Blog index
  blog/:slug      Blog post
  work/:slug      Case study template
  contact         Contact
  inbox           Inquiries view (access-code gated, lists Supabase submissions)
  *               NotFound (404)
```

**Content data — single source of truth:** `src/app/data/site.ts` exporting typed arrays used by both Home sections and inner pages: `navLinks`, `services` (6 pillars w/ bullets), `experience` (6 roles w/ outcome bullets), `caseStudies` (3–4, with slug + body), `industries`, `process` (Assess/Structure/Support/Optimize), `faqs`, `testimonials` (placeholder copy, clearly real-sounding but not fabricated metrics), `blogPosts` (slug, category, date, readTime, excerpt, image, body). No fabricated numbers (brief constraint).

**Components** (`src/app/components/`, kebab-case files):
- `layout/root-layout.tsx`, `layout/header.tsx` (sticky; shrink + translucent blur on scroll via scroll listener + motion; desktop nav + `Book a Call` CTA; mobile sheet/drawer menu), `layout/footer.tsx`.
- `common/reveal.tsx` (motion fade-up-on-scroll wrapper, respects `prefers-reduced-motion`), `common/section-header.tsx` (gold eyebrow rule + serif heading + sub), `common/cta-banner.tsx`.
- `cards/service-card.tsx`, `cards/case-study-card.tsx`, `cards/blog-card.tsx` (image zoom on hover), `cards/impact-card.tsx`, `cards/testimonial-carousel.tsx` (embla or react-slick), `common/process-step.tsx`, `common/industry-tile.tsx`, `common/experience-timeline.tsx`, `common/faq.tsx` (wraps `ui/accordion`).
- Reuse existing `ui/` primitives everywhere (button, card, accordion, input, textarea, select, form, badge, tabs, navigation-menu, sheet/drawer, sonner toaster). Do not hand-roll buttons/inputs/accordions.

**Pages / sections:**
- **Home** composes all 13 sections from the brief: sticky header, editorial hero (portrait + floating impact cards + trust strip), "What I Help Businesses Do", 6-card Expertise grid, Operational Impact/outcomes, Experience highlights (timeline/tabbed), How I Work (4-step rail), Industries, Case Studies, Testimonials, Blog preview (3 cards), FAQ accordion, Final CTA + contact preview.
- **About:** brand hero, executive bio, operations philosophy, career highlights, industries, CTA.
- **Expertise:** services hero, 6 expertise sections (title, summary, deliverables/outcomes, who it's for), FAQ, CTA.
- **Experience:** curated timeline, case-study-style role summaries, industries, tools/systems, CTA.
- **Blog index:** featured hero, category filter chips (working `useState` filter), card grid, author intro, pagination concept.
- **Blog post:** hero image, category/date/read time, title, reading-progress bar, rich content, callout boxes, author bio, related posts, CTA banner. Resolves post by `:slug` from `site.ts`; 404 fallback for unknown slug.
- **Case study:** challenge/context, scope, operational improvements, CTA. Resolves by `:slug`.
- **Contact:** hero, form, contact details, next-steps/FAQ, calendar CTA block.
- **NotFound:** calm branded 404 with link home.

## Contact form + Supabase backend

Frontend (`Contact` page + homepage contact preview):
- `react-hook-form` (v7.55.0) + the existing `ui/form` + `ui/input`/`ui/textarea`/`ui/select`.
- Fields: Full Name, Email, Company/Business, Website, "What do you need help with?" (select), Engagement type/budget (optional), Message. Honeypot field for spam.
- States: default, focus/hover, inline validation errors, loading, success, error — with restrained motion + `sonner` toast. No page reload (async submit). Accessible labels + `aria` error wiring. Mobile stacked layout.

Backend (after the user connects Supabase via the modal — see Verification):
- `supabase/functions/server/index.tsx` (Hono): `POST /make-server-<id>/inquiries` validates + stores each submission in `kv_store` under key `inquiry:<timestamp>:<uuid>`; `GET /make-server-<id>/inquiries` returns the list, guarded by a simple admin access-code header.
- Frontend reads project ref + anon key from autogenerated `utils/supabase/info.tsx`.
- `inbox` page: enter access code → fetch + render submissions in a simple table (`ui/table`/cards). Note PII caveat in UI copy.
- Do NOT edit `kv_store.tsx` or `info.tsx` (autogenerated).

## Files to create/modify

- Modify: `src/app/App.tsx`, `src/styles/theme.css`, `src/styles/fonts.css`.
- Create: `src/app/routes.tsx`, `src/app/data/site.ts`, all page files under `src/app/pages/`, all components under `src/app/components/{layout,common,cards}/`.
- Create (post-connect): `supabase/functions/server/index.tsx` routes for inquiries.
- Packages: all needed deps already installed (`motion`, `react-router`, `react-hook-form`, `lucide-react`, `sonner`, `embla-carousel-react`/`react-slick`). Install only if a chosen carousel lib is missing.

## Verification

1. Confirm the Vite dev server (already running) renders without errors; open the preview surface (not localhost).
2. Click through every route via the header/footer nav; confirm Home renders all 13 sections, sticky header shrinks/blurs on scroll, mobile menu works, and reveal animations fire.
3. Blog: filter chips filter cards; clicking a card opens the post; reading-progress bar tracks scroll; unknown slug → 404. Case study slug resolves; unknown → 404.
4. Responsive: check ~375px (mobile), ~768px (tablet), ~1280px (desktop) — grids collapse, hero stacks, nav switches to drawer.
5. Contact form: trigger validation errors, then a valid submit → loading → success state + toast; verify a row lands in Supabase (via `inbox` with the access code) once connected.
6. Confirm AA text contrast on ivory background and that imported brand/portrait assets load.

## Notes / caveats

- Use `supabase_connect` MCP tool at the start of implementation so the backend files exist before wiring the form; build the polished frontend first regardless.
- Reuse `src/app/components/ui/*` for all primitives — do not recreate buttons/inputs/accordions.
- Keep all real copy on-brand (operations/CX leadership); no fabricated metrics.
