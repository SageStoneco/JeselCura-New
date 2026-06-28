const baseUrl = "https://www.jeselcura.me";

const paths = [
  "",
  "/about",
  "/services",
  "/experience",
  "/blog",
  "/customer-onboarding-consultant",
  "/support-operations-consultant",
  "/customer-success-operations-consultant",
  "/sop-consultant",
  "/customer-retention-consultant",
  "/case-studies",
  "/faq",
  "/contact",
  "/operations-audit",
  "/fractional-customer-success-consultant",
  "/shopify-operations-support",
  "/shopify-ecommerce-operations-support",
  "/case-studies/saas-onboarding-workflow-case-study",
  "/case-studies/shopify-support-operations-case-study",
  "/blog/improve-saas-customer-onboarding",
  "/blog/shopify-customer-support-workflow-checklist",
];

export default function sitemap() {
  return paths.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: path.startsWith("/blog/") ? "monthly" : "monthly",
    priority: path === "" ? 1 : path === "/services" ? 0.9 : path.includes("blog") ? 0.6 : 0.8,
  }));
}
