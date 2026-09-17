import Link from "next/link";
import type { ServicePage } from "@/content/services";

export function ServiceCard({ service }: { service: ServicePage }) {
  return (
    <article className="surface group flex h-full min-h-[330px] flex-col p-7 transition duration-200 hover:-translate-y-1 hover:border-coral hover:shadow-[0_32px_88px_rgba(31,16,51,0.14)]">
      <p className="type-fine inline-flex w-fit rounded-[999px] bg-lavender px-3 py-1 font-semibold text-plum">{service.eyebrow}</p>
      <h3 className="type-card-title mt-5 text-plum">{service.shortTitle}</h3>
      <p className="type-card-body mt-4 flex-1 text-muted">{service.summary}</p>
      <p className="mt-5 border-t border-[var(--border)] pt-4">
        <span className="font-mono text-[var(--text-label)] font-semibold uppercase tracking-[0.14em] text-coral-deep">Best for</span>
        <span className="type-fine mt-1 block font-medium text-muted">{service.bestFor}</span>
      </p>
      <Link href={`/${service.slug}`} className="mt-7 inline-flex font-bold text-plum underline decoration-coral/55 decoration-2 underline-offset-4 group-hover:text-coral-deep">
        View service →
      </Link>
    </article>
  );
}
