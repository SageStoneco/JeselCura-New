import fs from "node:fs";
import path from "node:path";
import { parseFrontMatter, parseMarkdown, type Block } from "@/lib/markdown";

/**
 * Episodes of Young & Adulting, read from the show's RSS feed (Spotify for
 * Creators / Anchor). Publishing an episode there is all it takes: the feed is
 * refetched at most once an hour, the episode gets its own article page at
 * /podcast/episodes/<slug>, and it appears in the episode roll and sitemap.
 *
 * Want more than the show notes on an episode's page? Add
 * content/podcast/<slug>.md with Markdown (same format as content/blog) and it
 * renders under the player as the article.
 */
export const PODCAST_FEED_URL = "https://anchor.fm/s/efcaeb90/podcast/rss";

/** How often (seconds) the feed and the pages built from it refresh. */
export const PODCAST_REVALIDATE = 3600;

export type Episode = {
  slug: string;
  guid: string;
  title: string;
  /** ISO date. */
  date: string;
  /** "Feb 24, 2024". */
  dateLabel: string;
  /** "14 min". */
  durationLabel: string | null;
  durationSeconds: number | null;
  episodeNumber: number | null;
  season: number | null;
  type: "full" | "trailer" | "bonus";
  /** Show notes as sanitized HTML (p, br, strong, em, lists, links only). */
  notesHtml: string;
  /** Show notes as plain text, for excerpts and meta descriptions. */
  notesText: string;
  audioUrl: string | null;
  audioType: string;
  image: string | null;
  /** The episode's page on Spotify for Creators. */
  externalUrl: string | null;
  /** Optional long-form write-up from content/podcast/<slug>.md. */
  article: Block[] | null;
};

/* ---------- tiny XML helpers (the feed is simple, flat RSS) ---------- */

function decodeEntities(input: string) {
  return input
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

/** Text content of the first <tag>, unwrapping CDATA (CDATA is not entity-encoded). */
function tagText(xml: string, tag: string): string | null {
  const escaped = tag.replace(":", "\\:");
  const match = new RegExp(`<${escaped}(?:\\s[^>]*)?>([\\s\\S]*?)</${escaped}>`, "i").exec(xml);
  if (!match) return null;
  const raw = match[1].trim();
  const cdata = /^<!\[CDATA\[([\s\S]*?)\]\]>$/.exec(raw);
  return cdata ? cdata[1] : decodeEntities(raw);
}

function tagAttr(xml: string, tag: string, attr: string): string | null {
  const escaped = tag.replace(":", "\\:");
  const match = new RegExp(`<${escaped}\\s[^>]*?${attr}="([^"]*)"`, "i").exec(xml);
  return match ? decodeEntities(match[1]) : null;
}

/* ---------- show-notes sanitizer ---------- */

const ALLOWED = new Set(["p", "br", "strong", "b", "em", "i", "ul", "ol", "li", "a"]);

function escapeText(text: string) {
  return text.replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/**
 * Keeps a small allowlist of formatting tags, drops every attribute except a
 * safe link href, and escapes anything else. Feed HTML comes from a third party
 * and is rendered on this origin, so nothing executable may survive.
 */
export function sanitizeNotes(html: string) {
  const withoutBlocks = html.replace(/<(script|style|iframe|object|embed|noscript)[\s\S]*?<\/\1>/gi, "");
  let out = "";
  let last = 0;
  const tagRe = /<\/?([a-z][a-z0-9]*)\b([^>]*)>/gi;
  for (let m = tagRe.exec(withoutBlocks); m; m = tagRe.exec(withoutBlocks)) {
    out += escapeText(withoutBlocks.slice(last, m.index));
    last = m.index + m[0].length;
    const name = m[1].toLowerCase();
    if (!ALLOWED.has(name)) continue;
    const closing = m[0].startsWith("</");
    if (closing) {
      if (name !== "br") out += `</${name}>`;
      continue;
    }
    if (name === "a") {
      const href = /href\s*=\s*"([^"]*)"|href\s*=\s*'([^']*)'/i.exec(m[2]);
      const url = decodeEntities(href?.[1] ?? href?.[2] ?? "").trim();
      if (/^(https?:|mailto:)/i.test(url)) {
        out += `<a href="${url.replace(/"/g, "%22")}" target="_blank" rel="noopener nofollow">`;
      } else {
        out += "<a>";
      }
      continue;
    }
    out += name === "br" ? "<br>" : `<${name}>`;
  }
  out += escapeText(withoutBlocks.slice(last));
  // Empty paragraphs that feeds use as spacers.
  return out.replace(/<p>(\s|<br>|&nbsp;)*<\/p>/g, "").trim();
}

