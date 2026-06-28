# Google Search Console Indexing Recovery Plan

## 1. Summary of the issue

The Google Search Console message “Quota Exceeded. Sorry—we couldn't process this request because you've exceeded your daily quota. Please try submitting this again tomorrow.” means the manual **Request Indexing** feature has hit its daily limit. It does **not** mean the page is blocked, broken, penalized, or unable to be indexed.

Today, stop using Request Indexing. Repeated attempts will not help. Instead, verify crawl/indexing eligibility, resubmit the sitemap, improve internal links, and fix any page-level issues.

Tomorrow, when the quota resets, request indexing only for the highest-priority URLs first.

## 2. Immediate action plan

- Inspect priority URLs in GSC without repeatedly requesting indexing.
- Confirm each URL returns 200, is crawlable, is indexable, has a self-referencing canonical, appears in the XML sitemap, and is internally linked.
- Submit or resubmit `https://www.jeselcura.me/sitemap.xml`.
- Prioritize commercial service and conversion pages before supporting content.

## 3. URL indexing priority table

| Priority | URLs | Why they matter |
|---|---|---|
| 1 | `/`, `/services`, `/fractional-customer-success-consultant`, `/shopify-operations-support`, `/operations-audit`, `/contact` | Core positioning, service intent, and conversion pages for SaaS and Shopify operations consulting. |
| 2 | `/case-studies`, `/case-studies/saas-onboarding-workflow-case-study`, `/case-studies/shopify-support-operations-case-study`, `/about`, `/faq` | Trust, proof, supporting E-E-A-T, and objection handling. |
| 3 | `/blog/improve-saas-customer-onboarding`, `/blog/shopify-customer-support-workflow-checklist` | Informational discovery pages that support service pages through topical relevance and internal links. |

## 4. Metadata table

| URL | SEO purpose | Recommended title tag | Recommended meta description | Primary keyword | Secondary keyword ideas |
|---|---|---|---|---|---|
| `/` | Position the site and route users to key services. | Fractional CS & Ops Consultant  —  Jesel Cura | Fractional customer success and operations support for SaaS and Shopify teams improving onboarding, SOPs, workflows, and retention. | fractional customer success consultant | SaaS operations consultant, Shopify operations support |
| `/about` | Build trust in Jesel's experience and approach. | About Jesel Cura  —  CS & Operations Consultant | Learn how Jesel helps SaaS and Shopify teams improve onboarding, support workflows, SOPs, retention, and operational consistency. | customer success operations consultant | Shopify operations consultant, SOP consultant |
| `/services` | Compare consulting offers and drive service inquiries. | Customer Success & Ops Consulting Services  —  Jesel Cura | Explore operations audits, onboarding support, SOP development, Shopify support workflows, and fractional CS operations support. | customer success operations consulting | operations audit, SOP development |
| `/case-studies` | Provide proof and link to service-specific examples. | Customer Success & Ops Case Studies  —  Jesel Cura | See examples of SaaS onboarding, Shopify support operations, SOPs, CRM workflows, and customer experience improvements. | customer success case studies | Shopify operations case study |
| `/faq` | Answer buying objections and capture long-tail questions. | Customer Success & Operations FAQ  —  Jesel Cura | Answers about customer success consulting, onboarding workflows, support operations, Shopify operations, SOPs, and fractional support. | customer success consulting FAQ | operations consultant questions |
| `/contact` | Convert visitors into discovery calls. | Contact Jesel Cura  —  CS & Operations Consultant | Book a discovery call to discuss customer success consulting, operations support, onboarding workflows, SOPs, and Shopify operations. | contact customer success consultant | operations consulting discovery call |
| `/operations-audit` | Sell a diagnostic entry offer. | Operations Audit for SaaS & Shopify Teams  —  Jesel Cura | Audit SaaS or Shopify onboarding, support workflows, SOPs, handoffs, and operations bottlenecks with a prioritized action plan. | operations audit | workflow audit, support operations audit |
| `/fractional-customer-success-consultant` | Capture SaaS fractional CS service intent. | Fractional Customer Success Consultant  —  Jesel Cura | Fractional customer success consulting for SaaS teams improving onboarding, CRM workflows, SOPs, support operations, and retention. | fractional customer success consultant | SaaS customer success consultant |
| `/shopify-operations-support` | Capture Shopify/e-commerce ops service intent. | Shopify Operations Support  —  Jesel Cura | Shopify operations support for cleaner customer support workflows, order issue processes, SOPs, and ecommerce customer experience. | Shopify operations support | ecommerce support workflows |
| `/case-studies/saas-onboarding-workflow-case-study` | Support SaaS onboarding service relevance. | SaaS Onboarding Workflow Case Study  —  Jesel Cura | Example SaaS onboarding workflow case study covering customer handoffs, activation checklists, SOPs, and CRM follow-up. | SaaS onboarding workflow case study | customer onboarding case study |
| `/case-studies/shopify-support-operations-case-study` | Support Shopify support service relevance. | Shopify Support Operations Case Study  —  Jesel Cura | Example Shopify support operations case study covering order issues, support SOPs, escalations, and post-purchase communication. | Shopify support operations case study | ecommerce customer support case study |
| `/blog/improve-saas-customer-onboarding` | Informational SaaS onboarding entry point. | Improve SaaS Customer Onboarding  —  Jesel Cura | Improve SaaS customer onboarding with clearer ownership, checklists, CRM stages, customer communication, and activation workflows. | improve SaaS customer onboarding | SaaS onboarding checklist |
| `/blog/shopify-customer-support-workflow-checklist` | Informational Shopify support entry point. | Shopify Customer Support Workflow Checklist  —  Jesel Cura | Use this Shopify customer support workflow checklist to improve order issue handling, support SOPs, escalations, and post-purchase CX. | Shopify customer support workflow | Shopify support checklist |

