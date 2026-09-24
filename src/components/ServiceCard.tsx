import Link from "next/link";
import { Icon } from "@/components/Icon";
import type { ServicePage } from "@/content/services";
import type { IconName } from "@/lib/icons";

const serviceIcons: Record<string, IconName> = {
  "fractional-customer-success-manager": "compass",
  "shopify-operations-support": "bag",
  "customer-onboarding-workflows": "flag",
  "sop-consulting": "clipboard",
};

export function ServiceCard({ service }: { service: ServicePage }) {
  return (
    <article className="surface lift group flex h-full min-h-[330px] flex-col p-7">
      <p className="type-fine inline-flex w-fit rounded-[999px] bg-lavender px-3 py-1 font-semibold text-plum">{service.eyebrow}</p>
      <h3 className="type-card-title mt-5 flex items-start gap-2.5 text-plum">
        {serviceIcons[service.slug] ? <Icon name={serviceIcons[service.slug]} className="mt-0.5 text-teal-deep" /> : null}
        {service.shortTitle}
      </h3>
      <p className="type-card-body mt-4 flex-1 text-muted">{service.summary}</p>
      <p className="mt-5 border-t border-[var(--border)] pt-4">
        <span className="font-mono text-[var(--text-label)] font-semibold uppercase tracking-[0.14em] text-coral-deep">Best for</span>
        <span className="type-fine mt-1 block font-medium text-muted">{service.bestFor}</span>
      </p>
      <Link href={`/${service.slug}`} className="arrow-link mt-7 inline-flex font-bold text-plum underline decoration-coral/55 decoration-2 underline-offset-4 group-hover:text-coral-deep">
        View service
      </Link>
    </article>
  );
}
