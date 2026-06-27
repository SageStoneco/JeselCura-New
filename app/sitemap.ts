const baseUrl = "https://www.jeselcura.me";

export default function sitemap() {
  return ["", "/about", "/services", "/experience", "/case-studies", "/faq", "/blog", "/contact"].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "/blog" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/services" ? 0.9 : 0.8,
  }));
}
