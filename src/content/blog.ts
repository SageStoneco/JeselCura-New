import fs from "node:fs";
import path from "node:path";
import { parseFrontMatter, parseMarkdown, wordCount, type Block } from "@/lib/markdown";

/**
 * Blog posts live as Markdown files in content/blog/. Publishing a post means
 * adding one file there (see content/blog/README.md): the blog index,
 * homepage resources, sitemap, RSS feed, llms.txt and JSON-LD all pick it up
 * on the next build. Posts were previously hard-coded in this file.
 */

export type BlogPost = {
  slug: string;
  title: string;
  metadataTitle?: string;
  metadataDescription?: string;
  category: string;
  tags: string[];
  /** ISO date, YYYY-MM-DD. */
  datePublished: string;
  dateModified: string;
  /** Display date, e.g. "July 5, 2026". */
  date: string;
  readTime: string;
  excerpt: string;
  body: Block[];
  relatedLinks: { label: string; href: string }[];
};

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

function str(value: string | string[] | undefined) {
  return typeof value === "string" ? value : undefined;
}

function list(value: string | string[] | undefined) {
  return Array.isArray(value) ? value : [];
}

function displayDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
}

function loadPost(file: string): BlogPost | null {
  const slug = file.replace(/\.md$/, "");
  const { data, body } = parseFrontMatter(fs.readFileSync(path.join(BLOG_DIR, file), "utf8"));
  if (str(data.draft) === "true" && process.env.NODE_ENV === "production") return null;

  const title = str(data.title);
  const datePublished = str(data.date);
  const excerpt = str(data.excerpt);
  if (!title || !datePublished || !excerpt || !/^\d{4}-\d{2}-\d{2}$/.test(datePublished)) {
    throw new Error(`content/blog/${file} needs title, excerpt and date (YYYY-MM-DD) in its front matter`);
  }

  const blocks = parseMarkdown(body);
  const dateModified = str(data.updated) ?? datePublished;
  return {
    slug,
    title,
    metadataTitle: str(data.metadataTitle),
    metadataDescription: str(data.metadataDescription),
    category: str(data.category) ?? "Resources",
    tags: list(data.tags),
    datePublished,
    dateModified,
    date: displayDate(datePublished),
    readTime: str(data.readTime) ?? `${Math.max(1, Math.round(wordCount(blocks) / 220))} min read`,
    excerpt,
    body: blocks,
    relatedLinks: list(data.related).map((entry) => {
      const [label, href] = entry.split("|").map((part) => part.trim());
      return { label, href };
    }),
  };
}

/** Newest first; posts published the same day sort by title. */
export const blogPosts: BlogPost[] = fs
  .readdirSync(BLOG_DIR)
  .filter((file) => file.endsWith(".md") && file !== "README.md")
  .map(loadPost)
  .filter((post): post is BlogPost => post !== null)
  .sort((a, b) => b.datePublished.localeCompare(a.datePublished) || a.title.localeCompare(b.title));

export function getPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
