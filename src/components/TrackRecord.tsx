import Link from "next/link";
import { Eyebrow } from "@/components/Eyebrow";
import { experience, outcomeMetrics } from "@/content/site";

/**
 * Real, checkable credibility that was previously only reachable from the
 * footer. Rendered as a ruled timeline rather than another card grid, so the
 * page gets a change of rhythm as well as the proof.
 *
 * `outcomeMetrics` is the slot for engagement figures. It ships empty: the
 * brand guardrail is "pair a number with a story", and inventing the numbers
 * would break the thing it is meant to support. Populate it and the row appears.
 */
export function TrackRecord() {
  const years = new Date().getFullYear() - 2020;

  return (
    <section className="section">
      <div className="container-shell">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <Eyebrow>Track record</Eyebrow>
            <h2 className="type-section-title mt-3">
              {years}+ years running operations, not advising from outside them
            </h2>
            <p className="type-body-lg mt-5 text-muted">
              Every system on this site came out of owning the work: customer success, ecommerce
              operations, property operations, and remote team leadership.
            </p>
            <Link href="/experience" className="prose-link type-card-body tap-target mt-5">
              See the full experience
            </Link>
          </div>

          <ol className="rule-draw grid">
            {experience.map((role) => (
              <li
                key={`${role.company}-${role.period}`}
                className="grid gap-1 border-t border-[var(--border)] py-5 sm:grid-cols-[9.5rem_1fr] sm:gap-6"
              >
                <p className="font-mono text-[0.78rem] font-medium uppercase tracking-[0.1em] text-teal-deep tabular-nums">
                  {role.period}
                </p>
                <div>
                  <h3 className="type-card-title-sm">
                    {role.role}
                    <span className="text-muted"> · {role.company}</span>
                  </h3>
                  <p className="type-card-body mt-2 text-muted">{role.scope}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {outcomeMetrics.length > 0 && (
          <dl className="mt-12 grid gap-5 border-t border-[var(--border)] pt-10 sm:grid-cols-2 lg:grid-cols-3">
            {outcomeMetrics.map((metric) => (
              <div key={metric.label}>
                <dt className="font-mono text-[0.78rem] font-medium uppercase tracking-[0.12em] text-muted">
                  {metric.label}
                </dt>
                <dd className="mt-2">
                  <span className="font-mono text-3xl font-semibold tabular-nums text-teal-deep">{metric.value}</span>
                  <span className="type-card-body mt-2 block text-muted">{metric.story}</span>
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
