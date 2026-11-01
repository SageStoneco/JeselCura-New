---
name: JeselCura
description: Bold, warm, colorful brand for a fractional Customer Success & Operations consultant — energetic, clear, never chaotic.
colors:
  ink-plum: "#1f1033"
  signal-coral: "#ff5d73"
  golden-pulse: "#ffb627"
  teal-clarity: "#00b8a9"
  cloud-white: "#fbf9ff"
  soft-lavender: "#e8e1f5"
  lavender-gray: "#e3deec"
  muted-plum: "#574f63"
typography:
  hero:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "clamp(2.5rem, calc(1.75rem + 3.2vw), 4.25rem)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.045em"
  section-title:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "clamp(2.15rem, calc(1.45rem + 2.1vw), 3rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  card-title:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "clamp(1.125rem, calc(1rem + 0.35vw), 1.375rem)"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0"
  label:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
    fontSize: "0.72rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.14em"
rounded:
  sm: "12px"
  md: "14px"
  lg: "16px"
  xl: "18px"
  card: "26px"
  pill: "999px"
components:
  button-primary:
    backgroundColor: "{colors.signal-coral}"
    textColor: "{colors.cloud-white}"
    rounded: "{rounded.pill}"
    padding: "0.82rem 1.28rem"
  button-secondary:
    backgroundColor: "{colors.cloud-white}"
    textColor: "{colors.ink-plum}"
    rounded: "{rounded.pill}"
  surface-card:
    backgroundColor: "{colors.cloud-white}"
    textColor: "{colors.ink-plum}"
    rounded: "{rounded.md}"
    padding: "1.75rem"
  plum-band-card:
    backgroundColor: "{colors.ink-plum}"
    textColor: "{colors.cloud-white}"
    rounded: "{rounded.lg}"
    padding: "1.75rem"
  eyebrow:
    textColor: "{colors.ink-plum}"
    typography: "{typography.label}"
---

# Design System: JeselCura

## 1. Overview

**Creative North Star: "The Signal Ring"**

JeselCura is the brand of a fractional Customer Success & Operations consultant, and it works the way she does: it reads the room and reads the health score at the same time. The whole system points at one motif — a partial ring in three brand colors (coral → gold → teal, always in that order), deliberately left open because the work of customer success is never "100% done." That mark is the North Star: warm enough to be trusted, sharp enough to be believed.

The register is **bold, warm, and colorful — but never chaotic, never gushing.** Think a well-run onboarding call: energetic, clear, and always moving toward an outcome. Confidence without corporate flatness. Depth and energy come from committed color (Ink Plum grounds, Signal Coral action, Golden Pulse and Teal Clarity as signals) and from a true three-role type system — a warm serif display, a clean working sans, and a precise monospace "data voice" — never from decorative glass or noise. The palette and the ring carry the enthusiasm so the words, and the metrics, can stay precise.

This system explicitly rejects four things, carried straight from the brand's anti-references: the blue-gradient, buzzword **generic-SaaS/corporate** template; the thrown-together **cheap-freelancer/gig** look; the neon hard-sell **loud-agency** aesthetic (bold is not the same as gushing); and the sterile, dense **cold/clinical-enterprise** dashboard.

**Key Characteristics:**
- Cloud White primary ground with Ink Plum anchor bands (hero portrait panel, "How it works", footer, CTA)
- Signal Coral as the single primary action color — CTAs, links, ring lead
- Golden Pulse and Teal Clarity as deliberate signal accents (tags, hover, data, success)
- Three type roles never mixed in one line: Fraunces display, Inter body, IBM Plex Mono utility
- The Signal Ring motif as monogram, favicon, and section accent
- Bold, committed color held in order — energetic, not loud

## 2. Colors

Six colors, each with a job. Ink Plum and Cloud White carry the page; Coral, Gold, and Teal do the signaling; Lavender softens the transitions.

