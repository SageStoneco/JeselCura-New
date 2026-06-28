const baseUrl = "https://www.jeselcura.me";

const paths = [
  "",
  "/about",
  "/services",
  "/experience",
  "/case-studies",
  "/faq",
  "/blog",
  "/contact",
  "/fractional-customer-success-consultant",
  "/customer-onboarding-consultant",
  "/support-operations-consultant",
  "/sop-consultant",
  "/shopify-operations-support",
  "/operations-audit",
  "/customer-retention-consultant",
];

export default function sitemap() {
  return paths.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "/blog" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/services" ? 0.9 : 0.8,
  }));
}
