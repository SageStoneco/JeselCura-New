# Jesel Cura SEO QA Audit

Audit target: `https://www.jeselcura.me/`

Audit role: senior SEO QA review after metadata, sitemap, structured data, and homepage content updates.

## Overall status

**Status: Conditional pass.**

The site is close to launch-ready from an SEO foundations perspective: indexable routes exist, robots and sitemap files are present, canonical production domain handling is defined in code, homepage copy is aligned to the target positioning, and the implementation avoids fake reviews/ratings. The main launch risks are technical rather than positioning-related: deploy parity should be confirmed, prerendered HTML should include critical JSON-LD where possible, image payloads are still large, and the JavaScript bundle should be split for mobile performance.

## 1. Indexing readiness

| Check | Status | Notes | Files/components to review |
| --- | --- | --- | --- |
| `robots.txt` exists | Pass | The public robots file allows all crawlers and references the production sitemap. | `public/robots.txt` |
| `sitemap.xml` exists | Pass | Static sitemap includes homepage, core pages, service/landing pages, blog posts, and case-study URLs. | `public/sitemap.xml`, `app/sitemap.ts`, `scripts/prerender-seo.mjs` |
| Sitemap includes all indexable URLs | Conditional pass | The current sitemap covers important pages, but any future dedicated `/saas-operations-support` or `/crm-workflow-optimization` pages must be added when built. | `app/sitemap.ts`, `scripts/prerender-seo.mjs` |
| Canonical tags | Pass in implementation | Route-level SEO hook and prerender script use `https://www.jeselcura.me` as the canonical host. Confirm deployed HTML after release. | `src/app/lib/seo.ts`, `scripts/prerender-seo.mjs`, `index.html` |
| No accidental `noindex` | Pass in implementation | Default route SEO uses `index, follow` unless `noindex` is explicitly passed. Inbox and not-found routes should remain non-indexable if configured that way. | `src/app/lib/seo.ts`, `src/app/pages/inbox.tsx`, `src/app/pages/not-found.tsx` |
| Production domain consistency | Pass in implementation | Site constants and sitemap generation consistently use `https://www.jeselcura.me`. | `src/app/lib/seo.ts`, `app/sitemap.ts`, `scripts/prerender-seo.mjs` |

### Critical indexing issues

No critical indexing blockers were found in the repository implementation.

### Recommended indexing improvements

1. **Confirm deploy parity after release.** The live site should be checked after deployment to confirm it serves the latest long-form homepage title and updated sitemap.
2. **Avoid indexing duplicate route aliases unless canonicalized.** The app has both `/services` and `/expertise`, plus `/case-studies/:slug` and `/work/:slug`. If aliases are user-facing, canonicalize them to the preferred route or remove from navigation/sitemap.
3. **Add new sitemap entries only when pages exist.** Future `/saas-operations-support` and `/crm-workflow-optimization` pages should be added to `app/sitemap.ts`, `scripts/prerender-seo.mjs`, and `public/sitemap.xml` when implemented.

## 2. Metadata quality

| Check | Status | Notes | Files/components to review |
| --- | --- | --- | --- |
| Unique titles | Conditional pass | Core page titles are unique. Dynamic landing pages have unique metadata. Confirm all blog and case-study detail pages remain unique at render time. | `src/app/data/site.ts`, `src/app/pages/blog-post.tsx`, `src/app/pages/case-study.tsx`, `src/app/pages/landing-page.tsx` |
| Unique meta descriptions | Conditional pass | Core descriptions are unique and mostly click-oriented. Some landing descriptions could be more benefit-led and less list-like. | `src/app/data/site.ts`, `src/app/pages/landing-page.tsx`, `scripts/prerender-seo.mjs` |
| Titles are compelling and keyword-relevant | Pass | Homepage, services, case studies, and targeted landing pages include relevant service/category keywords. | `src/app/data/site.ts`, `scripts/prerender-seo.mjs` |
| Descriptions avoid keyword stuffing | Pass | Descriptions use natural phrasing, though a few are dense because they cover several service areas. | `src/app/data/site.ts`, `index.html` |
| Open Graph metadata | Pass in implementation | OG title, description, URL, image, type, and site name are set by the SEO hook and baseline HTML. | `src/app/lib/seo.ts`, `index.html` |
| Twitter metadata | Pass in implementation | Twitter card, title, description, and image are set. | `src/app/lib/seo.ts`, `index.html` |

### Metadata improvements to make

