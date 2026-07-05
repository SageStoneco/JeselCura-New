import { trustPoints } from "@/content/site";

export function TrustStrip() {
  return (
    <section className="border-b border-[var(--border)] bg-charcoal text-ivory">
      <div className="container-shell grid gap-3 py-5 text-sm font-semibold sm:grid-cols-2 lg:grid-cols-5">
        {trustPoints.map((point) => (
          <div key={point} className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-[999px] bg-gold" />
            {point}
          </div>
        ))}
      </div>
    </section>
  );
}
