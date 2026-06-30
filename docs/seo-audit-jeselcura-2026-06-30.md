# SEO Audit for https://www.jeselcura.me

**Audit date:** 2026-06-30  
**Scope:** Technical SEO, metadata, sitemap, robots.txt, canonical URLs, structured data, Core Web Vitals, image optimization, internal links, indexability, Search Console readiness, AI search / GEO readiness, and prioritized implementation fixes.

> **Environment limitation:** The Codex SEO skill suite was not installed in this runtime because the previous GitHub installation attempt was blocked by the environment proxy. Live shell checks against `https://www.jeselcura.me` were also blocked with `CONNECT tunnel failed, response 403`, so this audit is based on local repository inspection, local build output, and attempted live checks where possible.

## Executive Summary

The site already has a strong SEO foundation:

- Core public pages exist for high-intent service queries such as fractional customer success consulting, Shopify/ecommerce operations support, operations audits, support operations, SOP consulting, customer onboarding, and retention consulting.
- The app has a centralized SEO helper that sets title, description, robots, canonical URL, Open Graph, and Twitter metadata per route.
- `robots.txt` allows crawling and points to the XML sitemap.
- The static sitemap includes the homepage, services, about, FAQ, contact, case studies, operations audit, and three priority service landing pages.
- The site has structured data for `Person`, `ProfessionalService`, `WebSite`, `Service`, `FAQPage`, `CollectionPage`, and `ContactPage`.
- AI-search / GEO readiness is above average because `llms.txt` exists and describes the brand, services, and priority URLs.

The main risks are:

1. **Sitemap incompleteness:** several routable SEO pages and blog/case-study URLs are missing from `public/sitemap.xml`. The prerender script also only includes a subset of sitemap paths despite prerendering more SEO pages.
2. **Potential metadata mismatch:** `index.html` hardcodes homepage metadata using “Fractional Customer Success Manager,” while prerendered and React metadata use somewhat different title variants.
3. **Bundle performance risk:** production build reports a large JavaScript bundle, which can affect Core Web Vitals, especially mobile INP and LCP.
4. **Image optimization risk:** some large local portrait assets are imported into the production bundle, and several `ImageWithFallback` images do not explicitly pass width, height, loading, or decoding props at usage sites.
5. **Structured-data cleanup opportunity:** a `breadcrumbSchema` constant exists but is not emitted in the current `JsonLd` component return logic.

## 1. Technical SEO

### What looks good

- The project uses a Vite production build followed by a custom SEO prerender step. The `build` script runs `vite build && node scripts/prerender-seo.mjs`.
- The prerender script writes clean HTML outputs for SEO pages and clean URL `.html` fallbacks.
- The app uses React Router with clean, descriptive URL paths.
- A custom `404.html` exists and is marked `noindex`, which is good for preventing soft-404 indexation.

### Issues and risks

#### High: live production verification was blocked

Shell-based live checks against the domain failed because the environment proxy blocks HTTPS tunneling. The following should still be verified outside this environment:

- `200` status for canonical pages.
- `301` / `308` behavior from `http://`, apex domain, trailing-slash variants, and legacy paths.
- Compression headers.
- Cache-control headers.
- Security headers.
- Deployed `robots.txt` and `sitemap.xml`.

#### Medium: SPA metadata depends on prerender correctness

The React app updates metadata client-side. The custom prerender script mitigates this by generating static HTML pages, but sitemap and prerender path lists must remain synchronized.

## 2. Metadata Audit

### Homepage metadata

The homepage has good core metadata in `index.html`:

- Title: `Fractional Customer Success Manager for SaaS & Shopify | Jesel Cura`
- Description: strong, keyword-targeted, and conversion-oriented.
- Robots and Googlebot directives are present.
- Canonical points to `https://www.jeselcura.me/`.

### Route-level metadata

The centralized metadata object covers the homepage, about, services, experience, case studies, FAQ, blog, and contact pages.

### Issues and risks

#### Medium: inconsistent title positioning

There are homepage title variants across static HTML, React SEO data, and prerender output. This is not catastrophic, but for consistent SERP testing and brand positioning, Codex should standardize the canonical homepage title across:

- `index.html`
- `src/app/data/site.ts`
- `scripts/prerender-seo.mjs`

