import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import type { CaseStudy } from "../../data/site";
import { ImageWithFallback } from "../figma/ImageWithFallback";

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <Link
      to={`/case-studies/${study.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_70px_-32px_rgba(45,45,45,0.45)]"
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-secondary">
        <ImageWithFallback
          src={study.image}
          alt={`Project preview for ${study.title}`}
          className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(45,45,45,0.55)] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <span className="absolute left-4 top-4 rounded-full bg-[var(--background)]/90 px-3 py-1 text-xs font-medium text-foreground backdrop-blur">
          {study.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-7">
        <h3 className="text-pretty">{study.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{study.excerpt}</p>
        <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors group-hover:text-[var(--accent)]">
          Read Case Study
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
