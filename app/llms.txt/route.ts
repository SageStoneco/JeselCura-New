import { blogPosts } from "@/content/blog";
import { caseStudies } from "@/content/case-studies";
import { services } from "@/content/services";
import { kuha } from "@/content/kuha";
import { canonicalRoutes } from "@/content/routes";
import { pageMetadata, site } from "@/content/site";

export const dynamic = "force-static";

/**
 * Generated from canonicalRoutes so it cannot drift again. The hand-written
 * version advertised five slugs that had been renamed before launch, all of
 * which returned 404 to AI crawlers.
 */
function describe(route: string): string | undefined {
  const page = Object.values(pageMetadata).find((entry) => entry.path === route);
  if (page) return page.description;

  const service = services.find((entry) => `/${entry.slug}` === route);
  if (service) return service.summary;

  const post = blogPosts.find((entry) => `/blog/${entry.slug}` === route);
  if (post) return post.excerpt;

  const study = caseStudies.find((entry) => `/case-studies/${entry.slug}` === route);
  if (study) return study.metadataDescription ?? study.excerpt;

  if (route === kuha.path) return kuha.metadataDescription;

  return undefined;
}

export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    "## Pages",
    "",
  ];

  // New posts in content/blog appear here without being added to canonicalRoutes.
  const routes = [...new Set<string>([...canonicalRoutes, ...blogPosts.map((post) => `/blog/${post.slug}`)])];
  for (const route of routes) {
    lines.push(`- ${site.url}${route === "/" ? "/" : route}`);
    const description = describe(route);
    if (description) lines.push(`  - ${description}`);
  }

  lines.push("", "## Contact", "", `- ${site.url}/contact`, "  - Book a discovery call or send an enquiry.", "");

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=86400",
    },
  });
}
