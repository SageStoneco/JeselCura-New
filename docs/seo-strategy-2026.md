# SEO Strategy — jeselcura.me (2026)

Date: 2026-07-13
Business: Jesel Cura — fractional customer success & operations consultant
Audience: founder-led SaaS (early–mid ARR), Shopify/ecommerce operators;
secondary: service & real-estate operations teams.

> Note: the repo already contains detailed SEO working docs under `docs/`
> (content strategy, audit, indexing). This is the consolidated forward strategy
> and 90-day plan; it references those rather than duplicating them.

## 1. Positioning & keyword map

The site already maps keywords to pages well. Confirmed target → page mapping:

| Primary keyword | Page |
|---|---|
| fractional customer success consultant / manager | `/fractional-customer-success-manager` |
| customer success operations consultant | `/customer-success-operations-consultant` |
| Shopify operations support | `/shopify-operations-support` |
| customer onboarding workflows / cleanup | `/customer-onboarding-workflows` |
| SOP consulting for small teams | `/sop-consulting` |
| CRM workflow cleanup | `/crm-workflow-cleanup` |
| ecommerce operations consultant | `/ecommerce-operations-consultant` |
| operations audit (SaaS/ecommerce) | `/operations-audit` |
| homepage (brand + category) | `/` — "Fractional Customer Success Consultant for SaaS & Shopify" |

**Recommendation:** keep one primary keyword per page (already the case). Add a
secondary/long-tail per page in H2s and FAQ (e.g., "fractional CS for seed-stage
SaaS", "Gorgias support workflow cleanup", "Shopify returns SOP").

## 2. Site architecture & internal linking (hub-and-spoke)

- **Hubs:** Home, `/services`, `/blog` (resources), `/case-studies`.
- **Spokes:** 4 primary + 3 secondary service pages; blog posts; case studies.

Actions:
1. **Fix orphan page:** `/experience` is in the sitemap but linked from no
   nav/footer/body. Add it (and `/faq`) to the footer. (Done in the audit branch.)
2. **Bidirectional cluster links:** each resource article links to (a) its
   service page and (b) one sibling article; each service page links back to ≥1
   relevant article. Resource clusters already do most of this — close the gaps.
3. **Contextual body links** from home/service copy to case studies and the
   operations audit, using descriptive anchor text (not "click here").

## 3. On-page SEO (mostly in place)

- Unique `<title>` + meta description per page — ✅ present (`pageMetadata`).
- One H1 per page targeting the page's primary keyword — ✅.
- Descriptive, keyword-aware H2s — mostly ✅; tighten a few toward search language.
- Canonical URLs, robots index/follow — ✅ (`createMetadata`).
- Open Graph / Twitter cards — ✅; OG image is now a real raster PNG (was SVG,
  which several crawlers ignore).
- Structured data — ✅ Person, Organization, WebSite, ProfessionalService,
  Service, FAQPage, BreadcrumbList. Keep FAQ schema in sync with visible FAQs.

## 4. Content strategy (topic clusters)

Four clusters already exist. Target **a pillar page + 3–5 supporting articles each**:

- **Fractional CS/Ops** (pillar: `/fractional-customer-success-manager`):
  operating rhythms, customer ownership models, when to hire fractional vs
  full-time, retention routines for lean teams.
- **Shopify/ecommerce ops** (pillar: `/shopify-operations-support`): support
  queue cleanup, returns/RMA SOPs, post-purchase flows, peak-season readiness,
  Gorgias/Zendesk workflow templates.
- **SOPs for small teams** (pillar: `/sop-consulting`): SOP templates, "SOPs that
  don't rot", handoff checklists, documentation cadence.
- **Onboarding workflows** (pillar: `/customer-onboarding-workflows`): activation
  checklists, CRM onboarding stages, reducing time-to-first-value, kickoff
  templates.

Each article: 900–1,500 words, one primary long-tail, an FAQ block (feeds FAQ
schema + AI answers), and internal links per §2.

## 5. Technical SEO

- **Image weight (fix):** `public/images/jess-portrait.jpg` (~864KB) and
  `jess-casual.jpg` (~816KB) are heavy source files. `next/image` optimizes
  delivery, but compress the sources to ~150–250KB (or supply WebP) to cut LCP
  and build/optimizer cost. This is the clearest Core Web Vitals win.
- **CWV:** static Next export is fast; verify LCP on hero (portrait) after image
  compression; keep hero image `priority` (already set).
- Sitemap ✅ (24 routes), robots ✅, canonicals ✅. Keep sitemap generated from the
  route source so new pages are auto-included.
- Confirm all sitemap routes are internally linked (see §2 orphan fix).
- `public/llms.txt` present — good for AI crawler guidance; keep it current.

## 6. GEO / AI search (AI Overviews, ChatGPT, Perplexity)

- Keep concise, quotable Q&A blocks (FAQ + article FAQs) — these are what AI
  engines cite. Answer the question in the first sentence, then elaborate.
- Maintain `llms.txt`; ensure ProfessionalService + Person schema stay accurate
  (entity clarity helps AI attribution).
- Define the category plainly on-page ("A fractional customer success &
  operations consultant …") — already done on the homepage/FAQ.

## 7. Off-page / authority

- **Directories:** fractional-executive and CS/ops marketplaces, LinkedIn
  services, relevant Slack/community profiles.
- **LinkedIn:** repurpose each cluster article into a post; consistent cadence.
- **Guest content / podcasts** in SaaS-ops and Shopify-ops communities, linking
  to the matching service page.
- **Case-study permissions:** ask happy clients for a quote + (optional) a
  linkable logo — doubles as the P0 testimonials content.

## 8. Measurement

- Google Search Console + GA4. Track: impressions/clicks/position for the §1
  target keywords; "Book a call" conversions (contact form + calendar link).
- Monthly: top gaining/declining queries, orphan/again-orphaned pages, CWV field
  data, indexation coverage.

## 9. 90-day plan

**Month 1 — foundation & fixes**
- Compress portrait images; confirm CWV.
- De-orphan `/experience`, `/faq`; internal-linking pass across clusters.
- Add trust strip + collect 3–6 testimonials (P0/P1 from the audit roadmap).
- Publish 2 cluster articles (one Shopify-ops, one Fractional-CS).

**Month 2 — content & links**
- Publish 3–4 more articles (SOP + Onboarding clusters).
- Directory + LinkedIn distribution; request 2–3 client quotes/logos.
- Add one testimonial per service page.

**Month 3 — expand & compound**
- Double down on the best-performing cluster (2–3 more articles + refresh pillar).
- Consider a comparison/"alternatives to a full-time CS hire" page.
- Review GSC; refresh titles/descriptions on underperforming pages.

## Quick-win checklist (do first)

- [x] Compress `jess-portrait.jpg` / `jess-casual.jpg` — done (~880KB→133KB, ~834KB→183KB).
- [x] Add `/experience` + `/faq` to footer (de-orphan) — done.
- [x] Add credibility trust strip (honest industries/tools) — done.
- [ ] Collect + add 3–6 real testimonials (awaiting your quotes).
- [ ] Publish first 2 cluster articles.
