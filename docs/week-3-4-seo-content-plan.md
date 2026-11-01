# Week 3–4 SEO Content Publishing Plan

## Current status (2026-11-01)

The case-studies hub, both planned case studies, and the two article topics are
implemented. The SaaS article's current canonical path is
`/blog/improve-saas-customer-onboarding`; use the route source for current slugs.
All 27 current sitemap routes returned HTTP 200 in the production route check.
Search Console submission and indexing status remain unverified.

This document preserves the original content brief. Sitemap and robots are now
App Router routes; do not add static files that shadow them.

## Week 3: Case studies

### Case Studies hub
- SEO title: Customer Success Case Studies | Jesel Cura
- Meta description: See SaaS and Shopify operations case studies for onboarding, support workflows, SOPs, CRM processes, and retention.
- H1: Customer Success & Operations Case Studies
- Use filters for SaaS customer success, Shopify operations support, customer onboarding, support operations, SOP development, CRM workflows, customer retention, and ecommerce customer experience.
- Trust note: add only approved client names, quotes, screenshots, workflow diagrams, and verified results.

### Case study templates
Publish:
1. `/case-studies/saas-onboarding-workflow-case-study`
2. `/case-studies/shopify-support-operations-case-study`

Each page should include client context, challenge, audited areas, improvements, deliverables, tools, before and after, placeholder results, lessons learned, related services, CTA, FAQ, suggested internal links, and places to add anonymized screenshots or workflow diagrams.

## Week 4: Blog posts

Publish:
1. `/blog/improve-saas-customer-onboarding-without-more-tools`
2. `/blog/shopify-customer-support-workflow-checklist`

Each post should link to the fractional customer success consultant page, Shopify operations support page, operations audit, case studies, and contact page.

## Schema recommendations

- Case Studies hub: `CollectionPage` with `ItemList` for case study URLs.
- Individual case studies: `Article` or `CaseStudy` if supported by your schema tooling, plus `FAQPage` for visible FAQs.
- Blog posts: `BlogPosting` with headline, description, author, datePublished, dateModified, image, mainEntityOfPage, and publisher.

Example BlogPosting JSON-LD:

```json
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "How to Improve SaaS Customer Onboarding Without Adding More Tools",
  "description": "Practical steps to improve SaaS customer onboarding with clearer workflows, checklists, CRM stages, and customer communication.",
  "author": { "@type": "Person", "name": "Jesel Cura" },
  "mainEntityOfPage": "https://www.jeselcura.me/blog/improve-saas-customer-onboarding-without-more-tools"
}
```

## Sitemap and indexing checklist

1. Confirm pages are indexable and not blocked by robots.
2. Check title tags and meta descriptions against character limits.
3. Confirm canonical tags point to the final public URLs.
4. Add contextual internal links from service pages, blog posts, case studies, FAQ, and homepage sections.
5. Add new canonical URLs to `src/content/routes.ts`; `app/sitemap.ts` generates the sitemap.
6. Submit the sitemap in Google Search Console.
7. Inspect each new URL in Google Search Console.
8. Request indexing where appropriate.
9. Monitor impressions, clicks, rankings, assisted conversions, and contact form submissions.

## Prioritized implementation order

1. Case Studies hub page
2. SaaS case study page
3. Shopify case study page
4. SaaS onboarding blog post
5. Shopify support workflow blog post
6. Internal links
7. Sitemap update
8. Google Search Console submission