#### Low: `meta keywords` is obsolete

The homepage still includes a `keywords` meta tag. Search engines generally ignore it. It is not harmful, but it is not needed.

## 3. Sitemap Audit

### Current status

`public/sitemap.xml` exists and includes the highest-priority URLs:

- `/`
- `/services`
- `/about`
- `/faq`
- `/contact`
- `/case-studies`
- `/operations-audit`
- `/fractional-customer-success-consultant`
- `/customer-success-operations-consultant`
- `/shopify-ecommerce-operations-support`

### Major gap

The router and prerender script support more SEO URLs than the sitemap exposes. Examples of routable URLs that should be evaluated for sitemap inclusion:

- `/experience`
- `/blog`
- `/customer-onboarding-consultant`
- `/customer-onboarding-workflow-cleanup`
- `/support-operations-consultant`
- `/support-sops-crm-workflow-improvements`
- `/sop-consultant`
- `/customer-retention-consultant`
- `/shopify-operations-support`
- `/blog/improve-saas-customer-onboarding`
- `/blog/shopify-customer-support-workflow-checklist`
- `/case-studies/saas-onboarding-workflow-case-study`
- `/case-studies/shopify-support-operations-case-study`

### Recommended fix

Update `sitemapPaths` in `scripts/prerender-seo.mjs` and `public/sitemap.xml` so every canonical, indexable route is included. Ideally, keep sitemap generation under one source of truth.

## 4. robots.txt Audit

### Current status

`robots.txt` is simple and valid:

```txt
User-agent: *
Allow: /

Sitemap: https://www.jeselcura.me/sitemap.xml
```

This allows all crawlers and declares the sitemap.

### Recommendation

Keep it. Optionally add references for AI crawlers only if the brand has a deliberate AI-crawler policy. Since the site is pursuing AI/GEO visibility, the current permissive setup is appropriate.

## 5. Canonical URL Audit

### Current status

The SEO helper normalizes relative paths, strips trailing slashes except for `/`, and constructs canonicals using `https://www.jeselcura.me`. The static homepage canonical is also present in `index.html`.

### Risk

Aliases such as `/services` and `/expertise`, plus `/case-studies/:slug` and `/work/:slug`, can create duplicate content if both aliases are indexable.

### Recommended fixes

1. Add redirects from `/expertise` to `/services`.
2. Add redirects from `/work/:slug` to `/case-studies/:slug`.
3. If redirects are not possible in the app, ensure alias routes use canonical URLs pointing to the preferred route and consider `noindex` on aliases.

## 6. Structured Data Audit

### What looks good

The site has broad structured-data coverage:

- `Person` schema for Jesel Cura.
- `ProfessionalService` schema with services, `knowsAbout`, and offer catalog.
- `WebSite` schema.
- `Service` schemas.
- `FAQPage` schema.
- Dedicated service schemas for fractional CS, customer success operations, Shopify ecommerce operations, and operations audit.
- `CollectionPage` schema for case studies.
- `ContactPage` schema.

### Issues and opportunities

#### Medium: breadcrumb schema is defined but unused

`breadcrumbSchema` is declared but not returned by the `JsonLd` component for any variant. Codex should either emit breadcrumb schema where relevant or remove the unused constant.

#### Medium: static and React JSON-LD can duplicate schema

The static `index.html` includes JSON-LD, and the React homepage also emits structured data. Duplication is usually not fatal if entities are consistent, but it can create noisy validation results. Prefer one canonical structured-data source per rendered page.

## 7. Core Web Vitals / Performance Audit

### Build results

`pnpm build` completed successfully during the audit, but Vite reported a large JavaScript chunk and a bundle-size warning.

### Likely Core Web Vitals risks

#### LCP

Potential LCP risks:

- Large JavaScript bundle can delay hydration and interaction.
- Hero/logo assets are preloaded, which helps brand rendering.
- Large portrait assets can add image-transfer and decode cost.

#### INP

Potential INP risks:

- The dependency set is large for a marketing site.
- Route-level lazy loading and code splitting would likely reduce initial JS cost.

#### CLS

Positive signals:

- Many direct `<img>` tags include explicit width and height.

Potential CLS risks:

