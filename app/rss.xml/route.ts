import { blogPosts } from "@/content/blog";
import { contactInfo, site } from "@/content/site";

import { excerpt, getEpisodes } from "@/lib/podcast-feed";

/* Blog posts plus podcast episodes; regenerated hourly so new episodes show up. */
export const revalidate = 3600;

function escape(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/** RSS 2.0 feed of every published post and podcast episode, newest first. */
export async function GET() {
  const episodes = await getEpisodes();
  const entries = [
    ...blogPosts.map((post) => ({ date: new Date(`${post.datePublished}T00:00:00Z`), post, episode: null })),
    ...episodes.map((episode) => ({ date: new Date(episode.date), post: null, episode })),
  ].sort((a, b) => b.date.getTime() - a.date.getTime());

  const items = entries
    .map(({ post, episode, date }) => {
      if (episode) {
        const url = `${site.url}/podcast/episodes/${episode.slug}`;
        return [
          "    <item>",
          `      <title>${escape(`Podcast: ${episode.title}`)}</title>`,
          `      <link>${url}</link>`,
          `      <guid isPermaLink="true">${url}</guid>`,
          `      <description>${escape(excerpt(episode.notesText, 300))}</description>`,
          "      <category>Young &amp; Adulting Podcast</category>",
          `      <pubDate>${date.toUTCString()}</pubDate>`,
          `      <author>${contactInfo.email} (${contactInfo.name})</author>`,
          "    </item>",
        ].join("\n");
      }
      if (!post) return "";
      const url = `${site.url}/blog/${post.slug}`;
      return [
        "    <item>",
        `      <title>${escape(post.title)}</title>`,
        `      <link>${url}</link>`,
        `      <guid isPermaLink="true">${url}</guid>`,
        `      <description>${escape(post.excerpt)}</description>`,
        `      <category>${escape(post.category)}</category>`,
        `      <pubDate>${new Date(`${post.datePublished}T00:00:00Z`).toUTCString()}</pubDate>`,
        `      <author>${contactInfo.email} (${contactInfo.name})</author>`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(`${site.name} | Customer Success & Operations Blog`)}</title>
    <link>${site.url}/blog</link>
    <atom:link href="${site.url}/rss.xml" rel="self" type="application/rss+xml" />
    <description>${escape(site.description)}</description>
    <language>en-us</language>
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600",
    },
  });
}
