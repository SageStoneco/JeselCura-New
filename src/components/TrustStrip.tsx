import { credibility } from "@/content/site";

export function TrustStrip() {
  return (
    <section className="border-b border-[var(--border)] bg-lavender/40">
      <div className="container-shell flex flex-col gap-4 py-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="font-mono text-[var(--text-label)] font-medium uppercase tracking-[0.14em] text-muted">
            {credibility.industriesLead}
          </span>
          {credibility.industries.map((item) => (
            <span
              key={item}
              className="rounded-full border border-[var(--border)] bg-cloud px-3 py-1 text-sm font-semibold text-plum"
            >
              {item}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
          <span className="font-mono text-[var(--text-label)] font-medium uppercase tracking-[0.14em] text-muted">{credibility.toolsLead}:</span>
          {credibility.tools.map((tool, index) => (
            <span key={tool} className="font-semibold text-plum">
              {tool}
              {index < credibility.tools.length - 1 && <span className="text-coral"> ·</span>}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
