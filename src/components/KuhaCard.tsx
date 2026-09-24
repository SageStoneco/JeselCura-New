import Image from "next/image";
import Link from "next/link";
import { kuha } from "@/content/kuha";
import { cn } from "@/lib/utils";

/**
 * Featured card for the Kuha founder case study. Spans the full row of the
 * two-column case study grids on the homepage and /case-studies.
 */
export function KuhaCard({ className, headingLevel = "h3" }: { className?: string; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <article className={cn("surface grid gap-6 border-l-[3px] border-l-coral p-7 md:col-span-2 lg:grid-cols-[1.15fr_0.85fr] lg:items-start", className)}>
      <div>
        <div className="mb-4 flex items-center gap-3">
          <Image src={kuha.logo.src} alt={kuha.logo.alt} width={kuha.logo.width} height={kuha.logo.height} sizes="48px" className="size-12 rounded-[12px]" />
          <p className="eyebrow">{kuha.category}</p>
        </div>
        <Heading className="type-case-title mt-3">{kuha.title}</Heading>
        <p className="type-card-body mt-4 text-muted">{kuha.cardSummary}</p>
        <Link href={kuha.path} className="mt-6 inline-flex font-extrabold text-plum underline decoration-coral/55 decoration-2 underline-offset-4 hover:text-coral-deep">
          Read the Kuha case study
        </Link>
      </div>
      <dl className="grid gap-3 rounded-[12px] bg-lavender/60 p-5">
        {kuha.facts.slice(0, 3).map((fact) => (
          <div key={fact.label}>
            <dt className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted">{fact.label}</dt>
            <dd className="type-card-body mt-1 font-semibold text-plum">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
