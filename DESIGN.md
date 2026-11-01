---
name: JeselCura
description: Bold, warm, colorful brand for a fractional Customer Success & Operations consultant and podcast host. Moonlit Tide: Deep Sea, Sunset Coral, Mango, Seafoam on Moon Pearl.
colors:
  deep-sea: "#0f2c4c"
  tide: "#1b3f66"
  sunset-coral: "#ff6b57"
  coral-deep: "#b8361f"
  mango: "#ffb627"
  seafoam: "#7fd6c2"
  seafoam-deep: "#1e7565"
  moon-pearl: "#f7f2e8"
  sand: "#eee6d6"
  muted-slate: "#4a5e78"
typography:
  hero:
    fontFamily: "Bricolage Grotesque, Arial Narrow, sans-serif"
    fontSize: "clamp(3.4rem, calc(1.9rem + 5.6vw), 7.25rem)"
    fontWeight: 800
    fontStretch: "75%"
    textTransform: uppercase
    lineHeight: 0.9
    letterSpacing: "-0.02em"
  section-title:
    fontFamily: "Bricolage Grotesque, Arial Narrow, sans-serif"
    fontSize: "clamp(2.6rem, calc(1.6rem + 3.2vw), 4.75rem)"
    fontWeight: 800
    fontStretch: "75%"
    textTransform: uppercase
    lineHeight: 0.92
  accent:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontStyle: italic
    fontWeight: 400
    fontSize: "1.06em"
  card-title:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(1.125rem, calc(1rem + 0.35vw), 1.375rem)"
    fontWeight: 700
    lineHeight: 1.12
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
    fontSize: "0.72rem"
    fontWeight: 600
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
    backgroundColor: "{colors.sunset-coral}"
    textColor: "{colors.deep-sea}"
    rounded: "{rounded.pill}"
    padding: "0.82rem 1.28rem"
  button-secondary:
    backgroundColor: "{colors.moon-pearl}"
    textColor: "{colors.deep-sea}"
    rounded: "{rounded.pill}"
  surface-card:
    backgroundColor: "#fffdf8"
    textColor: "{colors.deep-sea}"
    rounded: "{rounded.md}"
    padding: "1.75rem"
  deep-sea-band-card:
    backgroundColor: "{colors.deep-sea}"
    textColor: "{colors.moon-pearl}"
    rounded: "{rounded.lg}"
    padding: "1.75rem"
---

# Design System: JeselCura

## 1. Overview

**Creative North Star: "Moonlit Tide"**

JeselCura is the brand of Jesel "Jess" Cura: a fractional Customer Success & Operations consultant, a founder, and the host of The Young & Adulting Podcast. One personality runs through all of it: a Cancer (water, ruled by the moon), jolly, outgoing, adventurous, an achiever. The palette is built from that. Deep Sea is the achiever, grounded and trustworthy for clients; Sunset Coral is the outgoing energy and the only color that means "act"; Mango is the jolly sunshine; Seafoam is the adventurous ocean; Moon Pearl is the moon and home.

The register is **bold, warm, and colorful, but never chaotic and never gushing.** Condensed all-caps headlines with a single serif-italic word carry the voice; the palette carries the energy so the copy can stay plain, active, and specific. The consulting site and the podcast are one brand (the podcast is the same kit with more play: the "adulting in progress" bar, stickers, and the cover art).

This system explicitly rejects: **generic-SaaS/corporate** (buzzwords, stock photos), **cheap-freelancer/gig** looks, **loud-agency/salesy** hype, and **cold/clinical-enterprise** dashboards.

**Key Characteristics:**
- Moon Pearl primary ground, Deep Sea anchor bands (hero, "How it works", footer, CTA), Mango ticker band under the hero
- Sunset Coral as the single action color (CTAs, links, focus)
- Mango, Seafoam as signals (tags, stickers, data, success)
- Condensed caps display + one Instrument Serif italic word per headline
- Photos in an arch or inside a Deep Sea frame; solid circles (the coral "moon") instead of blur

