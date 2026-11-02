"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { BookCall } from "@/components/BookCall";
import { trackEvent } from "@/lib/analytics";

/**
 * Customer Ops Health Check. Ten statements drawn from the audit's "signs you
 * may need an audit" list, phrased as the healthy version so a higher score is
 * better. Scoring runs in the browser; nothing is sent anywhere except one
 * anonymous analytics event with the band.
 */
type Area = { id: string; name: string; service: { label: string; href: string } };

const AREAS: Area[] = [
  { id: "onboarding", name: "Onboarding", service: { label: "Onboarding workflow cleanup", href: "/customer-onboarding-workflows" } },
  { id: "support", name: "Support & escalations", service: { label: "Support operations consulting", href: "/support-operations-consulting" } },
  { id: "sops", name: "SOPs & documentation", service: { label: "SOP consulting", href: "/sop-consulting" } },
  { id: "crm", name: "CRM & visibility", service: { label: "CRM workflow cleanup", href: "/crm-workflow-cleanup" } },
  { id: "ownership", name: "Ownership & rhythm", service: { label: "Fractional customer success & operations", href: "/fractional-customer-success-manager" } },
];

const STATEMENTS: { id: string; area: string; text: string }[] = [
  { id: "q1", area: "onboarding", text: "Every new customer follows the same onboarding steps, and nobody relies on memory or personal reminders to move them along." },
  { id: "q2", area: "onboarding", text: "The team agrees on what “activated” or “first value” means and can see which customers have not reached it." },
  { id: "q3", area: "support", text: "Every support escalation type has a named owner and a known response path." },
  { id: "q4", area: "support", text: "Routine issues get resolved without the founder stepping in." },
  { id: "q5", area: "sops", text: "SOPs exist for the recurring work, match how the team works today, and are easy to find." },
  { id: "q6", area: "sops", text: "A new team member could handle a common customer request using the docs alone." },
  { id: "q7", area: "crm", text: "CRM records are complete enough that the team trusts what they say." },
  { id: "q8", area: "crm", text: "Follow-ups and renewals are tracked in the main system, not in side spreadsheets, DMs, or inboxes." },
  { id: "q9", area: "ownership", text: "Handoffs between sales, onboarding, and support keep their context, whoever is doing them." },
  { id: "q10", area: "ownership", text: "You can spot an at-risk customer before they complain or churn." },
];

const OPTIONS = [
  { value: 0, label: "Not true" },
  { value: 1, label: "Partly" },
  { value: 2, label: "True" },
] as const;

const MAX = STATEMENTS.length * 2;

function band(score: number) {
  if (score >= 16) return { id: "solid", title: "Solid foundations", body: "Most of the customer operation runs on systems rather than people's memory. The gains now come from tightening the one or two weak spots below before they grow with the team." };
  if (score >= 9) return { id: "patchy", title: "Working, but held together by people", body: "Parts of the operation are systematic and parts depend on whoever happens to remember. This is usually the point where growth starts showing up as missed follow-ups and founder escalations." };
  return { id: "fragile", title: "Running on memory and effort", body: "Much of the customer work depends on individual effort and the founder's attention. A short diagnostic usually pays for itself here, because it shows which two or three fixes remove the most friction first." };
}