1. **Use the same homepage description everywhere.** Keep `index.html`, `src/app/data/site.ts`, and `scripts/prerender-seo.mjs` synchronized so crawlers and social scrapers see the same message.
2. **Consider shorter title variants for SERP display.** The homepage title is strong but may truncate; this is acceptable because the most important phrase comes first.
3. **Use a raster OG image fallback.** The site currently uses an SVG OG image. Many platforms support SVG inconsistently. Add a `1200x630` PNG or JPG and point `DEFAULT_IMAGE`, `index.html`, and JSON-LD `image` to it.

## 3. Structured data

| Check | Status | Notes | Files/components to review |
| --- | --- | --- | --- |
| JSON-LD syntax | Pass in source | Schema objects are generated with `JSON.stringify`, which prevents malformed JSON from hand-authored punctuation. Validate deployed pages with Google Rich Results Test. | `src/app/components/common/json-ld.tsx` |
| Schema matches visible content | Conditional pass | Person, ProfessionalService, WebSite, and homepage BreadcrumbList align with visible positioning. Service and FAQ schema should only be used where corresponding copy appears on the page. | `src/app/components/common/json-ld.tsx`, `src/app/pages/home.tsx`, `src/app/pages/faq.tsx`, `src/app/pages/landing-page.tsx` |
| Person schema | Pass | Uses Jesel Cura, verified LinkedIn, role, email, URL, and description. | `src/app/components/common/json-ld.tsx` |
| WebSite schema | Pass | Names the website and publisher. | `src/app/components/common/json-ld.tsx` |
| ProfessionalService schema | Pass | Fits the business model better than a fake local location. `areaServed: Worldwide` is acceptable for remote consulting. | `src/app/components/common/json-ld.tsx` |
| BreadcrumbList schema | Conditional pass | Homepage breadcrumb is fine, but non-home pages should eventually get route-specific breadcrumbs if schema is added there. | `src/app/components/common/json-ld.tsx` |
| FAQ schema | Conditional pass | FAQ schema exists for FAQ and service landing pages. Ensure the same questions/answers are visibly rendered on those pages. | `src/app/components/common/json-ld.tsx`, `src/app/components/common/faq.tsx` |
| Fake reviews/ratings | Pass | No fake review, rating, or aggregate rating schema is present. | `src/app/components/common/json-ld.tsx` |

### Structured data issues to fix

1. **Critical if relying on prerendered HTML:** Client-rendered JSON-LD may not appear in static prerendered HTML. Add JSON-LD injection to the prerender script or render schema server-side/static for key pages.
2. **Improve breadcrumbs on non-home pages:** If adding BreadcrumbList to service and blog pages, include `Home > Section > Current Page` and ensure visible breadcrumb navigation exists or the hierarchy is clear.
3. **Keep `sameAs` limited to verified profiles:** Continue using LinkedIn only unless other verified social profiles are visibly linked.

## 4. Content SEO

| Check | Status | Notes | Files/components to review |
| --- | --- | --- | --- |
| Homepage communicates who Jesel helps | Pass | The homepage clearly names SaaS founders/operators, CS/support teams, Shopify/ecommerce brands, and lean teams. | `src/app/pages/home.tsx` |
| Homepage communicates problems solved | Pass | Onboarding inconsistency, repeated support questions, SOP gaps, messy handoffs, slow response times, and retention gaps are visible. | `src/app/pages/home.tsx` |
| Homepage communicates services offered | Pass | Operations audit, Shopify operations support, and fractional CS/operations partnership are presented. | `src/app/pages/home.tsx` |
| Keyword inclusion | Pass | Copy naturally includes fractional customer success, support operations, Shopify/ecommerce operations, onboarding, SOPs, CRM, and retention. | `src/app/pages/home.tsx`, `src/app/data/site.ts` |
| One H1 per page | Conditional pass | Core pages appear designed around one page hero/H1. Run an automated heading audit against the deployed build before launch. | `src/app/pages/*`, `src/app/components/common/page-hero.tsx` |
| Heading structure | Conditional pass | Homepage and service pages use logical sections. Some JSX is compressed into long one-line sections, making future QA harder. | `src/app/pages/home.tsx`, `src/app/pages/landing-page.tsx` |
| CTAs | Pass | Discovery call and service CTAs are crawlable React Router links. | `src/app/pages/home.tsx`, `src/app/components/common/cta-banner.tsx` |

### Content SEO recommendations