- `ImageWithFallback` usage on page content often lacks explicit `width`, `height`, `loading`, and `decoding` props at the usage site.

### Recommended fixes

1. Add route-level lazy loading for major pages.
2. Review dependencies and tree-shake unused UI components.
3. Convert local JPEG portraits to modern formats such as WebP/AVIF.
4. Add explicit `width`, `height`, `loading`, `decoding`, and preferably `fetchpriority` where appropriate.
5. Set the likely LCP image to `fetchpriority="high"` if it is not already preloaded.

## 8. Image Optimization

### What looks good

- Many images have descriptive `alt` text.
- Header and footer logos include `alt`, dimensions, and async/lazy decoding settings.

### Issues and risks

#### High: OG image asset mismatch

`public/assets/og-image.jpg` appears to contain SVG markup despite the `.jpg` extension. The site references that URL as the default OG image, which can break or degrade social previews because platforms expect a real JPEG at a `.jpg` URL.

**Fix:** generate an actual `1200x630` JPEG or PNG at `public/assets/og-image.jpg`, or change all metadata references to a valid supported image type. For maximum compatibility, use a real JPEG/PNG.

#### Medium: no responsive image pipeline

The app imports and displays images directly. `ImageWithFallback` does not create `srcset`, responsive sizes, WebP/AVIF variants, or intrinsic dimensions by default.

**Fix:** add a small image component or build-time image optimization strategy.

## 9. Internal Linking

### What looks good

The site has a strong internal-link architecture:

- Main navigation links to Home, Services, Case Studies, About Jesel, Resources, and Contact.
- Service pages include contextual links to `/services`, `/operations-audit`, `/case-studies`, `/faq`, and `/contact`.
- The services page links to case studies, operations audit, fractional CS, CS operations, Shopify ecommerce operations support, FAQ, and contact.

### Opportunities

1. Add breadcrumbs visually and as structured data.
2. Add related resources from blog posts to matching service pages.
3. Add contextual links from case studies to service landing pages.
4. Add footer links to all high-intent landing pages, not just core pages.

## 10. Indexability

### Positive signals

- Default robots directive is `index, follow`.
- Homepage has robots and Googlebot meta tags.
- `robots.txt` allows crawling.
- Prerendering creates static HTML pages, reducing SPA crawl risk.

### Indexability risks

1. Missing sitemap entries may slow discovery.
2. Alias routes may create duplicate URLs.
3. Live production status codes and canonical behavior could not be verified due environment network blocking.
4. The `/inbox` route should probably be `noindex` unless it is intended as public content.

## 11. Search Console Readiness

### Ready

- Sitemap exists.
- Robots allows crawlers.
- Canonical metadata exists.
- Structured data exists.
- Google Analytics tag is installed.

### Still needed / recommended

1. Add Google Search Console verification meta tag or DNS verification.
2. Submit `https://www.jeselcura.me/sitemap.xml`.
3. Inspect these URLs manually in Google Search Console:
   - `/`
   - `/services`
   - `/fractional-customer-success-consultant`
   - `/customer-success-operations-consultant`
   - `/shopify-ecommerce-operations-support`
   - `/operations-audit`
   - `/blog/improve-saas-customer-onboarding`
   - `/case-studies/saas-onboarding-workflow-case-study`
4. Monitor:
   - Crawled - currently not indexed
   - Duplicate without user-selected canonical
   - Discovered - currently not indexed
   - Soft 404
   - Page with redirect
5. Connect Google Search Console to GA4 if not already connected.

## 12. AI Search / GEO Readiness

### Strong signals

The site already has an `llms.txt` file, which is a major GEO/AI-discovery asset. It clearly states:

- Who Jesel Cura is.
- Who the site is intended for.
- Main services.
- Key URLs.
- Contact page.

The schema also reinforces expertise areas through `knowsAbout`, including SaaS operations, Shopify operations, ecommerce operations, customer success operations, SOP development, onboarding cleanup, CRM workflow improvement, support operations, and retention operations.

### GEO improvements

1. Remove the duplicate Shopify URL in `llms.txt`.
2. Add short answer blocks to service pages:
   - “What is a fractional customer success consultant?”
   - “What does customer success operations consulting include?”
   - “When should a Shopify team hire operations support?”