export function HealthCheck() {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const answered = Object.keys(answers).length;
  const complete = answered === STATEMENTS.length;

  const result = useMemo(() => {
    const score = STATEMENTS.reduce((sum, s) => sum + (answers[s.id] ?? 0), 0);
    const byArea = AREAS.map((area) => {
      const items = STATEMENTS.filter((s) => s.area === area.id);
      const got = items.reduce((sum, s) => sum + (answers[s.id] ?? 0), 0);
      return { area, got, max: items.length * 2 };
    });
    const weakest = [...byArea].sort((a, b) => a.got / a.max - b.got / b.max)[0];
    return { score, byArea, weakest, band: band(score) };
  }, [answers]);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!complete) return;
    setSubmitted(true);
    trackEvent("health_check_complete", { band: result.band.id, score: result.score, weakest: result.weakest.area.id });
    requestAnimationFrame(() => document.getElementById("health-result")?.focus());
  }

  return (
    <div className="grid gap-10">
      <form onSubmit={submit} className="grid gap-5" aria-describedby="hc-progress">
        {STATEMENTS.map((statement, index) => {
          const area = AREAS.find((a) => a.id === statement.area)!;
          return (
            <fieldset key={statement.id} className="surface grid gap-4 p-5 sm:p-6">
              <legend className="sr-only">Statement {index + 1}</legend>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-teal-deep">
                {String(index + 1).padStart(2, "0")} · {area.name}
              </p>
              <p className="type-card-body font-semibold text-plum">{statement.text}</p>
              <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label={`How true is statement ${index + 1} today?`}>
                {OPTIONS.map((option) => {
                  const id = `${statement.id}-${option.value}`;
                  const checked = answers[statement.id] === option.value;
                  return (
                    <label
                      key={option.value}
                      htmlFor={id}
                      className={`flex min-h-12 cursor-pointer items-center justify-center rounded-[12px] border px-3 py-2 text-center text-sm font-semibold transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-plum ${
                        checked ? "border-plum bg-plum text-cloud" : "border-[var(--border)] bg-white text-plum hover:border-plum/60"
                      }`}
                    >
                      <input
                        id={id}
                        type="radio"
                        name={statement.id}
                        value={option.value}
                        checked={checked}
                        onChange={() => {
                          setAnswers((prev) => ({ ...prev, [statement.id]: option.value }));
                          setSubmitted(false);
                        }}
                        className="sr-only"
                      />
                      {option.label}
                    </label>
                  );
                })}
              </div>
            </fieldset>
          );
        })}

        <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
          <button type="submit" className="button button-primary" disabled={!complete}>
            See my result
          </button>
          <p id="hc-progress" className="type-fine font-semibold text-muted" aria-live="polite">
            {complete ? "All 10 answered." : `${answered} of ${STATEMENTS.length} answered.`}
          </p>
        </div>
      </form>

      {submitted ? (
        <section
          id="health-result"
          tabIndex={-1}
          aria-labelledby="hc-result-title"
          className="on-plum grid gap-8 rounded-[26px] bg-plum p-7 text-cloud outline-none sm:p-10"
        >
          <div className="grid gap-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-gold">Your result</p>
            <p className="font-heading text-6xl font-extrabold leading-none text-cloud tabular-nums">
              {result.score}
              <span className="text-2xl text-lavender">/{MAX}</span>
            </p>
            <h2 id="hc-result-title" className="type-section-title text-cloud">{result.band.title}</h2>
            <p className="type-body-lg max-w-2xl text-lavender">{result.band.body}</p>
          </div>

          <dl className="grid gap-3">
            {result.byArea.map(({ area, got, max }) => (
              <div key={area.id} className="grid grid-cols-[minmax(0,10rem)_1fr_auto] items-center gap-3">
                <dt className="text-sm font-semibold text-cloud">{area.name}</dt>
                <dd className="h-2.5 overflow-hidden rounded-full bg-white/15" aria-hidden>
                  <span
                    className={`block h-full rounded-full ${area.id === result.weakest.area.id ? "bg-coral" : "bg-teal"}`}
                    style={{ width: `${(got / max) * 100}%` }}
                  />
                </dd>
                <dd className="font-mono text-sm tabular-nums text-lavender">
                  {got}/{max}
                </dd>
              </div>
            ))}
          </dl>

          <div className="grid gap-4 border-t border-white/15 pt-6">
            <p className="type-card-body text-lavender">
              Weakest area: <strong className="text-cloud">{result.weakest.area.name}</strong>. The audit maps exactly where this breaks down and what to fix first; or go straight to{" "}
              <Link href={result.weakest.area.service.href} className="font-semibold text-cloud underline decoration-coral decoration-2 underline-offset-4 hover:text-gold">
                {result.weakest.area.service.label}
              </Link>
              .
            </p>
            <div className="flex flex-wrap gap-3">
              <BookCall location="health-check-result" variant="invert" label="Talk through my result" />
              <Link href="/operations-audit" className="button border border-white/30 text-cloud hover:bg-white/10">
                See the Operations Audit
              </Link>
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