1. **Add the two missing service pages from the expansion plan:** `/saas-operations-support` and `/crm-workflow-optimization`.
2. **Add proof modules above the final CTA:** Use before/after workflow examples, anonymized workflow snippets, or short case-study cards.
3. **Make case studies less placeholder-like before heavy promotion:** Replace bracketed placeholders with verified qualitative proof or keep them clearly framed as examples until approved.
4. **Add a visible “Tools I work in” section:** Group tools by CRM, support, SOP/project management, and Shopify/ecommerce operations.

## 5. Technical performance

| Check | Status | Notes | Files/components to review |
| --- | --- | --- | --- |
| Image optimization | Needs improvement | Imported portrait images are large in the production build output. Vite hashes assets but does not provide Next.js-style responsive image optimization. | `src/app/data/assets.ts`, `src/imports/*`, pages using portraits |
| Layout shift | Conditional pass | Imported image dimensions should be explicit wherever images render. Header logo height is constrained, but content images should be audited. | `src/app/components/layout/header.tsx`, image-using components/pages |
| Unnecessary scripts | Needs improvement | Google tag is in the head and loads globally. Keep it if needed, but it is a performance cost. Remove unused dependencies/scripts where possible. | `index.html`, `package.json` |
| Mobile load speed | Needs improvement | Build output has a large JS chunk advisory. Code-splitting routes and trimming unused UI dependencies would improve mobile performance. | `src/app/routes.tsx`, `vite.config.ts`, `package.json` |
| Fonts | Conditional pass | Confirm only required font files/CSS are loaded and that font rendering does not block first paint. | `src/styles/fonts.css`, `src/styles/index.css` |
| Internal links crawlable | Pass | Main CTAs and navigation use links, not click-only buttons. | `src/app/components/layout/header.tsx`, `src/app/components/layout/footer.tsx`, `src/app/pages/home.tsx` |

### Technical performance recommendations

1. **Compress local images.** Resize and compress `Jess-Portrait.JPG` and `IMG_1983.jpeg`; consider modern formats such as WebP or AVIF.
2. **Add responsive image handling.** Use `srcset`/`sizes` or a lightweight responsive image component for local assets.
3. **Route-level code splitting.** Lazy-load route components in `src/app/routes.tsx` to reduce initial JavaScript.
4. **Review dependency footprint.** The project includes many UI packages; remove unused dependencies if they are not actually imported.
5. **Move analytics to a production-only guarded loader.** Keep Google Analytics if needed, but ensure it does not run in local/dev and consider delayed loading after consent or interaction if appropriate.

## 6. Accessibility SEO

| Check | Status | Notes | Files/components to review |
| --- | --- | --- | --- |
| Image alt text | Conditional pass | Logos have alt text. Non-decorative portraits and case-study images should have descriptive, context-specific alt text. | `src/app/components/layout/header.tsx`, `src/app/components/layout/footer.tsx`, image cards/pages |
| Buttons/links labels | Pass | Main navigation, mobile menu trigger, and CTA links are labeled clearly. | `src/app/components/layout/header.tsx`, `src/app/components/common/cta-banner.tsx` |
| Color contrast | Conditional pass | Brand palette appears readable, but gold/accent text on light backgrounds should be checked with automated contrast tools. | `src/styles/theme.css`, `src/styles/globals.css`, page sections using `var(--gold)` |
| Keyboard navigation | Conditional pass | Radix sheet/navigation components are generally keyboard-friendly. Test focus order and mobile menu trap manually. | `src/app/components/layout/header.tsx`, `src/app/components/ui/sheet.tsx` |
| Semantic page structure | Pass | Root layout uses `header`, `main`, and `footer`; sections are used on pages. | `src/app/components/layout/root-layout.tsx`, `src/app/pages/home.tsx` |

### Accessibility SEO recommendations

1. **Audit all non-logo images for descriptive alt text.** Example: “Jesel Cura, fractional customer success and operations consultant” for a professional portrait.
2. **Avoid using vague logo alt text in repeated contexts.** Header logo can use the link aria-label; footer logo can be `alt="Jesel Cura"` or decorative depending on context.
3. **Run keyboard QA on mobile navigation.** Confirm menu open/close, focus trap, escape key, and visible focus states.
4. **Run contrast checks on gold text and muted text.** Especially check eyebrow labels, small footer text, and links on cream backgrounds.

## Critical issues

No critical SEO blocker was found that would require delaying all deployment. However, these should be treated as high-priority before active promotion or sitemap resubmission:

