import Link from "next/link";
import type { ServicePage } from "@/content/services";

export function ServiceCard({ service }: { service: ServicePage }) {
  return (
    <article className="surface group flex h-full flex-col p-6 transition duration-200 hover:-translate-y-1 hover:border-sage hover:shadow-[0_28px_80px_rgba(41,43,37,0.12)]">
      <p className="eyebrow">{service.eyebrow}</p>
      <h3 className="mt-4 text-2xl text-charcoal">{service.shortTitle}</h3>
      <p className="mt-3 flex-1 text-sm leading-7 text-charcoal/68">{service.summary}</p>
      <p className="mt-5 text-sm font-semibold text-charcoal/78">{service.bestFor}</p>
      <Link href={`/${service.slug}`} className="mt-6 inline-flex font-bold text-charcoal group-hover:text-sage">
        View service
      </Link>
    </article>
  );
}
