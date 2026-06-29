import { Link, useParams } from "react-router";
import { ArrowLeft, ArrowRight, Check, Target, Wrench } from "lucide-react";
import { caseStudies } from "../data/site";
import { Button } from "../components/ui/button";
import { Container } from "../components/common/container";
import { Reveal } from "../components/common/reveal";
import { CaseStudyCard } from "../components/cards/case-study-card";
import { CtaBanner } from "../components/common/cta-banner";
import { NotFound } from "./not-found";
import { useSeo } from "../lib/seo";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function CaseStudyPage() {
  const { slug } = useParams();
  const study = caseStudies.find((s) => s.slug === slug);

  useSeo({
    title: study ? (study.slug === "saas-onboarding-workflow-case-study" ? "SaaS Onboarding Workflow Case Study" : study.slug === "shopify-support-operations-case-study" ? "Shopify Support Operations Case Study" : study.slug === "service-business-operations" ? "Service Business Operations Case Study | Customer Success & Onboarding Improvements" : `${study.title} — Case Study | Jesel Cura`) : "Case study not found | Jesel Cura",
    description: study?.slug === "service-business-operations" ? "Service business operations case study highlighting onboarding systems, process documentation, and workflow improvements." : study?.excerpt ?? "Operations and customer success case studies from Jesel Cura.",
    path: study ? `/case-studies/${study.slug}` : undefined,
    image: study?.image,
    noindex: !study,
  });

  if (!study) return <NotFound />;

  const others = caseStudies.filter((s) => s.slug !== study.slug).slice(0, 3);

  return (
    <>
      <section className="border-b border-border bg-[#efeadf] pt-12 pb-12 md:pt-16">
        <Container className="max-w-4xl">
          <Link
            to="/case-studies"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            All case studies
          </Link>
          <div className="mt-6 flex items-center gap-3">
            <span className="h-px w-8 bg-[var(--gold)]" />
            <span className="eyebrow text-[var(--gold)]">{study.category}</span>
          </div>
          <h1 className="mt-3 text-balance">{study.slug === "service-business-operations" ? "Service Business Operations — Case Study" : study.title}</h1>
        </Container>
      </section>

      <Container className="max-w-4xl py-12 md:py-16">
        <div className="overflow-hidden rounded-2xl border border-border bg-secondary">
          <ImageWithFallback
            src={study.image}
            alt={`Project preview for ${study.title}`}
            className="aspect-[16/8] w-full object-cover"
          />
        </div>

        {/* challenge */}
        <Reveal>
          <div className="mt-12">
            <h2>{study.slug === "service-business-operations" ? "Challenges" : "The challenge"}</h2>
            <p className="mt-4 text-[1.0625rem] leading-[1.8] text-foreground/85">{study.challenge}</p>
          </div>
        </Reveal>

        {/* scope + outcomes */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl border border-border bg-card p-7">
              <div className="mb-4 flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-[var(--secondary)] text-[var(--accent)]">
                  <Wrench className="size-5" />
                </span>
                <h3 className="text-xl">Approach and solution</h3>
              </div>
              <ul className="space-y-3">
                {study.scope.map((s) => (
                  <li key={s} className="flex items-start gap-2 text-sm leading-relaxed text-foreground/80">
                    <Check className="mt-0.5 size-4 shrink-0 text-[var(--accent)]" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="h-full rounded-2xl border border-border bg-[var(--primary)] p-7 text-[var(--primary-foreground)]">
              <div className="mb-4 flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-[var(--primary-foreground)]/10 text-[var(--accent)]">
                  <Target className="size-5" />
                </span>
                <h3 className="text-xl text-[var(--primary-foreground)]">Results</h3>
              </div>
              <ul className="space-y-3">
                {study.outcomes.map((o) => (
                  <li key={o} className="flex items-start gap-2 text-sm leading-relaxed text-[var(--primary-foreground)]/80">
                    <Check className="mt-0.5 size-4 shrink-0 text-[var(--accent)]" />
                    {o}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <div className="mt-12 rounded-2xl border border-border bg-card p-7">
            <h2>{study.slug === "service-business-operations" ? "Client & context" : "Detailed case study template"}</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div>
                <h3>Client context</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">[Client type] in [Industry] with a lean team managing [Workflow improved].</p>
                <h3 className="mt-5">What I audited or reviewed</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Customer journey, support queue, onboarding steps, SOPs, CRM fields, handoffs, communication templates, reporting, and [Tool used].</p>
                <h3 className="mt-5">Deliverables</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Workflow map, SOP outline, checklist, templates, ownership notes, before-and-after summary, and placeholder results section for [Measurable result].</p>
              </div>
              <div>
                <h3>Before and after</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Before: [Problem], scattered follow-up, unclear ownership, and inconsistent customer communication. After: clearer statuses, documented next steps, defined owners, and reusable customer-facing templates.</p>
                <h3 className="mt-5">Results</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Add only verified outcomes here: [Measurable result], [Client quote], approved screenshots, anonymized workflow diagrams, or real examples.</p>
                <h3 className="mt-5">Lessons</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Internal links to fractional customer success consulting, Shopify operations support, operations audits, case studies, and contact.</p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-8 rounded-2xl border border-border bg-[#efeadf] p-7">
            <h2>FAQ</h2>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground">
              <p><strong>Can this be adapted to my tools?</strong> Yes. Replace [Tool used] with your CRM, helpdesk, project management, ecommerce, or documentation system.</p>
              <p><strong>Can you use anonymized proof?</strong> Yes. Screenshots, workflow diagrams, and examples should be anonymized and approved before publishing.</p>
              <p><strong>What should go in the results section?</strong> Use only verified outcomes such as [Measurable result], reduced manual work, clearer ownership, or approved qualitative feedback.</p>
              <p><strong>What is the primary CTA?</strong> Book a discovery call. The secondary CTA is to start with an operations audit.</p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 flex flex-wrap justify-center gap-3 text-center">
          <Button asChild size="lg" className="rounded-full px-7">
            <Link to="/contact">
              Book a discovery call
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="rounded-full bg-transparent px-7">
            <Link to="/operations-audit">Start with an operations audit</Link>
          </Button>
        </div>
      </Container>

      {/* other case studies */}
      <section className="bg-[#efeadf] py-16 md:py-20">
        <Container>
          <h2 className="mb-10">More impact stories</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {others.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.08}>
                <CaseStudyCard study={s} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaBanner />
    </>
  );
}
