---
name: Jesel Cura
description: Warm editorial identity for a fractional Customer Success & Operations consultant — calm, expert, trustworthy.
colors:
  ivory-ground: "#f6f2ea"
  card-cream: "#fbf8f2"
  input-cream: "#f2eee6"
  charcoal-ink: "#2d2d2d"
  sage: "#8e987b"
  sage-mist: "#dde2d6"
  olive-muted: "#6b6f62"
  warm-gold: "#b08d57"
  stone: "#cfc5b8"
  oat-muted: "#e7e1d7"
  destructive: "#b3261e"
typography:
  hero:
    fontFamily: "Fraunces, ui-serif, Georgia, serif"
    fontSize: "clamp(2.5rem, calc(1.75rem + 3.2vw), 4.25rem)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.045em"
  section-title:
    fontFamily: "Fraunces, ui-serif, Georgia, serif"
    fontSize: "clamp(2.15rem, calc(1.45rem + 2.1vw), 3rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  card-title:
    fontFamily: "Fraunces, ui-serif, Georgia, serif"
    fontSize: "clamp(1.125rem, calc(1rem + 0.35vw), 1.375rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0"
  label:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.08em"
rounded:
  sm: "0.5rem"
  md: "0.625rem"
  lg: "0.75rem"
  xl: "1rem"
spacing:
  section: "clamp(4.5rem, 7vw, 6.5rem)"
  card: "1.75rem"
components:
  button-primary:
    backgroundColor: "{colors.charcoal-ink}"
    textColor: "{colors.ivory-ground}"
    rounded: "{rounded.md}"
    padding: "0.5rem 1.5rem"
  button-primary-hover:
    backgroundColor: "{colors.charcoal-ink}"
    textColor: "{colors.ivory-ground}"
  button-secondary:
    backgroundColor: "{colors.sage-mist}"
    textColor: "{colors.charcoal-ink}"
    rounded: "{rounded.md}"
  button-outline:
    backgroundColor: "{colors.ivory-ground}"
    textColor: "{colors.charcoal-ink}"
    rounded: "{rounded.md}"
  card:
    backgroundColor: "{colors.card-cream}"
    textColor: "{colors.charcoal-ink}"
    rounded: "{rounded.lg}"
    padding: "1.75rem"
  input:
    backgroundColor: "{colors.input-cream}"
    textColor: "{colors.charcoal-ink}"
    rounded: "{rounded.md}"
---

# Design System: Jesel Cura

## 1. Overview

**Creative North Star: "The Editorial Operator"**

This is the visual identity of a fractional Customer Success & Operations consultant, and it works the way she does: with quiet precision. Magazine-grade serif typography sits on a warm ivory ground, structured and literate, never loud. The system reads like a well-edited page — considered whitespace, a confident type hierarchy, warmth carried by material rather than decoration. Its authority is understated: it signals seniority through composure, not volume.

The palette is warm ivory and cream layered with sage, olive, charcoal, and a single warm-gold flourish. Nothing here is cold, and nothing is aggressive. Depth comes from soft, diffuse ambient shadows and tonal layering of near-neutrals, never from hard edges or heavy chrome. The register is calm by design: this is the first proof of the operational rigor the consultancy sells — if the site itself feels well-run and orderly, the pitch is already half made.

This system explicitly rejects four things, carried straight from the brand's anti-references: the blue-gradient, stock-photo, buzzword **generic-SaaS/corporate** template; the thrown-together **cheap-freelancer/gig** look; the neon, hard-sell **loud-agency** aesthetic; and the sterile, dense **cold/clinical-enterprise** dashboard. Warmth, restraint, and editorial confidence are the guardrails against all four.

**Key Characteristics:**
- Warm ivory ground with a sage / olive / charcoal editorial palette
- Fraunces serif for display, Manrope sans for body — a true contrast pairing
- Tight, negative letter-spacing on large serif headings for an editorial feel
- Soft, diffuse ambient shadows; no hard elevation
- One warm-gold accent, used as rare flourish (echoing the JC monogram)
- Calm, low-stimulation motion and generous rhythm

## 2. Colors

A warm-neutral editorial palette: ivory and cream grounds, sage and olive as the living accents, charcoal for authority, and a single warm gold as flourish.

