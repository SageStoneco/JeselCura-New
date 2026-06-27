import { Check } from "lucide-react";
import type { Experience } from "../../data/site";
import { Reveal } from "./reveal";

export function ExperienceTimeline({ items }: { items: Experience[] }) {
  return (
    <ol className="relative">
      <span className="absolute left-[7px] top-2 bottom-2 w-px bg-border md:left-[9px]" aria-hidden />
      {items.map((item, i) => (
        <li key={`${item.company}-${item.role}`} className="relative pl-10 pb-12 last:pb-0 md:pl-14">
          <span className="absolute left-0 top-1.5 flex size-4 items-center justify-center rounded-full border-2 border-[var(--accent)] bg-background md:size-5">
            <span className="size-1.5 rounded-full bg-[var(--accent)]" />
          </span>
          <Reveal delay={i * 0.05}>
            <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
              <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between">
                <h3 className="text-pretty">{item.role}</h3>
                <span className="text-sm text-muted-foreground">{item.period}</span>
              </div>
              <p className="mt-1 font-medium text-[var(--accent)]">{item.company}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.scope}</p>
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {item.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm text-foreground/80">
                    <Check className="mt-0.5 size-4 shrink-0 text-[var(--accent)]" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
