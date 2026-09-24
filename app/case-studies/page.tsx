import Link from "next/link";
import { CTA } from "@/components/CTA";
import { JsonLd } from "@/components/JsonLd";
import { KuhaCard } from "@/components/KuhaCard";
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
          <h1 className="type-page-title mt-4">Customer Success &amp; Operations Case Studies</h1>
          <p className="type-body-lg mt-5 text-muted">
            Privacy-safe examples showing how clearer onboarding, support operations, SOPs, CRM workflows, and customer communication can help lean teams reduce friction.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="stagger container-shell grid gap-5 md:grid-cols-2">
          <KuhaCard headingLevel="h2" className="p-6" />
          {caseStudies.map((study) => (
            <article key={study.slug} className="surface lift group p-6">
              <p className="eyebrow">{study.category}</p>
              <h2 className="type-case-title mt-3">{study.title}</h2>
              <p className="type-card-body mt-4 text-muted"><strong>Problem:</strong> {study.problem}</p>
              <p className="type-card-body mt-3 text-muted"><strong>What changed:</strong> {study.changed[0]}</p>
              <p className="type-card-body mt-3 text-muted"><strong>Outcome:</strong> {study.outcome}</p>
              <p className="type-card-body mt-3 text-muted"><strong>Teams can learn:</strong> {study.learnings[0]}</p>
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
