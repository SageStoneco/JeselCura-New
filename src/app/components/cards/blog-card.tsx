import { Link } from "react-router";
import type { BlogPost } from "../../data/site";
import { ImageWithFallback } from "../figma/ImageWithFallback";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_rgba(45,45,45,0.4)]"
    >
      <div className="aspect-[16/10] overflow-hidden bg-secondary">
        <ImageWithFallback
          src={post.image}
          alt={`Blog image for ${post.title}`}
          className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="rounded-full bg-[var(--secondary)] px-3 py-1 font-medium text-foreground/80">
            {post.category}
          </span>
          <span>{post.readTime}</span>
        </div>
        <h3 className="mt-4 text-pretty transition-colors group-hover:text-[var(--accent)]">{post.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
        <p className="mt-5 text-xs text-muted-foreground">{post.date}</p>
      </div>
    </Link>
  );
}
