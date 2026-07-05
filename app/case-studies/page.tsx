import Link from "next/link";
import { CTA } from "@/components/CTA";
import { JsonLd } from "@/components/JsonLd";
import { caseStudies } from "@/content/case-studies";
import { pageMetadata } from "@/content/site";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(pageMetadata.caseStudies);

export default function CaseStudiesPage() {
  return (
    <>
      <JsonLd variant="caseStudies" path="/case-studies" />
      <section className="section section-soft">
        <div className="container-shell max-w-4xl text-center">
          <p className="eyebrow">Case studies</p>
          <h1 className="mt-4 text-5xl md:text-6xl">Customer Success &amp; Operations Case Studies</h1>
          <p className="mt-5 text-lg leading-8 text-charcoal/70">
            Privacy-safe examples showing how clearer onboarding, support operations, SOPs, CRM workflows, and customer communication can help lean teams reduce friction.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container-shell grid gap-5 md:grid-cols-2">
          {caseStudies.map((study) => (
            <article key={study.slug} className="surface p-6">
              <p className="eyebrow">{study.category}</p>
              <h2 className="mt-3 text-3xl">{study.title}</h2>
              <p className="mt-4 text-sm leading-7 text-charcoal/68"><strong>Problem:</strong> {study.problem}</p>
              <p className="mt-3 text-sm leading-7 text-charcoal/68"><strong>What changed:</strong> {study.changed[0]}</p>
              <p className="mt-3 text-sm leading-7 text-charcoal/68"><strong>Outcome:</strong> {study.outcome}</p>
              <p className="mt-3 text-sm leading-7 text-charcoal/68"><strong>Teams can learn:</strong> {study.learnings[0]}</p>
              <Link href={`/case-studies/${study.slug}`} className="button button-secondary mt-6">
                Read case study
              </Link>
            </article>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
