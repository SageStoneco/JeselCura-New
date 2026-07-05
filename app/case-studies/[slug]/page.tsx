import { notFound } from "next/navigation";
import Link from "next/link";
import { CTA } from "@/components/CTA";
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
    description: study.excerpt,
    path: `/case-studies/${study.slug}`,
  });
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  return (
    <>
      <section className="section section-soft">
        <div className="container-shell max-w-4xl">
          <Link href="/case-studies" className="text-sm font-bold text-charcoal/70 hover:text-charcoal">All case studies</Link>
          <p className="eyebrow mt-8">{study.category}</p>
          <h1 className="mt-4 text-5xl md:text-6xl">{study.title}</h1>
          <p className="mt-5 text-lg leading-8 text-charcoal/70">{study.excerpt}</p>
        </div>
      </section>
      <section className="section">
        <div className="container-shell grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <article className="surface p-6">
            <p className="eyebrow">Operational problem</p>
            <p className="mt-4 text-lg leading-8 text-charcoal/76">{study.problem}</p>
          </article>
          <article className="surface p-6">
            <p className="eyebrow">What changed</p>
            <ul className="mt-4 grid gap-3 text-sm leading-7 text-charcoal/70">
              {study.changed.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>
          <article className="surface p-6 lg:col-span-2">
            <p className="eyebrow">Outcome or improvement area</p>
            <p className="mt-4 text-lg leading-8 text-charcoal/76">{study.outcome}</p>
          </article>
          <article className="surface p-6 lg:col-span-2">
            <p className="eyebrow">What teams can learn</p>
            <ul className="mt-4 grid gap-3 text-sm leading-7 text-charcoal/70 md:grid-cols-3">
              {study.learnings.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              {study.relatedLinks.map((link) => (
                <Link key={link.href} href={link.href} className="button button-secondary">
                  {link.label}
                </Link>
              ))}
            </div>
          </article>
        </div>
      </section>
      <CTA title="Want to clean up a similar workflow?" />
    </>
  );
}
