const baseUrl = "https://www.jeselcura.me";

const paths = [
  "",
  "/services",
  "/about",
  "/faq",
  "/contact",
  "/case-studies",
  "/operations-audit",
  "/fractional-customer-success-consultant",
  "/customer-success-operations-consultant",
  "/shopify-ecommerce-operations-support",
];

export default function sitemap() {
  return paths.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: path.startsWith("/blog/") ? "monthly" : "monthly",
    priority: path === "" ? 1 : path === "/services" ? 0.9 : path.includes("blog") ? 0.6 : 0.8,
  }));
}
