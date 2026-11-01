# Site Audit + Revaya-Inspired Roadmap

Date: 2026-07-13
Reference for inspiration (structure/trust patterns only, not content): revaya.com
Scope: jeselcura.me (Next.js App Router site, post brand-kit rebrand)

## Current status (2026-11-01)

This July audit is retained as a historical assessment, not the current backlog.
The latest homepage renders the trust strip and supplied Upwork testimonials,
uses a consolidated benefits section, and includes a personal introduction.
The footer links Experience and FAQ. Kuha's case study includes real screenshots,
results, and customer quotes. The podcast page and homepage band are also live.
The claims below that testimonials are absent, TrustStrip is unused, or
Experience is orphaned describe the July snapshot and are superseded.

Current verification and outstanding external checks are tracked in
[SEO strategy](seo-strategy-2026.md#remaining-verification).

## Method

Compared the current site's page structure, conversion flow, and trust signals
against revaya.com. Revaya is a strong reference for a **clarity- and
trust-first** service site: eyebrow + bold section headline + one supporting
line, a "trusted by" strip, a heavy testimonials wall (named quotes with role,
company, date), benefit cards, a numbered "How it works", customer-story cards,
and a detailed FAQ — with one repeated CTA everywhere ("Get Started").

## Headline finding

**The site is already ~80% aligned to Revaya's structure.** The homepage flow
(Hero → Why → Services → Proof → How it works → Stories → Resources → FAQ → CTA),
the 4-step engagement process, the FAQ accordion, anonymized case studies, and a
single consistent CTA ("Book a call") already mirror Revaya's narrative.

The real gap is the **trust/social-proof layer**, which Revaya leans on heavily
and this site currently lacks. Closing that — honestly — is the highest-leverage
work.

## What already works (keep)

- Clear narrative flow and section rhythm (eyebrow + section title + supporting line).
- One dominant, consistent CTA ("Book a call") in header, hero, and every CTA band.
- Four service pages with Who / What / Outcomes / 4-step "How engagements work".
- Anonymized, privacy-safe case studies with a "Results Snapshot" box.
- Resource clusters (Fractional CS, Shopify ops, SOP, Onboarding) with cross-links.
- Complete JSON-LD (Person, ProfessionalService, Service, FAQ, breadcrumbs).
- Clean type system (Sora/Inter) and the new brand-kit palette.

## Gaps vs Revaya — prioritized roadmap

### P0 — Social proof / testimonials (highest impact; needs your content)
Revaya's single biggest asset is a wall of **named client quotes** (role,
company, date) plus three customer-story cards. This site has **no testimonials
anywhere**. This is the #1 conversion lever.

- Action: collect **3–6 real client quotes**. They can be lightly anonymized if a
  client prefers (e.g., "Founder, seed-stage SaaS" / "Ops lead, Shopify brand") —
  that is still credible and honest.
- Then: build a testimonials section on the homepage (and a quote per service
  page). **I will not fabricate quotes, names, logos, or metrics** — this section
  is ready to build the moment you provide real ones.

### P1 — Trust + outcomes layer (I can implement now)
1. **Credibility strip below the hero.** A `TrustStrip` component already exists
   but is unused. Populate it honestly from your real background: industries you
   operate across (SaaS · Ecommerce & Shopify · Real estate · Service teams) and
   the tools you work inside (CRM · Helpdesk · Shopify · PMS), plus
   "Remote across global time zones." No invented client counts.
2. **"Why work with me" benefit grid.** Tighten `proofPoints` (3) + `whyItWorks`
   (6) into one clean 6-card grid modeled on Revaya's "Why Revaya" (icon + short
   title + one line). Reduces repetition, sharpens scanning.
3. **"What changes in 90 days" outcomes band.** Revaya leads with concrete
   outcomes. Yours stay qualitative (appropriate — no fake numbers), but a
   dedicated outcomes band ("Cleaner handoffs", "Calmer support queue", "SOPs the
   team actually uses") sharpens the value promise.

### P2 — Polish (I can implement now)
4. **De-orphan pages + internal linking.** `/experience` is in the sitemap but
   linked from no nav/footer/body — an orphan. Add Experience (and FAQ) to the
   footer. (Implemented in this branch.)
5. **Personal "Meet Jesel" band on the homepage** (Revaya's "Meet our talent"),
   linking to About — adds a human, founder-led trust cue.
6. **Sticky mobile "Book a call" bar** so the CTA is always reachable on phones.
7. **Hero refinements**: optional small trust label above the H1; a subtle
   background texture; slightly more section whitespace for Revaya's airy feel.
8. **Surface 3 customer-story cards on the homepage** with outcome snapshots
   (partially present via the Stories section — make outcomes more prominent).

## Page-by-page notes

- **Home** — strongest page; add trust strip (P1-1), testimonials (P0), tighten
  why-grid (P1-2), outcomes band (P1-3), optional Meet-Jesel band (P2-5).
- **Services `/services` + `/[slug]`** — solid structure; add one real
  testimonial per service (P0) and a visible outcome line; ensure each links to a
  related resource article.
- **Case studies** — good; where a client permits, add a pull-quote; keep
  anonymization otherwise. Results Snapshot already present.
- **Resources `/blog`** — clusters good; ensure every post links to (a) its
  service page and (b) one sibling article for cluster depth.
- **About** — good; add a "Meet Jesel → book a call" cue and the credibility
  chips; framework section now correct (4 stages).
- **Contact** — strong (central CTA, reassurance, response time, privacy). Keep.
- **FAQ** — good; add to footer nav.
- **`/experience`, `/operations-audit`** — ensure both are linked from footer;
  `/experience` is currently orphaned in the UI.

## Honesty guardrails

No fabricated testimonials, client names, company logos, review counts, or
performance metrics. Every trust element added is drawn from verifiable
background (industries, roles, tools, working style) or is left ready for you to
populate with real client-supplied content.

## Suggested implementation order

1. P2-4 de-orphan/internal-linking (done here — safe, also an SEO win).
2. P1-1 credibility strip + P1-2 why-grid + P1-3 outcomes band (I can build on approval).
3. P0 testimonials (once you provide 3–6 real quotes).
4. P2 polish (Meet band, sticky mobile CTA, hero refinements).
