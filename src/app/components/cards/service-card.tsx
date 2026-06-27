import { Link } from "react-router";
import { ArrowUpRight, Check } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Service } from "../../data/site";

export function ServiceCard({ service, icon: Icon }: { service: Service; icon: LucideIcon }) {
  return (
    <Link
      to="/expertise"
      className="group relative flex h-full flex-col rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/40 hover:shadow-[0_24px_60px_-30px_rgba(45,45,45,0.4)]"
    >
      <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-[var(--secondary)] text-[var(--accent)] transition-colors duration-300 group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-foreground)]">
        <Icon className="size-6" />
      </div>
      <h3 className="pr-6">{service.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{service.summary}</p>
      <ul className="mt-5 space-y-2">
        {service.bullets.slice(0, 4).map((b) => (
          <li key={b} className="flex items-start gap-2 text-sm text-foreground/80">
            <Check className="mt-0.5 size-4 shrink-0 text-[var(--accent)]" />
            {b}
          </li>
        ))}
      </ul>
      <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-foreground">
        Learn more
        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </Link>
  );
}
