import { credibility } from "@/content/site";

export function TrustStrip() {
  return (
    <section className="border-b border-[var(--border)] bg-cream/70">
      <div className="container-shell flex flex-col gap-4 py-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="text-sm font-semibold uppercase tracking-wide text-charcoal/55">
            {credibility.industriesLead}
          </span>
          {credibility.industries.map((item) => (
            <span
              key={item}
              className="rounded-full border border-[var(--border)] bg-ivory px-3 py-1 text-sm font-semibold text-charcoal/80"
            >
              {item}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
          <span className="font-semibold text-charcoal/55">{credibility.toolsLead}:</span>
          {credibility.tools.map((tool, index) => (
            <span key={tool} className="font-bold text-sage">
              {tool}
              {index < credibility.tools.length - 1 && <span className="text-charcoal/30"> ·</span>}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
