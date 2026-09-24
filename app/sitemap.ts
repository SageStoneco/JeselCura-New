import type { MetadataRoute } from "next";
import { blogPosts } from "@/content/blog";
import { canonicalRoutes } from "@/content/routes";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const posts = new Map(blogPosts.map((post) => [`/blog/${post.slug}`, post]));
  // Posts added in content/blog are listed without also being added to canonicalRoutes.
  const routes = [...new Set<string>([...canonicalRoutes, ...posts.keys()])];
  return routes.map((route) => {
    const post = posts.get(route);
    return {
      url: `${site.url}${route === "/" ? "/" : route}`,
      lastModified: post ? new Date(`${post.dateModified}T00:00:00Z`) : lastModified,
      changeFrequency: route === "/" || route === "/blog" ? "weekly" : "monthly",
      priority: route === "/" ? 1 : route.split("/").length > 2 ? 0.6 : 0.8,
    };
  });
}
