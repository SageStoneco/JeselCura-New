import type { MetadataRoute } from "next";
import { canonicalRoutes } from "@/content/routes";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return canonicalRoutes.map((route) => ({
    url: `${site.url}${route === "/" ? "/" : route}`,
    changeFrequency: "monthly",
    priority: route === "/" ? 1 : route === "/services" ? 0.9 : 0.8,
  }));
}