### Primary
- **Ink Plum** (#1F1033): The dark ground, all headlines, and the footer. Anchors the page and stands in for black without its coldness. Used as full-bleed "drenched" bands for punch.
- **Signal Coral** (#FF5D73): The one primary accent — CTAs, links, the ring's lead color, focus rings, in-heading emphasis. This is the brand's action color.

### Secondary
- **Golden Pulse** (#FFB627): Highlights, tags, hover states, and mono step-numbers on dark bands. High-energy but reserved for accent, never body.
- **Teal Clarity** (#00B8A9): The supporting accent — data points, success states, the ring's third arc.

### Neutral
- **Cloud White** (#FBF9FF): The primary light background — the paper the system is printed on.
- **Soft Lavender** (#E8E1F5): Section tinting, card surfaces, and secondary text on dark grounds.
- **Lavender-Gray** (#E3DEEC) / **Muted Plum** (#574F63): Borders and muted body text. Muted Plum holds ≥4.5:1 on Cloud White — use it instead of low-opacity gray.

### Named Rules
**The Continuous Signal Rule.** The ring's three colors always appear in the same order — coral, gold, teal — so it reads as one continuous signal, not three separate accents. Never reorder or recolor the arcs.

**The One Action Color Rule.** Signal Coral is the only color that means "act." CTAs and links are coral; nothing decorative borrows it. Gold and teal signal and highlight, they never call to action.

**The Warm-Muted Rule.** Muted text is Muted Plum (#574F63), never low-opacity gray on white. Opacity-muting light neutrals is the fastest way to fail contrast.

## 3. Typography

**Display Font:** Fraunces (with Georgia fallback)
**Body Font:** Inter (with system-ui fallback)
**Utility Font:** IBM Plex Mono (with ui-monospace fallback)

**Character:** A warm display face, a clear working face, and a precise data face. Fraunces carries the editorial voice, headlines, and name treatment; Inter keeps reading calm and modern; IBM Plex Mono is the measured "data voice" for metrics, tags, and labels. Three roles, **never mixed within a single line of text.**

### Hierarchy
- **Hero** (Fraunces, 700, clamp 2.5–4.25rem, tracking -0.045em): the one page-defining headline. Coral used for the emphasized phrase.
- **Section Title** (Fraunces, 700, clamp 2.15–3rem, tracking -0.04em): section headers.
- **Card / Case / Blog Title** (Fraunces, 600, ~1.1–1.5rem): titles inside cards.
- **Body** (Inter, 400, 16px, line-height 1.65): reading text, nav, UI labels. Cap measure at 65–75ch.
- **Label / Eyebrow** (IBM Plex Mono, 600, ~0.72rem, tracking 0.14em, uppercase): eyebrows, metrics, tags, step-numbers. The data voice.

### Named Rules
**The Three-Role Rule.** Fraunces for display, Inter for body, IBM Plex Mono for data/labels — and never two of them mixed in one line. The whole hierarchy depends on keeping the roles distinct.

**The Data-Voice Rule.** Anything that reads as a number, metric, tag, or eyebrow label goes in IBM Plex Mono, weights 400–600. It should always feel measured, never decorative. This is what turns a section kicker from an AI tell into deliberate brand voice.

## 4. Elevation

The system is mostly flat, with depth from **tonal layering of committed color** — Cloud White ground, Soft Lavender tints, Ink Plum drenched bands — rather than shadow chrome. Shadows are soft, wide, and plum-tinted, used sparingly for the hero portrait panel and floating captions. Decorative glassmorphism is banned.

### Shadow Vocabulary
- **Soft** (`box-shadow: 0 22px 65px rgba(31, 16, 51, 0.1)`): resting elevation for raised surfaces.
- **Lift** (`box-shadow: 0 30px 90px rgba(31, 16, 51, 0.14)`): emphasis / hover state.
- **Panel** (`box-shadow: 0 34px 100px rgba(31, 16, 51, 0.22)`): the hero Ink Plum portrait panel only.

### Named Rules
**The No-Glass Rule.** No backdrop-filter blur cards, no glass surfaces, no blurred color blobs. Depth comes from solid color layers and one soft plum-tinted shadow, never from decorative blur.

## 5. Components

### Buttons
- **Shape:** Pill (999px).
- **Primary:** Signal Coral fill, Cloud White text, soft coral shadow. Font is Inter (body role), not display.
- **Hover / Focus:** lifts `translateY(-2px)` on hover; 3px coral focus ring.
- **Secondary:** Cloud White fill, plum text, hairline plum border. **On Ink Plum bands:** a Cloud White button on the dark ground.

### Cards / Surfaces
- **Light surface:** Cloud White (or white) at 14px radius, hairline plum-tinted border, soft shadow.
- **Plum-band card:** on Ink Plum sections, `white/4%` fill with a `white/12` hairline, mono gold step-number, Fraunces title in Cloud White, Soft Lavender body.
- **No colored side-stripe accents; no nested cards.**

### Inputs / Fields
- **Style:** recessed light fill, hairline border, ~14px radius.
- **Focus:** Signal Coral ring — the same accent as buttons, keeping the interaction language consistent.

### Signature: The Signal Ring
The three-arc open ring (coral → gold → teal, tilted -20°) appears as the JC monogram, the favicon, and a section/hero accent. It is the brand's load-bearing motif; use it to carry energy where a page would otherwise reach for decoration.

### Inner-page hero (`PageHero.tsx`)
Every page except the homepage and `/podcast` opens with the same hero so the site reads as one system:
- **Frame:** `.page-hero` — Cloud White fading into a whisper of Soft Lavender, with a 3px Signal Ring rule (coral → gold → teal, in order) along the bottom edge.
- **Content:** optional back link (detail pages), mono eyebrow, Fraunces page title with **one** emphasized phrase (`<Emph>`: coral-deep text + Golden Pulse underline), Inter lede, the standard button row, and an optional reassurance note. Entrance reuses the homepage `hero-reveal` sequence.
- **Right column (optional):** `PortraitPanel` (portrait in the Ink Plum hero frame with the ring on its corner) for people pages — About, Experience, Contact; or `GlancePanel` (Ink Plum card, mono gold numbers, Fraunces items) for offer pages — Services (core services), Operations Audit (how it runs), service pages (what improves), case studies (results snapshot). Glance items must come from existing content; never invent numbers.
- **No right column:** a large, faint Signal Ring sits off the right edge on desktop (Blog, Case Studies, FAQ).
- The 404 uses the same frame with the open ring around "404" and links to the four most-visited destinations.

### Podcast (sub-brand: "Moonlit Tide")
The Young & Adulting Podcast is a personal + career show with its own look, kept as a **scoped sub-brand** so it never dilutes the consulting system.
- **Scope:** only inside a `.pod` wrapper — the homepage "Beyond the work" card (`PodcastBand.tsx`), the About/Resources card (`Podcast.tsx`), and the `/podcast` page body. The header, footer, and every consulting section stay in the Signal Ring kit.
- **Palette** (Tailwind `pod-*` tokens in `app/globals.css`): Deep Sea `#0F2C4C` ground, Sunset Coral `#FF6B57`, Mango `#FFB627` (same hex as Golden Pulse — the bridge between the two brands), Seafoam `#7FD6C2`, Moon Pearl `#F7F2E8`. Coral as small text on Pearl uses `#C23B27` for contrast.
- **Type:** Bricolage Grotesque condensed caps (`.pod-display`) with one Instrument Serif italic word (`.pod-serif`); Inter for body. Both podcast faces load with `preload: false`.
- **Signature:** the "Adulting in progress… 63%" bar (`.pod-progress`), the "with Jess" sticker, solid circle shapes (no blur), mango primary buttons (`.pod-button`).
- Spotify's colours appear only inside its player. The homepage section heading above the card stays in Fraunces so the page still reads as Jesel's site. No listener numbers until real ones are supplied.

### Navigation & Sticky CTA
- **Header:** JeselCura wordmark on Cloud White; Inter nav links (Services, Operations Audit, Case Studies, Resources, About, Podcast; the logo is the way home); coral "Book a call". A soft shadow arrives once the page scrolls.
- **Current page:** links carry a 3px Signal Ring underline (coral, gold, teal, in order) that draws in from the left on hover and stays drawn on the current page. Services counts as current on every service page.
- **Services mega-menu:** the four core services with teal line icons and a one-line description (`navBlurb` in `services.ts`), the remaining services as text links, and an Ink Plum "Not sure where to start?" panel that points at the Operations Audit. Items stagger in when it opens; Escape and clicking away close it.
- **Mobile:** the hamburger folds into an X and opens a full-height sheet with large Fraunces links (current page in coral), a two-by-two grid of core services, and Book a call with the email address at the bottom. Navigating closes it.
- A persistent bottom "Book a call" bar on mobile keeps the primary action a thumb away.

## 6. Motion

Motion is part of the voice, but it is spent in a few places rather than sprinkled everywhere. All of it lives in `app/globals.css` under "Motion system".

- **One signature entrance (hero).** Headline and copy rise out of a soft blur in a staggered sequence (ease-out-expo, ~760ms), the portrait wipes up inside its frame, a Golden Pulse underline draws under the emphasized phrase, and the Signal Ring draws itself arc by arc in coral -> gold -> teal order. Delays are set per element with an inline `--d` (ms).
- **Scroll-linked, not scroll-triggered.** Card grids (`.stagger`) rise in as a list, timeline rows (`.rule-draw`) draw their hairline left to right, and the closing-band ring (`.ring-on-view`) draws as it scrolls in. These run on CSS scroll timelines inside `@supports (animation-timeline: view())`; elsewhere they are static. Section headings do not animate.
- **Feedback.** Linked cards lift 4px with a coral-tinted border (`.lift`, hover-capable devices only), link arrows nudge forward (`.arrow-link`), buttons press to 0.97, and menus and FAQ answers fade in on open (`.pop-in`, via `@starting-style`).
- **Long-form pages** (case studies, blog posts) show a 3px reading-progress line across the top that fills in Signal Ring order.

- **Icons** come from the in-repo line set (`src/lib/icons.ts`, `<Icon />`): 24px grid, 1.75 stroke, round caps. They sit inline beside titles or labels in Teal Clarity (Golden Pulse on Ink Plum), never as tiles above every heading, and redraw their strokes when their card is hovered.
- **Praise ribbon.** Under the testimonials, a slow (70s) seamless loop of short client quotes and endorsements, edge-masked, paused on hover, and a static wrapped list under reduced motion.

### Named Rules
**The Visible-by-Default Rule.** Every keyframe animates *from* a hidden state *to* the element's resting style. With motion off (reduced motion, no scroll-timeline support, headless renderers) content is simply there; nothing waits on JavaScript to appear.

**The Reduced-Motion Rule.** `prefers-reduced-motion: reduce` switches every entrance and scroll-linked animation off outright and removes the hover lift.

## 7. Do's and Don'ts

### Do:
- **Do** ground the page in Cloud White with Ink Plum anchor bands (hero panel, "How it works", footer, CTA).
- **Do** keep Signal Coral as the only action color; links and CTAs are coral.
- **Do** put every metric, tag, and eyebrow in IBM Plex Mono, and pair a number with the one-line story behind it.
- **Do** keep the ring's arcs in coral → gold → teal order, always.
- **Do** use Muted Plum (#574F63) for muted text; verify ≥4.5:1 on Cloud White.
- **Do** let the palette and ring carry the energy so copy stays plain, active, and specific.

### Don't:
- **Don't** drift into **generic-SaaS/corporate** (blue gradients, buzzwords) or **cheap-freelancer/gig** template looks.
- **Don't** go **loud-agency/salesy** — bold is not gushing; keep enthusiasm tied to outcomes, not adjectives.
- **Don't** turn **cold/clinical-enterprise** — no sterile grays or dense dashboard chrome.
- **Don't** use glassmorphism: no backdrop-blur cards, no blurred color blobs.
- **Don't** mix two of the three type roles within a single line.
- **Don't** mute text with low opacity on light backgrounds; use Muted Plum.
- **Don't** use a colored `border-left`/`border-right` stripe as a card accent.

## 8. Logo assets

The master artwork is the JC monogram inside the open Signal Ring. Every asset below
is generated from one set of measurements taken off that master, expressed as
fractions of the square so the mark is identical at every size:

- **Ring:** mid-radius `0.304`, stroke `0.089` of the square, `stroke-linecap: butt`.
- **Arcs** (0° = east, clockwise, SVG coordinates): coral `200°→330°`,
  gold `330°→20°`, teal `20°→140.3°`, leaving one ~60° opening on the lower left.
  One ring, one opening — never three arcs with three gaps.
- **Monogram:** Fraunces 900 at optical size 24, cap block spanning `0.356–0.644`
  horizontally and `0.417–0.586` vertically.
- **Wordmark:** Fraunces 700, "Jesel" in the ground's ink colour and "Cura" in
  Signal Coral. Role line in IBM Plex Mono with `0.14em` tracking.

All logo SVGs carry **outlined paths, not `<text>`**. An SVG used as an `<img>`
cannot load a webfont, so a `<text>` logo silently renders in Georgia — outlines
make the mark render identically everywhere, offline and inside the CSP.

| File | Use |
| --- | --- |
| `public/brand/jeselcura-icon-mark.svg` | Monogram, plum ink, transparent ground |
| `public/brand/jeselcura-icon-mark-cloud.svg` | Monogram for dark grounds |
| `public/brand/jeselcura-icon-plum.svg` / `-cloud.svg` | Square app-icon lockups |
| `public/brand/jeselcura-wordmark-plum.svg` / `-cloud.svg` | Horizontal lockup with the role line |
| `public/brand/jeselcura-wordmark-*-no-tagline.svg` | Compact lockup for header/footer sizes |
| `public/brand/jeselcura-logo-light.svg` / `-dark.svg` | Lockups with a baked background |
| `public/favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, `android-chrome-*.png` | Browser and platform icons, Ink Plum ground |
| `public/assets/og-image.{svg,png,jpg}` | Share card |

In code, reach for `SignalRing` (`src/components/SignalRing.tsx`) rather than
redrawing the ring, and reference logo files through `brand` in `src/content/site.ts`.

### A note on coral and contrast

Signal Coral is only 2.84:1 on Cloud White, so it cannot carry body-copy text.
The One Action Color Rule still holds — coral marks every link — but in running
copy it lands on the **underline** (`.prose-link`) and fills the text on hover.
Coral as text is fine on Ink Plum bands, where it reaches 5.99:1.