1. **Deploy parity must be confirmed.** Make sure production serves the latest metadata, sitemap, and homepage copy after the SEO updates are deployed.
2. **Prerendered JSON-LD should be improved.** If search bots or validators fetch static HTML before client hydration, homepage JSON-LD may not be present. Add schema injection to prerendered pages.
3. **Image and JavaScript payloads need performance cleanup.** Large local images and a large JS bundle can hurt mobile Core Web Vitals.
4. **Duplicate aliases need canonical review.** Confirm `/expertise` canonicalizes to `/services` and `/work/:slug` canonicalizes to `/case-studies/:slug`, or remove/index-control aliases.

## Suggested code-level changes

### Add prerendered JSON-LD for key routes

Add a schema map to `scripts/prerender-seo.mjs` and inject it before `</head>` for the homepage, services, FAQ, contact, and key service pages.

```js
const jsonLdByPath = {
  '/': [personSchema, professionalServiceSchema, websiteSchema, homeBreadcrumbSchema],
  '/faq': [faqPageSchema],
  '/services': serviceSchemas,
};

const schemaTags = (path) => (jsonLdByPath[path] || [])
  .map((schema) => `<script type="application/ld+json">${JSON.stringify(schema)}</script>`)
  .join('\n');

html = html.replace('</head>', `${schemaTags(p[0])}\n</head>`);
```

### Canonicalize duplicate route aliases

In `src/app/pages/expertise.tsx`, pass the canonical `/services` path even when the route is `/expertise`, or redirect `/expertise` to `/services`.

```tsx
useSeo({ ...seo.expertise, path: '/services' });
```

For legacy case-study aliases under `/work/:slug`, canonicalize to `/case-studies/:slug` inside `src/app/pages/case-study.tsx`.

### Add route-level code splitting

Use lazy route components in `src/app/routes.tsx` so the homepage does not ship all page code at once.

```tsx
import { lazy } from 'react';

const Home = lazy(() => import('./pages/home').then((m) => ({ default: m.Home })));
```

Wrap the routed outlet in `Suspense` in the layout or route tree.

### Compress and modernize local images

Replace large local JPG/JPEG imports with optimized WebP/AVIF files and ensure rendered dimensions are explicit.

```tsx
<img
  src={brand.portraitProfessional}
  width="640"
  height="800"
  loading="lazy"
  decoding="async"
  alt="Jesel Cura, fractional customer success and operations consultant"
/>
```

### Add new service pages only when content is ready

When implementing `/saas-operations-support` and `/crm-workflow-optimization`, update:

- `src/app/routes.tsx`
- `app/sitemap.ts`
- `scripts/prerender-seo.mjs`
- `public/sitemap.xml`
- `src/app/components/layout/footer.tsx`
- relevant homepage/service internal links

## Final launch checklist

### Pre-deploy

- [ ] Run production build and type check.
- [ ] Confirm sitemap XML parses successfully.
- [ ] Confirm all sitemap URLs return 200 status in production.
- [ ] Confirm production homepage title is `Fractional Customer Success & Operations Consultant | Jesel Cura`.
- [ ] Confirm every indexable page has one canonical URL using `https://www.jeselcura.me`.
- [ ] Confirm no important page has `noindex` or `nofollow`.
- [ ] Confirm OG and Twitter previews render the intended title, description, and image.

### Structured data

- [ ] Validate homepage in Google Rich Results Test.
- [ ] Validate FAQ page in Google Rich Results Test.
- [ ] Validate service landing pages with Schema Markup Validator.
- [ ] Confirm no review/rating schema exists unless real, visible, and supported.

### Content and links

- [ ] Click every header and footer navigation link.
- [ ] Click every homepage service card and CTA.
- [ ] Confirm all service pages link back to contact/discovery call.
- [ ] Confirm blog posts link to relevant service pages.
- [ ] Confirm case-study placeholders are either replaced or clearly marked as examples before public promotion.

### Performance and accessibility

- [ ] Run Lighthouse mobile on homepage, services, and Shopify support pages.
- [ ] Compress large local images and retest LCP.
- [ ] Confirm mobile navigation works by keyboard.
- [ ] Check color contrast for gold/accent labels and muted text.
- [ ] Confirm all meaningful images have descriptive alt text.

### Post-deploy

- [ ] Submit `https://www.jeselcura.me/sitemap.xml` in Google Search Console.
- [ ] Use URL Inspection for homepage, `/services`, `/fractional-customer-success-consultant`, and `/shopify-operations-support`.
- [ ] Check indexed canonical after Google recrawls.
- [ ] Monitor Search Console for duplicate canonical, excluded URL, and structured data warnings.