## 2. Colors

Five colors with jobs, plus two neutrals and two type variants.

### Primary
- **Deep Sea** (#0F2C4C): dark ground, all headlines, footer. Stands in for black without its coldness.
- **Sunset Coral** (#FF6B57): the one action color. Buttons carry Deep Sea text (4.8:1). As *type* on Moon Pearl use **Coral Deep** (#B8361F, 5.3:1 on Moon Pearl, 4.7:1 on Sand).

### Secondary
- **Mango** (#FFB627): highlights, tags, hover, the hero ticker band, serif accents on Deep Sea. Never body text.
- **Seafoam** (#7FD6C2): stickers, labels on Deep Sea, data and success. As *type* on Moon Pearl use **Seafoam Deep** (#1E7565, 4.9:1).

### Neutral
- **Moon Pearl** (#F7F2E8): the light ground. **Sand** (#EEE6D6): section tint. **Tide** (#1B3F66): raised surfaces on Deep Sea.
- **Muted Slate** (#4A5E78): muted text, 6:1 on Moon Pearl. Never low-opacity gray on a light ground.

### Named Rules
**The One Action Color Rule.** Sunset Coral is the only color that means "act." Nothing decorative borrows it for a clickable look.

**The Contrast Rule.** Coral and Seafoam are fills; their `-deep` variants are for text on Moon Pearl. Coral type on Deep Sea is fine.

**The Warm-Muted Rule.** Muted text is Muted Slate, never opacity-muted gray on light grounds.

*Legacy token names (`plum`, `cloud`, `lavender`, `gold`, `teal`) remain as aliases in `app/globals.css` so older classes resolve to the new palette. Prefer `sea`, `pearl`, `sand`, `mango`, `foam` in new code.*

## 3. Typography

**Display:** Bricolage Grotesque (variable; width axis 75-100). **Accent:** Instrument Serif italic. **Body:** Inter. **Utility:** IBM Plex Mono.

### Hierarchy
- **Hero / Page / Section titles** (`type-hero`, `type-page-title`, `type-section-title`): Bricolage 800, width 75%, ALL CAPS, line-height ~0.9, tracking -0.02em. Include **one** `<span className="serif-accent">` word, sentence case, in coral-deep on light grounds or mango on Deep Sea.
- **Card / case / blog titles**: Bricolage 700, normal width, mixed case.
- **Body**: Inter 400, 16px, line-height 1.65, measure 65-75ch.
- **Label / eyebrow**: IBM Plex Mono 600, ~0.72rem, 0.14em tracking, uppercase: eyebrows, metrics, tags, step numbers.

### Named Rules
**The One-Accent Rule.** One serif-italic word per headline. More than that and it stops being an accent.

**The Data-Voice Rule.** Anything that reads as a number, metric, tag, or eyebrow goes in IBM Plex Mono. Pair every number with the story behind it, and never invent one.

## 4. Elevation

The system is mostly flat, with depth from **tonal layering of committed color** — Moon Pearl ground, Sand tints, Deep Sea drenched bands — rather than shadow chrome. Shadows are soft, wide, and Deep Sea-tinted, used sparingly for the hero portrait panel and floating captions. Decorative glassmorphism is banned.

### Shadow Vocabulary
- **Soft** (`box-shadow: 0 22px 65px rgba(15, 44, 76, 0.1)`): resting elevation for raised surfaces.
- **Lift** (`box-shadow: 0 30px 90px rgba(15, 44, 76, 0.16)`): emphasis / hover state.
- **Panel** (`box-shadow: 0 34px 100px rgba(15, 44, 76, 0.22)`): the Deep Sea portrait panel only.

### Named Rules
**The No-Glass Rule.** No backdrop-filter blur cards, no glass surfaces, no blurred color blobs. Depth comes from solid color layers and one soft plum-tinted shadow, never from decorative blur.

## 5. Components

### Buttons
- **Shape:** Pill (999px).
- **Primary:** Sunset Coral fill, Deep Sea text, soft coral shadow. Font is Inter (body role), not display.
- **Hover / Focus:** lifts `translateY(-2px)` on hover; 3px coral focus ring.
- **Secondary:** Moon Pearl fill, Deep Sea text, hairline Deep Sea border. **On Deep Sea bands:** a Moon Pearl outline or fill button on the dark ground.

### Cards / Surfaces
- **Light surface:** Cloud White (or white) at 14px radius, hairline plum-tinted border, soft shadow.
- **Deep Sea band card:** on Deep Sea sections, `white/4%` fill with a `white/12` hairline, mono mango step-number, Bricolage title in Moon Pearl, Sand body.
- **No colored side-stripe accents; no nested cards.**

### Inputs / Fields
- **Style:** recessed light fill, hairline border, ~14px radius.
- **Focus:** Signal Coral ring — the same accent as buttons, keeping the interaction language consistent.

### Signature elements
- **The "adulting in progress" bar** (`.pod-progress`): a pill track with a diagonal-striped coral fill. Used on podcast surfaces; a decorative motif, not a metric. Do not attach a real-looking percentage to consulting claims.
- **Stickers** (`.pod-sticker`): a pill with a serif-italic phrase ("Hi, I'm Jess", "with Jess"), slightly rotated.
- **The coral moon**: a solid Sunset Coral circle behind portraits and covers.
- **The ring accent**: `SignalRing` is kept as a quiet decorative arc, recolored coral -> mango -> seafoam (same order).
- **The ticker**: a static Mango band of five short promises under the hero.

### Inner-page hero (`PageHero.tsx`)
Every page except the homepage and `/podcast` opens with the same hero so the site reads as one system:
- **Frame:** `.page-hero` — Cloud White fading into a whisper of Soft Lavender, with a 3px coral → mango → seafoam rule along the bottom edge.
- **Content:** optional back link (detail pages), mono eyebrow, condensed-caps page title with **one** serif-italic accent phrase (`<Emph>`: coral-deep), Inter lede, the standard button row, and an optional reassurance note. Entrance reuses the homepage `hero-reveal` sequence.
- **Right column (optional):** `PortraitPanel` (portrait in the Deep Sea portrait frame with the ring on its corner) for people pages — About, Experience, Contact; or `GlancePanel` (Deep Sea card, mono mango numbers, Bricolage items) for offer pages — Services (core services), Operations Audit (how it runs), service pages (what improves), case studies (results snapshot). Glance items must come from existing content; never invent numbers.
- **No right column:** a large, faint ring accent sits off the right edge on desktop (Blog, Case Studies, FAQ).
- The 404 uses the same frame with the open ring around "404" and links to the four most-visited destinations.

### Podcast
The Young & Adulting Podcast uses the same kit. `Podcast.tsx` (About, Resources), `PodcastBand.tsx` (homepage "Beyond the work"), and the `/podcast` page use the `.pod` helpers (`.pod-display`, `.pod-serif`, `.pod-button`, `.pod-progress`, `.pod-sticker`), which now simply alias the main tokens. Spotify's colors appear only inside its player. No listener numbers until real ones are supplied. Cover art and the full media kit live in the portfolio repo under `brand/young-and-adulting/`.

### Navigation & Sticky CTA
- **Header:** JeselCura wordmark on Cloud White; Inter nav links (Services, Operations Audit, Case Studies, Resources, About, Podcast; the logo is the way home); coral "Book a call". A soft shadow arrives once the page scrolls.
- **Current page:** links carry a 3px coral, mango, seafoam underline (in that order) that draws in from the left on hover and stays drawn on the current page. Services counts as current on every service page.
- **Services mega-menu:** the four core services with teal line icons and a one-line description (`navBlurb` in `services.ts`), the remaining services as text links, and a Deep Sea "Not sure where to start?" panel that points at the Operations Audit. Items stagger in when it opens; Escape and clicking away close it.
- **Mobile:** the hamburger folds into an X and opens a full-height sheet with large Bricolage links (current page in coral), a two-by-two grid of core services, and Book a call with the email address at the bottom. Navigating closes it.
- A persistent bottom "Book a call" bar on mobile keeps the primary action a thumb away.

## 6. Motion

Motion is part of the voice, but it is spent in a few places rather than sprinkled everywhere. All of it lives in `app/globals.css` under "Motion system".

- **One signature entrance (hero).** Headline and copy rise out of a soft blur in a staggered sequence (ease-out-expo, ~760ms), the portrait wipes up inside its frame, the serif-italic accent word settles in, and the ring accent draws itself arc by arc in coral -> mango -> seafoam order. Delays are set per element with an inline `--d` (ms).
- **Scroll-linked, not scroll-triggered.** Card grids (`.stagger`) rise in as a list, timeline rows (`.rule-draw`) draw their hairline left to right, and the closing-band ring (`.ring-on-view`) draws as it scrolls in. These run on CSS scroll timelines inside `@supports (animation-timeline: view())`; elsewhere they are static. Section headings do not animate.
- **Feedback.** Linked cards lift 4px with a coral-tinted border (`.lift`, hover-capable devices only), link arrows nudge forward (`.arrow-link`), buttons press to 0.97, and menus and FAQ answers fade in on open (`.pop-in`, via `@starting-style`).
- **Long-form pages** (case studies, blog posts) show a 3px reading-progress line across the top that fills coral, mango, seafoam.

- **Icons** come from the in-repo line set (`src/lib/icons.ts`, `<Icon />`): 24px grid, 1.75 stroke, round caps. They sit inline beside titles or labels in Seafoam Deep (Mango on Deep Sea), never as tiles above every heading, and redraw their strokes when their card is hovered.
- **Praise ribbon.** Under the testimonials, a slow (70s) seamless loop of short client quotes and endorsements, edge-masked, paused on hover, and a static wrapped list under reduced motion.

### Named Rules
**The Visible-by-Default Rule.** Every keyframe animates *from* a hidden state *to* the element's resting style. With motion off (reduced motion, no scroll-timeline support, headless renderers) content is simply there; nothing waits on JavaScript to appear.

**The Reduced-Motion Rule.** `prefers-reduced-motion: reduce` switches every entrance and scroll-linked animation off outright and removes the hover lift.

## 7. Do's and Don'ts

### Do:
- **Do** ground the page in Moon Pearl with Deep Sea anchor bands (hero panel, "How it works", footer, CTA).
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

**The logo is the original JeselCura Signal Ring mark and is kept as-is through the Moonlit Tide rebrand.** The JC monogram sits inside the open Signal Ring (coral -> gold -> teal arcs, one ~60deg opening), beside the "Jesel**Cura**" wordmark. Its colors are part of the mark and are not re-tinted to the Moonlit Tide palette.

All logo SVGs carry outlined paths, not `<text>`, so they render identically everywhere.

| File | Use |
| --- | --- |
| `public/brand/jeselcura-wordmark-plum-no-tagline.svg` | Header (light ground) |
| `public/brand/jeselcura-wordmark-cloud-no-tagline.svg` | Footer and share image (Deep Sea ground) |
| `public/brand/jeselcura-wordmark-plum.svg` / `-cloud.svg` | Horizontal lockup with the role line |
| `public/brand/jeselcura-icon-mark.svg` / `-cloud.svg`, `jeselcura-icon-plum.svg` / `-cloud.svg` | Monogram and square app-icon lockups |
| `public/favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, `android-chrome-*.png` | Browser and platform icons (original mark) |
| `public/assets/og-image.png` | Share card: Moonlit Tide layout with the original wordmark |

Reference logo files through `brand` in `src/content/site.ts`; reach for `SignalRing` (`src/components/SignalRing.tsx`) for the decorative ring accent.
