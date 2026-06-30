export const SITE_URL = 'https://www.jeselcura.me';

export const HOMEPAGE_TITLE = 'Fractional Customer Success Manager for SaaS & Shopify | Jesel Cura';
export const HOMEPAGE_DESCRIPTION = 'Fractional customer success manager and operations consultant helping SaaS, Shopify, and service-based teams improve onboarding, support workflows, CRM systems, SOPs, retention, and customer operations.';

export const canonicalRoutes = [
  '/',
  '/services',
  '/about',
  '/experience',
  '/faq',
  '/contact',
  '/case-studies',
  '/operations-audit',
  '/blog',
  '/fractional-customer-success-consultant',
  '/customer-success-operations-consultant',
  '/shopify-ecommerce-operations-support',
  '/customer-onboarding-consultant',
  '/customer-onboarding-workflow-cleanup',
  '/support-operations-consultant',
  '/support-sops-crm-workflow-improvements',
  '/sop-consultant',
  '/customer-retention-consultant',
  '/shopify-operations-support',
  '/blog/improve-saas-customer-onboarding',
  '/blog/shopify-customer-support-workflow-checklist',
  '/case-studies/saas-onboarding-workflow-case-study',
  '/case-studies/shopify-support-operations-case-study',
];

export const canonical = (path) => `${SITE_URL}${path === '/' ? '/' : path}`;

export function sitemapXml(paths = canonicalRoutes) {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((path) => `  <url>\n    <loc>${canonical(path)}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>${path === '/' ? '1.0' : path === '/services' ? '0.9' : '0.8'}</priority>\n  </url>`).join('\n')}\n</urlset>\n`;
}
