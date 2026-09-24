import { notFound } from "next/navigation";
import Link from "next/link";
import { CTA } from "@/components/CTA";
import { JsonLd } from "@/components/JsonLd";
import { ReadProgress } from "@/components/ReadProgress";
import { caseStudies, getCaseStudy } from "@/content/case-studies";
import { createMetadata } from "@/lib/metadata";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return createMetadata({
    title: `${study.title} | Jesel Cura`,
    description: study.metadataDescription ?? study.excerpt,
    path: `/case-studies/${study.slug}`,
  });
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  return (
    <>
      <ReadProgress />
      <JsonLd variant="breadcrumb" breadcrumbs={[{ name: "Home", path: "/" }, { name: "Case Studies", path: "/case-studies" }, { name: study.title, path: `/case-studies/${study.slug}` }]} />
      <section className="section section-soft">
        <div className="container-shell max-w-4xl">
          <Link href="/case-studies" className="type-fine font-bold text-muted hover:text-plum">All case studies</Link>
          <p className="eyebrow mt-8">{study.category}</p>
          <h1 className="type-page-title mt-4">{study.title}</h1>
          <p className="type-body-lg mt-5 text-muted">{study.excerpt}</p>
          <p className="type-fine mt-4 font-semibold text-muted">Client names and figures are anonymized by agreement.</p>
        </div>
      </section>
      <section className="section">
        <div className="container-shell grid gap-6 lg:grid-cols-2">
          <article className="surface border-gold/45 bg-lavender/45 p-6 lg:col-span-2">
            <p className="eyebrow">Results Snapshot</p>
            <ul className="mt-5 grid gap-3 md:grid-cols-3">
              {study.resultSnapshot.map((item) => (
                <li key={item} className="surface type-card-body bg-cloud p-4 font-semibold text-plum">{item}</li>
              ))}
            </ul>
          </article>
          <article className="surface p-6"><h2 className="type-card-title">Context</h2><p className="type-card-body mt-4 text-muted">{study.context}</p></article>
          <article className="surface p-6"><h2 className="type-card-title">Operational challenge</h2><p className="type-card-body mt-4 text-muted">{study.problem}</p></article>
          <article className="surface p-6"><h2 className="type-card-title">Lessons for similar teams</h2><ul className="marker-list type-card-body mt-4 grid gap-3 text-muted">{study.learnings.map((item) => <li key={item}>{item}</li>)}</ul></article>
          <article className="surface p-6"><h2 className="type-card-title">What was changed</h2><ul className="marker-list type-card-body mt-4 grid gap-3 text-muted">{study.changed.map((item) => <li key={item}>{item}</li>)}</ul></article>
          <article className="surface p-6"><h2 className="type-card-title">Deliverables</h2><ul className="marker-list type-card-body mt-4 grid gap-3 text-muted">{study.deliverables.map((item) => <li key={item}>{item}</li>)}</ul></article>
          <article className="surface border-teal/40 bg-teal/[0.07] p-6"><h2 className="type-card-title">Outcome</h2><p className="type-card-body mt-4 text-muted">{study.outcome}</p></article>
          <article className="surface p-6 lg:col-span-2"><h2 className="type-card-title">Related service and next step</h2><div className="mt-5 flex flex-wrap gap-3">{study.relatedLinks.map((link) => <Link key={link.href} href={link.href} className="button button-secondary">{link.label}</Link>)}<Link href="/operations-audit" className="button button-secondary">Start with a customer success operations audit</Link></div></article>
        </div>
      </section>
      <CTA title="Discuss a Similar Workflow Challenge" description="Review a customer onboarding, support operations, SOP, CRM, or handoff problem and identify the most practical next step." />
    </>
  );
}
