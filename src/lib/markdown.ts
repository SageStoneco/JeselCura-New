/**
 * A deliberately small Markdown reader for the blog, so publishing a post is
 * "add a file to content/blog" without pulling in a Markdown dependency.
 *
 * Supported: a front matter block (key: value, [a, b] lists, and "- item"
 * lists), ## and ### headings, paragraphs, > callouts, - and 1. lists, and
 * inline **bold**, *italic*, `code` and [links](/path). Anything else is
 * treated as paragraph text.
 */

export type Inline =
  | { type: "text"; value: string }
  | { type: "strong"; children: Inline[] }
  | { type: "em"; children: Inline[] }
  | { type: "code"; value: string }
  | { type: "link"; href: string; children: Inline[] };

export type Block =
  | { type: "heading"; level: 2 | 3; children: Inline[]; text: string }
  | { type: "paragraph"; children: Inline[] }
  | { type: "callout"; children: Inline[] }
  | { type: "list"; ordered: boolean; items: Inline[][] };

export type FrontMatter = Record<string, string | string[]>;

function unquote(value: string) {
  // Drop a trailing "# comment", but not a # inside a quoted value.
  const quoted = /^\s*("(?:[^"\\]|\\.)*"|'[^']*')\s*(?:#.*)?$/.exec(value);
  const trimmed = quoted ? quoted[1] : value.replace(/\s+#.*$/, "").trim();
  if (/^".*"$/.test(trimmed)) return JSON.parse(trimmed) as string;
  if (/^'.*'$/.test(trimmed)) return trimmed.slice(1, -1);
  return trimmed;
}

export function parseFrontMatter(source: string): { data: FrontMatter; body: string } {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(source);
  if (!match) return { data: {}, body: source };

  const data: FrontMatter = {};
  let listKey: string | null = null;
  for (const line of match[1].split(/\r?\n/)) {
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const item = /^\s+-\s+(.*)$/.exec(line);
    if (item && listKey) {
      (data[listKey] as string[]).push(unquote(item[1]));
      continue;
    }
    const pair = /^([A-Za-z][\w-]*):\s*(.*)$/.exec(line);
    if (!pair) continue;
    const [, key, raw] = pair;
    if (raw === "") {
      data[key] = [];
      listKey = key;
    } else if (/^\[.*\]$/.test(raw.trim())) {
      data[key] = raw.trim().slice(1, -1).split(",").map(unquote).filter(Boolean);
      listKey = null;
    } else {
      data[key] = unquote(raw);
      listKey = null;
    }
  }
  return { data, body: source.slice(match[0].length) };
}

const INLINE = /(\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\))/;

export function parseInline(text: string): Inline[] {
  const out: Inline[] = [];
  let rest = text;
  while (rest) {
    const m = INLINE.exec(rest);
    if (!m) {
      out.push({ type: "text", value: rest });
      break;
    }
    if (m.index > 0) out.push({ type: "text", value: rest.slice(0, m.index) });
    if (m[2] !== undefined) out.push({ type: "strong", children: parseInline(m[2]) });
    else if (m[3] !== undefined) out.push({ type: "em", children: parseInline(m[3]) });
    else if (m[4] !== undefined) out.push({ type: "code", value: m[4] });
    else out.push({ type: "link", href: m[6], children: parseInline(m[5]) });
    rest = rest.slice(m.index + m[0].length);
  }
  return out;
}

export function inlineText(nodes: Inline[]): string {
  return nodes.map((n) => (n.type === "text" || n.type === "code" ? n.value : inlineText(n.children))).join("");
}

export function parseMarkdown(body: string): Block[] {
  const blocks: Block[] = [];
  const chunks = body.replace(/\r\n/g, "\n").split(/\n\s*\n/);
  for (const chunk of chunks) {
    const lines = chunk.split("\n").map((l) => l.trimEnd()).filter((l) => l.trim());
    if (!lines.length) continue;
    const first = lines[0];
    const heading = /^(#{2,3})\s+(.*)$/.exec(first);
    if (heading && lines.length === 1) {
      const children = parseInline(heading[2]);
      blocks.push({ type: "heading", level: heading[1].length as 2 | 3, children, text: inlineText(children) });
    } else if (lines.every((l) => /^>\s?/.test(l))) {
      blocks.push({ type: "callout", children: parseInline(lines.map((l) => l.replace(/^>\s?/, "")).join(" ")) });
    } else if (lines.every((l) => /^[-*]\s+/.test(l))) {
      blocks.push({ type: "list", ordered: false, items: lines.map((l) => parseInline(l.replace(/^[-*]\s+/, ""))) });
    } else if (lines.every((l) => /^\d+[.)]\s+/.test(l))) {
      blocks.push({ type: "list", ordered: true, items: lines.map((l) => parseInline(l.replace(/^\d+[.)]\s+/, ""))) });
    } else {
      blocks.push({ type: "paragraph", children: parseInline(lines.join(" ")) });
    }
  }
  return blocks;
}

export function wordCount(blocks: Block[]) {
  const text = blocks
    .map((b) => (b.type === "list" ? b.items.map(inlineText).join(" ") : inlineText(b.children)))
    .join(" ");
  return text.split(/\s+/).filter(Boolean).length;
}
