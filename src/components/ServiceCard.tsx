import Link from "next/link";
import type { ServicePage } from "@/content/services";

export function ServiceCard({ service }: { service: ServicePage }) {
  return (
    <article className="surface group flex h-full min-h-[330px] flex-col p-7 transition duration-200 hover:-translate-y-1 hover:border-sage hover:shadow-[0_32px_88px_rgba(41,43,37,0.14)]">
      <p className="inline-flex w-fit rounded-[999px] bg-sage-soft px-3 py-1 text-[var(--text-fine)] font-bold text-charcoal/76">{service.eyebrow}</p>
      <h3 className="type-card-title mt-5 text-charcoal">{service.shortTitle}</h3>
      <p className="type-card-body mt-4 flex-1 text-charcoal/72">{service.summary}</p>
      <p className="type-fine mt-5 font-bold text-charcoal/80">{service.bestFor}</p>
      <Link href={`/${service.slug}`} className="mt-7 inline-flex font-bold text-charcoal underline decoration-sage/45 decoration-2 underline-offset-4 group-hover:text-sage">
        View service
      </Link>
    </article>
  );
}