3. Add author/entity consistency:
   - sameAs LinkedIn
   - profile photo
   - contact page
   - service areas
   - entity ID via `@id`
4. Add `AboutPage` structured data for `/about`.
5. Add `Article` structured data for blog posts.
6. Add `CaseStudy`-like schema using `Article`, `CreativeWork`, or `Report` for case-study pages.

## Prioritized Fixes for Codex Implementation

### P0 — Highest impact / lowest risk

#### 1. Expand sitemap coverage

Update `scripts/prerender-seo.mjs` so `sitemapPaths` includes every canonical indexable route, including blog and case-study pages.

Recommended URLs to add:

- `/experience`
- `/blog`
- `/customer-onboarding-consultant`
- `/customer-onboarding-workflow-cleanup`
- `/support-operations-consultant`
- `/support-sops-crm-workflow-improvements`
- `/sop-consultant`
- `/customer-retention-consultant`
- `/shopify-operations-support`
- `/blog/improve-saas-customer-onboarding`
- `/blog/shopify-customer-support-workflow-checklist`
- `/case-studies/saas-onboarding-workflow-case-study`
- `/case-studies/shopify-support-operations-case-study`

#### 2. Fix OG image asset mismatch

Replace `public/assets/og-image.jpg` with a real JPEG/PNG or update all references to a valid image type.

#### 3. Standardize homepage title and description

Choose one homepage title and use it consistently in:

- `index.html`
- `src/app/data/site.ts`
- `scripts/prerender-seo.mjs`

### P1 — Strong SEO / crawl-quality improvements

#### 4. Add canonical redirects for duplicate route aliases

Redirect:

- `/expertise` to `/services`
- `/work/:slug` to `/case-studies/:slug`

#### 5. Emit breadcrumb structured data

Either emit `breadcrumbSchema` or remove it. It is currently defined but unused.

#### 6. Add Article schema for blog posts

Blog routes exist, but the current structured-data component does not expose a blog/article variant.

#### 7. Add AboutPage schema

The about page has important entity-building content, but the structured-data variants do not include an `AboutPage` type.

### P2 — Performance / Core Web Vitals

#### 8. Code split routes

Use `React.lazy` and route-level dynamic imports for pages in `src/app/routes.tsx`.

#### 9. Optimize portrait images

Convert large local JPEGs to WebP/AVIF and provide responsive sizes.

#### 10. Add dimensions and loading hints to `ImageWithFallback` usage

Add `width`, `height`, `loading`, and `decoding` where missing, especially on content images.

### P3 — GEO / AI search enhancements

#### 11. Clean up `llms.txt`

Remove the duplicate Shopify ecommerce operations URL and add one-sentence summaries under key URLs.

#### 12. Add AI-answer sections to service pages

Add concise answer-first sections to priority landing pages for:

- fractional CS consulting
- customer success operations consulting
- Shopify ecommerce operations support
- operations audit

## Checks Run During Audit

- `curl -sSL -D /tmp/seo-audit/headers.txt -A 'Mozilla/5.0 SEO audit bot' https://www.jeselcura.me -o /tmp/seo-audit/index.html --max-time 30` — blocked by environment proxy with `CONNECT tunnel failed, response 403`.
- `curl -sSIL https://www.jeselcura.me/robots.txt --max-time 20` — blocked by environment proxy with `CONNECT tunnel failed, response 403`.
- `curl -sSIL https://www.jeselcura.me/sitemap.xml --max-time 20` — blocked by environment proxy with `CONNECT tunnel failed, response 403`.
- `rg -n "JsonLd|json|schema|structured|Breadcrumb|FAQ|Organization|LocalBusiness|Person|canonical|sitemap|robots|useSeo|img|<img|ImageWithFallback" src public scripts index.html package.json vite.config.ts` — used to identify SEO metadata, structured data, robots/sitemap, image usage, and canonical implementation.
- `pnpm build` — production build completed successfully and prerendered SEO pages, but produced a Vite bundle-size warning.
- `nl -ba public/robots.txt public/sitemap.xml public/llms.txt src/app/lib/seo.ts src/app/data/site.ts scripts/prerender-seo.mjs src/app/components/common/json-ld.tsx src/app/routes.tsx index.html` — used to collect line-cited evidence for this audit.
