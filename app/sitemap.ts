import type { MetadataRoute } from "next";
import { blogPosts } from "@/content/blog";
import { canonicalRoutes } from "@/content/routes";
import { site } from "@/content/site";
import { getEpisodes } from "@/lib/podcast-feed";

/* Refreshed hourly so new podcast episodes are listed without a redeploy. */
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();
  const posts = new Map(blogPosts.map((post) => [`/blog/${post.slug}`, post]));
  // Posts added in content/blog are listed without also being added to canonicalRoutes.
  const routes = [...new Set<string>([...canonicalRoutes, ...posts.keys()])];
  const episodes = await getEpisodes();
  const episodeEntries: MetadataRoute.Sitemap = episodes.map((ep) => ({
    url: `${site.url}/podcast/episodes/${ep.slug}`,
    lastModified: new Date(ep.date),
    changeFrequency: "yearly",
    priority: 0.5,
  }));
  const pages: MetadataRoute.Sitemap = routes.map((route) => {
    const post = posts.get(route);
    return {
      url: `${site.url}${route === "/" ? "/" : route}`,
      lastModified: post ? new Date(`${post.dateModified}T00:00:00Z`) : lastModified,
      changeFrequency: route === "/" || route === "/blog" ? "weekly" : "monthly",
      priority: route === "/" ? 1 : route.split("/").length > 2 ? 0.6 : 0.8,
    };
  });
  return [...pages, ...episodeEntries];
}
