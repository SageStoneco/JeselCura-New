export const SITE_URL = 'https://www.jeselcura.me';

export const HOMEPAGE_TITLE = 'Fractional Customer Success Consultant for SaaS & Shopify | Jesel Cura';
export const HOMEPAGE_DESCRIPTION = 'Fractional customer success and operations support for SaaS, Shopify, and ecommerce teams. Improve onboarding, support workflows, SOPs, CRM visibility, and retention systems.';

export const canonicalRoutes = [
  '/',
  '/services',
  '/operations-audit',
  '/case-studies',
  '/experience',
  '/about',
  '/faq',
  '/contact',
  '/blog',
  '/fractional-customer-success-manager',
  '/shopify-operations-support',
  '/customer-onboarding-workflows',
  '/sop-consulting',
  '/crm-workflow-cleanup',
  '/support-operations-consulting',
  '/ecommerce-operations-consultant',
  '/blog/build-sops-that-help-your-team-scale',
  '/blog/operating-rhythms-for-remote-teams',
  '/blog/real-estate-operations-reduce-friction',
  '/blog/ecommerce-back-office-operations',
  '/blog/improve-saas-customer-onboarding',
  '/blog/shopify-customer-support-workflow-checklist',
  '/case-studies/saas-onboarding-workflow-case-study',
  '/case-studies/shopify-support-operations-case-study',
];

export const canonical = (path) => `${SITE_URL}${path === '/' ? '/' : path}`;

export function sitemapXml(paths = canonicalRoutes) {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((path) => `  <url>\n    <loc>${canonical(path)}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>${path === '/' ? '1.0' : path === '/services' ? '0.9' : '0.8'}</priority>\n  </url>`).join('\n')}\n</urlset>\n`;
}