function toPlainText(html: string) {
  return decodeEntities(html.replace(/<br\s*\/?>/gi, " ").replace(/<\/p>/gi, " ").replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

/* ---------- formatting ---------- */

export function slugify(title: string) {
  return title
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/g, "");
}

function parseDuration(raw: string | null): number | null {
  if (!raw) return null;
  const parts = raw.trim().split(":").map(Number);
  if (parts.some(Number.isNaN)) return null;
  return parts.reduce((total, part) => total * 60 + part, 0);
}

function durationLabel(seconds: number | null) {
  if (!seconds) return null;
  if (seconds < 60) return `${seconds} sec`;
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `${minutes} min`;
  return `${Math.floor(minutes / 60)} hr ${minutes % 60} min`;
}

const dateFormat = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

/* ---------- optional long-form write-ups ---------- */

const ARTICLE_DIR = path.join(process.cwd(), "content", "podcast");

function readArticle(slug: string): Block[] | null {
  try {
    const source = fs.readFileSync(path.join(ARTICLE_DIR, `${slug}.md`), "utf8");
    const { body } = parseFrontMatter(source);
    const blocks = parseMarkdown(body);
    return blocks.length ? blocks : null;
  } catch {
    return null;
  }
}

/* ---------- public API ---------- */

export function parseFeed(xml: string): Episode[] {
  const items = xml.match(/<item>[\s\S]*?<\/item>/gi) ?? [];
  const used = new Map<string, number>();

  const episodes = items.map((item): Episode => {
    const title = (tagText(item, "title") ?? "Untitled episode").trim();
    const notesSource = tagText(item, "description") ?? tagText(item, "content:encoded") ?? tagText(item, "itunes:summary") ?? "";
    const notesHtml = sanitizeNotes(/<[a-z]/i.test(notesSource) ? notesSource : `<p>${notesSource.replace(/\n{2,}/g, "</p><p>")}</p>`);
    const pub = new Date(tagText(item, "pubDate") ?? 0);
    const seconds = parseDuration(tagText(item, "itunes:duration"));
    const typeRaw = (tagText(item, "itunes:episodeType") ?? "full").toLowerCase();

    let slug = slugify(title) || "episode";
    const seen = used.get(slug) ?? 0;
    used.set(slug, seen + 1);
    if (seen) slug = `${slug}-${seen + 1}`;

    return {
      slug,
      guid: tagText(item, "guid") ?? slug,
      title,
      date: Number.isNaN(pub.getTime()) ? new Date(0).toISOString() : pub.toISOString(),
      dateLabel: Number.isNaN(pub.getTime()) ? "" : dateFormat.format(pub),
      durationSeconds: seconds,
      durationLabel: durationLabel(seconds),
      episodeNumber: Number(tagText(item, "itunes:episode")) || null,
      season: Number(tagText(item, "itunes:season")) || null,
      type: typeRaw === "trailer" || typeRaw === "bonus" ? typeRaw : "full",
      notesHtml,
      notesText: toPlainText(notesHtml),
      audioUrl: tagAttr(item, "enclosure", "url"),
      audioType: tagAttr(item, "enclosure", "type") ?? "audio/mpeg",
      image: tagAttr(item, "itunes:image", "href"),
      externalUrl: tagText(item, "link"),
      article: null,
    };
  });

  // Newest first, whatever order the feed uses.
  return episodes.sort((a, b) => b.date.localeCompare(a.date)).map((ep) => ({ ...ep, article: readArticle(ep.slug) }));
}

/**
 * All episodes, newest first. Never throws: if the feed is unreachable the site
 * still builds and renders, just without episodes until the next refresh.
 */
export async function getEpisodes(): Promise<Episode[]> {
  try {
    const response = await fetch(PODCAST_FEED_URL, {
      next: { revalidate: PODCAST_REVALIDATE, tags: ["podcast-feed"] },
      headers: { accept: "application/rss+xml, application/xml;q=0.9, */*;q=0.5" },
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return parseFeed(await response.text());
  } catch (error) {
    console.error(`[podcast] Could not read ${PODCAST_FEED_URL}:`, error);
    return [];
  }
}

export async function getEpisode(slug: string) {
  const episodes = await getEpisodes();
  const index = episodes.findIndex((ep) => ep.slug === slug);
  if (index === -1) return null;
  return { episode: episodes[index], newer: episodes[index - 1] ?? null, older: episodes[index + 1] ?? null };
}

/** Plain-text excerpt cut on a word boundary. */
export function excerpt(text: string, max = 155) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,.;:!?-]+$/, "")}…`;
}
