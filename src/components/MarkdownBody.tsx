import Link from "next/link";
import type { ReactNode } from "react";
import type { Block, Inline } from "@/lib/markdown";

/** Renders blog Markdown with the site's type scale. Server-rendered, no client JS. */

function renderInline(nodes: Inline[]): ReactNode[] {
  return nodes.map((node, index) => {
    switch (node.type) {
      case "text":
        return node.value;
      case "strong":
        return <strong key={index} className="font-semibold text-plum">{renderInline(node.children)}</strong>;
      case "em":
        return <em key={index}>{renderInline(node.children)}</em>;
      case "code":
        return <code key={index} className="rounded bg-lavender px-1.5 py-0.5 font-mono text-[0.9em] text-plum">{node.value}</code>;
      case "link":
        return node.href.startsWith("/") ? (
          <Link key={index} href={node.href} className="prose-link">{renderInline(node.children)}</Link>
        ) : (
          <a key={index} href={node.href} target="_blank" rel="noopener" className="prose-link">{renderInline(node.children)}</a>
        );
    }
  });
}

export function MarkdownBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="grid gap-5">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "heading":
            // Headings carry no margin of their own (global reset), so the wrapper spaces them.
            return (
              <div key={index} className={index === 0 ? "" : "pt-6"}>
                {block.level === 2 ? (
                  <h2 className="type-subsection-title">{renderInline(block.children)}</h2>
                ) : (
                  <h3 className="type-card-title">{renderInline(block.children)}</h3>
                )}
              </div>
            );
          case "paragraph":
            return <p key={index} className="type-body-lg text-muted">{renderInline(block.children)}</p>;
          case "callout":
            return (
              <blockquote key={index} className="surface type-subsection-title mt-1 border-gold/60 bg-gold/[0.12] p-5 font-semibold">
                {renderInline(block.children)}
              </blockquote>
            );
          case "list": {
            const ListTag = block.ordered ? "ol" : "ul";
            return (
              <ListTag key={index} className={`type-body-lg grid gap-2 text-muted ${block.ordered ? "list-decimal pl-[1.4em]" : "marker-list"}`}>
                {block.items.map((item, i) => <li key={i}>{renderInline(item)}</li>)}
              </ListTag>
            );
          }
        }
      })}
    </div>
  );
}