### Primary
- **Sage** (#8e987b): The living accent and brand signal — used on the focus ring, active states, quiet emphasis, and chart-1. The color that most says "this brand" without raising its voice.
- **Charcoal Ink** (#2d2d2d): The primary text color and the fill of primary buttons. Carries authority; stands in for black without the coldness of true black.

### Secondary
- **Warm Gold** (#b08d57): The single flourish, echoing the JC monogram. Reserved for the rarest emphasis — a rule, a mark, a moment. Never a body or surface color.
- **Sage Mist** (#dde2d6): The soft secondary surface and secondary-button fill — a pale sage tint for gentle grouping.

### Neutral
- **Ivory Ground** (#f6f2ea): The page background. Warm, calm, editorial — the paper this system is printed on.
- **Card Cream** (#fbf8f2): The raised surface for cards and popovers — a half-step lighter than the ground.
- **Input Cream** (#f2eee6): The recessed field background, a half-step darker than the ground.
- **Olive Muted** (#6b6f62): Muted text — captions, meta, secondary labels. Warm-gray, tuned to the palette rather than a neutral gray.
- **Stone** (#cfc5b8) / **Oat Muted** (#e7e1d7): Dividers, muted surfaces, and switch backgrounds. The quiet connective tissue.
- **Border** (rgba(45,45,45,0.12)): A charcoal-tinted hairline, never a hard line.

### Named Rules
**The One Flourish Rule.** Warm gold (#b08d57) appears at most once or twice per screen, as a mark or accent — never as a surface, never as body text. Its rarity is the entire point; the moment it repeats, it stops reading as gold and starts reading as decoration.

**The Warm-Gray Rule.** Muted text is olive (#6b6f62), not a neutral gray. Grays that aren't tuned to the palette read as washed-out and off-brand on the ivory ground.

## 3. Typography

**Display Font:** Fraunces (with ui-serif, Georgia fallback)
**Body Font:** Manrope (with ui-sans-serif, system-ui fallback)

**Character:** A true contrast pairing — a warm, optical serif with real personality against a clean, humanist geometric sans. Fraunces carries the editorial voice and the emotion; Manrope keeps the reading calm, even, and modern. The two never compete because they live on opposite axes.

### Hierarchy
- **Hero** (Fraunces, 700, clamp 2.5–4.25rem, line-height 0.98, tracking -0.045em): The single page-defining headline. Tight tracking and near-1 leading give it editorial density.
- **Section Title** (Fraunces, 700, clamp 2.15–3rem, line-height 1.02, tracking -0.04em): Section headers across the site.
- **Card / Case / Blog Title** (Fraunces, 600, clamp ~1.1–1.5rem, tracking -0.025em): Titles inside cards and list items.
- **Body** (Manrope, 400, 16px, line-height 1.65, tracking 0): Reading text. Generous leading for calm, comfortable reading; cap measure at 65–75ch.
- **Label / Eyebrow** (Manrope, 600, ~0.8rem, line-height 1.2, tracking 0.08em): Small uppercase labels via the `.eyebrow` utility. Structural, used sparingly.

### Named Rules
**The Tight-Serif Rule.** Large Fraunces headings always carry negative tracking (-0.04em to -0.045em) and near-1 leading. This density is what makes them read as editorial rather than generic. Never let a display heading sit at default tracking.

**The Contrast-Axis Rule.** Serif for display, sans for body — always. Never pair two sans or two serifs; the whole hierarchy depends on the Fraunces/Manrope contrast.

## 4. Elevation

This system is soft, not flat and not lifted. Depth is conveyed almost entirely through **diffuse ambient shadows** and tonal layering of near-neutral creams — the ground, the card cream a half-step lighter, the input cream a half-step darker. There is no hard chrome, no crisp drop-shadow, no heavy border. Surfaces feel like layered warm paper.

### Shadow Vocabulary
- **Soft** (`box-shadow: 0 22px 65px rgba(46, 49, 51, 0.1)`): The default resting elevation for cards and raised surfaces — a wide, faint, warm-tinted ambient shadow.
- **Lift** (`box-shadow: 0 30px 90px rgba(46, 49, 51, 0.14)`): The elevated / emphasis state — larger and slightly deeper, still soft-edged.

### Named Rules
**The Diffuse-Only Rule.** Shadows are always wide-radius and low-opacity (blur ≥ 65px, alpha ≤ 0.14), tinted with the charcoal-warm rgba(46,49,51). A tight, dark drop-shadow instantly reads as a 2014 app and breaks the editorial calm.

## 5. Components

### Buttons
- **Shape:** Gently rounded (0.625rem, `--radius-md`).
- **Primary:** Charcoal ink fill (#2d2d2d) with ivory text (#f6f2ea). Confident but quiet — the calm authority of near-black on warm paper.
- **Hover / Focus:** Primary softens to ~90% opacity on hover (no lift, no color shift). Focus shows a 3px sage ring (#8e987b). State changes are minimal by design.
- **Secondary:** Sage-mist fill (#dde2d6) with charcoal text. **Outline:** ivory background with hairline border. **Ghost / Link:** sage-tinted hover, underline for links.

### Cards / Containers
- **Corner Style:** 0.75rem (`--radius-lg`).
- **Background:** Card cream (#fbf8f2), a half-step above the ivory ground.
- **Shadow Strategy:** Soft ambient (see Elevation) at rest; Lift only for genuine emphasis. Never a hard border in place of a shadow.
- **Border:** Charcoal-tinted hairline (rgba(45,45,45,0.12)) where a divide is needed, never as a colored accent stripe.
- **Internal Padding:** Generous (~1.75rem).

### Inputs / Fields
- **Style:** Recessed input cream (#f2eee6), no visible fill border by default, 0.625rem radius.
- **Focus:** Sage ring (#8e987b) — the same accent as buttons, keeping the interaction language consistent.
- **Error:** Destructive red (#b3261e) reserved strictly for genuine errors.

### Navigation
- **Style:** Horizontal wordmark logo + Manrope nav links (Home, Services, Case Studies, Resources, About). Quiet default state; sage-tinted hover; active state carries subtle emphasis, never a heavy pill.
- **Mobile:** Collapses to a menu, with a persistent sticky "Book a call" CTA bar (`MobileCTABar`) keeping the primary action always reachable.

### Signature: Sticky Mobile CTA Bar
A persistent bottom bar on mobile carrying the primary "Book a call" action. It embodies the One Clear Path principle — the primary conversion is never more than a thumb away, without ever nagging.

## 6. Do's and Don'ts

### Do:
- **Do** keep the ivory ground (#f6f2ea) as the calm editorial paper; layer depth with card cream (#fbf8f2) and input cream (#f2eee6), not with hard borders.
- **Do** pair Fraunces (serif display) with Manrope (sans body) on the contrast axis, and hold large headings to negative tracking (-0.04em to -0.045em).
- **Do** use sage (#8e987b) as the consistent interaction accent — focus rings, active states, quiet emphasis.
- **Do** keep warm gold (#b08d57) rare — one flourish per screen, echoing the monogram.
- **Do** use soft, wide, low-opacity ambient shadows for elevation, and always ship a `prefers-reduced-motion` alternative.
- **Do** let every page funnel calmly toward the primary "Book a call" CTA, with services as the fallback.

### Don't:
- **Don't** drift into the **generic-SaaS/corporate** look — no blue gradients, stock photography, or buzzword hero templates.
- **Don't** let it read **cheap-freelancer/gig** — no marketplace-template layouts or thrown-together spacing.
- **Don't** go **loud-agency/salesy** — no neon, no hard-sell urgency, no hype-heavy conversion-bro patterns.
- **Don't** turn **cold/clinical-enterprise** — no sterile grays, no dense dashboard chrome, no impersonal coldness.
- **Don't** use tight, dark drop-shadows or hard chrome; keep elevation diffuse and warm (blur ≥ 65px, alpha ≤ 0.14).
- **Don't** use neutral grays for muted text — use olive (#6b6f62), tuned to the palette.
- **Don't** use a colored `border-left`/`border-right` stripe as an accent on cards or callouts; use full hairlines, tints, or nothing.
- **Don't** stack a tiny uppercase tracked eyebrow above every section — the `.eyebrow` label is for deliberate, occasional use, not default scaffolding.
