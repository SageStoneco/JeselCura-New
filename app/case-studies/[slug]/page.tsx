import { notFound } from "next/navigation";
import Link from "next/link";
import { CTA } from "@/components/CTA";
import { JsonLd } from "@/components/JsonLd";
import { ReadProgress } from "@/components/ReadProgress";
import { caseStudies, getCaseStudy } from "@/content/case-studies";
import { createMetadata } from "@/lib/metadata";
import { GlancePanel, PageHero } from "@/components/PageHero";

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
      <JsonLd variant="article" title={study.title} description={study.metadataDescription ?? study.excerpt} breadcrumbs={[{ name: "Home", path: "/" }, { name: "Case Studies", path: "/case-studies" }, { name: study.title, path: `/case-studies/${study.slug}` }]} />
      <PageHero
        back={{ href: "/case-studies", label: "All case studies" }}
        eyebrow={study.category}
        title={study.title}
        lede={<p>{study.excerpt}</p>}
        note="Client names and figures are anonymized by agreement."
        aside={<GlancePanel label="Results snapshot" items={study.resultSnapshot.map((item) => ({ title: item }))} />}
      />
      <section className="section">
        <div className="container-shell grid gap-6 lg:grid-cols-2">
          {study.metrics?.length ? (
            <article className="surface p-6 lg:col-span-2" aria-labelledby="metrics-title">
              <h2 id="metrics-title" className="type-card-title">Before and after</h2>
              <dl className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {study.metrics.map((m) => (
                  <div key={m.label} className="rounded-[12px] bg-lavender/55 p-5">
                    <dt className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted">{m.label}</dt>
                    <dd className="mt-2 flex flex-wrap items-baseline gap-x-2 font-heading text-2xl text-plum tabular-nums">
                      <span className="text-muted line-through decoration-coral/60">{m.before}</span>
                      <span aria-hidden className="text-coral-deep">&rarr;</span>
                      <span className="sr-only">to</span>
                      <span>{m.after}</span>
                    </dd>
                    {m.note ? <p className="type-fine mt-2 text-muted">{m.note}</p> : null}
                  </div>
                ))}
              </dl>
            </article>
          ) : null}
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