## 5. Internal linking table

| Source | Destination | Anchor text | Placement | Why it helps |
|---|---|---|---|---|
| Homepage | `/services` | all services | Services intro/CTA | Helps users compare offers. |
| Homepage | `/fractional-customer-success-consultant` | Fractional CS & Operations Partner | Service cards | Reinforces primary SaaS service intent. |
| Homepage | `/shopify-operations-support` | Shopify Operations Support | Service cards | Reinforces Shopify/e-commerce service intent. |
| Homepage | `/operations-audit` | operations audit | Services support text | Promotes diagnostic entry offer. |
| Homepage | `/case-studies` | case studies | Services support text and proof section | Moves visitors to proof content. |
| Homepage | `/contact` | Book a Discovery Call | Hero and CTA | Supports conversions. |
| Services | `/fractional-customer-success-consultant` | Fractional customer success consultant | Service card CTA | Connects overview to landing page. |
| Services | `/shopify-operations-support` | Shopify operations support | Service card CTA | Connects overview to Shopify landing page. |
| Services | `/operations-audit` | Operations audit | Service card CTA and next steps | Supports high-intent diagnostic page. |
| Services | `/case-studies` | case studies page | Next steps | Adds proof path. |
| Services | `/contact` | book a discovery call | Hero and next steps | Supports conversion. |
| Case Studies | `/fractional-customer-success-consultant` | Fractional customer success consulting | Related services block | Connects proof to service. |
| Case Studies | `/shopify-operations-support` | Shopify operations support | Related services block | Connects proof to service. |
| Case Studies | `/operations-audit` | Start with an operations audit | Related services block | Gives cautious buyers an entry point. |
| Case Studies | `/contact` | book a discovery call | CTA | Converts proof readers. |
| Blog posts | Relevant services, `/operations-audit`, `/case-studies`, `/contact` | descriptive service anchors | End-of-article related next steps | Moves informational visitors toward commercial pages. |

## 6. Sitemap and robots.txt checklist

- Verify `https://www.jeselcura.me/sitemap.xml` returns 200.
- Confirm all priority URLs are included.
- Remove old duplicate `/work/` URLs and outdated blog slugs from the priority sitemap.
- Confirm no important URL is excluded.
- Verify `https://www.jeselcura.me/robots.txt` returns 200.
- Confirm robots.txt does not block important pages.
- Reference the sitemap in robots.txt.

Example robots.txt:

```txt
User-agent: *
Allow: /

Sitemap: https://www.jeselcura.me/sitemap.xml
```

## 7. Google Search Console workflow

### Today

1. Stop requesting indexing after the quota exceeded message.
2. Use URL Inspection on priority URLs without repeating indexing requests.
3. Confirm “URL is available to Google.”
4. Check canonical status.
5. Check crawl allowed status.
6. Check indexing allowed status.
7. Submit or resubmit the sitemap.
8. Add or verify internal links.
9. Fix any page-level technical issues.

### Tomorrow

1. Request indexing for highest-priority URLs only.
2. Start with `/fractional-customer-success-consultant`, `/shopify-operations-support`, and `/services`.
3. Then request `/operations-audit`, `/contact`, and `/`.
4. If quota remains, request case study URLs.
5. Do not spend manual requests on low-priority pages first.

### Next 7 days

- Monitor Pages/Coverage report.
- Monitor sitemap discovery.
- Check indexed status.
- Check search impressions.
- Check crawl errors.
- Check canonical selection.
- Review whether Google selected a different canonical.

### Next 30 days

- Track impressions, clicks, average position, and conversions.
- Identify pages with impressions but low CTR.
- Improve title tags and meta descriptions where CTR is weak.
- Identify pages with no impressions.
- Improve internal links and content depth on stagnant pages.

## 8. JavaScript/rendering troubleshooting checklist

- Test each priority page in incognito.
- Test each priority page on mobile.
- Clear browser cache and retest after deployment.
- Check the browser console for JavaScript errors, especially on `/faq`.
- Confirm dynamically imported modules load correctly.
- Confirm no route returns a broken app shell.
- Confirm important SEO content is visible in rendered HTML or reliably rendered for Google.
- In GSC URL Inspection, use live test and rendered screenshot where available.

## 9. Final implementation checklist

For each priority URL, verify:

- [ ] 200 status code
- [ ] Not blocked by robots.txt
- [ ] No `noindex` tag
- [ ] Canonical points to itself or correct preferred URL
- [ ] Included in XML sitemap
- [ ] Linked internally from at least one important page
- [ ] Unique title tag
- [ ] Unique meta description
- [ ] One clear H1
- [ ] Enough visible indexable content
- [ ] Loads correctly on mobile
- [ ] No JavaScript console errors
- [ ] GSC URL Inspection says “URL is available to Google”
