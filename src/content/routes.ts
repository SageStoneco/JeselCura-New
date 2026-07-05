export const canonicalRoutes = [
  "/",
  "/services",
  "/operations-audit",
  "/case-studies",
  "/experience",
  "/about",
  "/faq",
  "/contact",
  "/blog",
  "/fractional-customer-success-manager",
  "/shopify-operations-support",
  "/customer-onboarding-workflows",
  "/sop-consulting",
  "/crm-workflow-cleanup",
  "/support-operations-consulting",
  "/ecommerce-operations-consultant",
  "/blog/build-sops-that-help-your-team-scale",
  "/blog/operating-rhythms-for-remote-teams",
  "/blog/real-estate-operations-reduce-friction",
  "/blog/ecommerce-back-office-operations",
  "/blog/improve-saas-customer-onboarding",
  "/blog/shopify-customer-support-workflow-checklist",
  "/case-studies/saas-onboarding-workflow-case-study",
  "/case-studies/shopify-support-operations-case-study",
] as const;

export type CanonicalRoute = (typeof canonicalRoutes)[number];

export const nestedServiceRedirects: Record<string, CanonicalRoute> = {
  "/services/fractional-customer-success-manager": "/fractional-customer-success-manager",
  "/services/shopify-operations-support": "/shopify-operations-support",
  "/services/customer-onboarding-workflows": "/customer-onboarding-workflows",
  "/services/sop-consulting": "/sop-consulting",
  "/services/crm-workflow-cleanup": "/crm-workflow-cleanup",
  "/services/support-operations-consulting": "/support-operations-consulting",
  "/services/ecommerce-operations-consultant": "/ecommerce-operations-consultant",
  "/services/operations-audit": "/operations-audit",
};
