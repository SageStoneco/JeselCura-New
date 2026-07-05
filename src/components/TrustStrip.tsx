import { trustPoints } from "@/content/site";

export function TrustStrip() {
  return (
    <section className="border-b border-[var(--border)] bg-charcoal text-ivory">
      <div className="container-shell grid gap-3 py-5 text-sm font-bold sm:grid-cols-2 lg:grid-cols-5">
        {trustPoints.map((point) => (
          <div key={point} className="rounded-[12px] border border-ivory/12 bg-ivory/[0.06] px-4 py-3 text-ivory/86">
            {point}
          </div>
        ))}
      </div>
    </section>
  );
}
