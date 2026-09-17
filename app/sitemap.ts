import type { MetadataRoute } from "next";
import { canonicalRoutes } from "@/content/routes";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return canonicalRoutes.map((route) => ({
    url: `${site.url}${route === "/" ? "/" : route}`,
    lastModified,
    changeFrequency: route === "/" || route === "/blog" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route.split("/").length > 2 ? 0.6 : 0.8,
  }));
}
