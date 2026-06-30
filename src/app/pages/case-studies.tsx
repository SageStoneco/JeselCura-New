import { Link } from "react-router";
import { caseStudies, seo } from "../data/site";
import { useSeo } from "../lib/seo";
import { Button } from "../components/ui/button";
import { Container, Section } from "../components/common/container";
import { PageHero } from "../components/common/page-hero";
import { CtaBanner } from "../components/common/cta-banner";
import { JsonLd } from "../components/common/json-ld";

const filters = [
  "SaaS customer success",
  "Shopify ecommerce operations support",
  "Customer onboarding",
  "Support operations",
  "SOP development",
  "CRM workflows",
  "Customer retention",
  "Ecommerce customer experience",
];

export function CaseStudies() {
  useSeo(seo.caseStudies);
  return (
    <>
      <JsonLd variant="caseStudies" breadcrumbs={[{ name: "Case Studies", path: "/case-studies" }]} />
      <PageHero
        eyebrow="Case studies"
        title="Customer Success & Operations Case Studies"
        description="Proof-focused examples and templates showing how clearer onboarding, support operations, SOPs, CRM workflows, and customer communication can help lean SaaS and Shopify teams reduce friction. Placeholder case studies are clearly marked and ready for real client details."
      />

      <Section>
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-lg leading-relaxed text-muted-foreground">
              This library is designed to show the types of operational problems I help solve: messy SaaS onboarding, reactive Shopify support, missing SOPs, unclear CRM stages, scattered handoffs, and retention workflows that need more structure.
            </p>
          </div>

          <div className="mt-10 rounded-3xl border border-border bg-[#efeadf] p-6 md:p-8">
            <h2 className="text-2xl">Suggested filters</h2>
            <div className="mt-5 flex flex-wrap gap-3">
              {filters.map((filter) => (
                <span key={filter} className="rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground/80">
                  {filter}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {caseStudies.map((study) => (
              <article key={study.slug} className="flex h-full flex-col rounded-3xl border border-border bg-card p-8">
                <p className="eyebrow text-[var(--gold)]">{study.category}</p>
                <h2 className="mt-3 text-2xl">{study.title}</h2>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">{study.excerpt}</p>
                <div className="mt-6">
                  <h3 className="text-base">What the work covers</h3>
                  <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                    {study.scope.slice(0, 3).map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Button asChild className="rounded-full">
                    <Link to={`/case-studies/${study.slug}`}>Read the {study.category.toLowerCase()} case study</Link>
                  </Button>
                  <Button asChild variant="outline" className="rounded-full bg-transparent">
                    <Link to="/operations-audit">Start with a customer success operations audit</Link>
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-[#efeadf]">
        <Container className="max-w-4xl text-center">
          <h2>Trust-building proof to add before publishing client stories</h2>
          <p className="mt-4 text-muted-foreground">
            Add anonymized screenshots, workflow diagrams, before-and-after SOP excerpts, approved client quotes, tool stacks, stakeholder roles, and verified results only when they are real and approved. Do not add fake client names, fake metrics, or unsupported claims.
          </p>
        </Container>
      </Section>

      <Section><Container><div className="rounded-3xl border border-border bg-card p-8"><h2>Explore related services</h2><p className="mt-4 text-muted-foreground">If these examples match what your team is dealing with, compare <Link to="/services" className="font-medium text-foreground underline underline-offset-4">customer success and operations services</Link>, <Link to="/fractional-customer-success-consultant" className="font-medium text-foreground underline underline-offset-4">SaaS customer success consulting</Link>, <Link to="/shopify-ecommerce-operations-support" className="font-medium text-foreground underline underline-offset-4">Shopify ecommerce operations support</Link>, or a <Link to="/operations-audit" className="font-medium text-foreground underline underline-offset-4">customer success operations audit</Link>. You can also <Link to="/contact" className="font-medium text-foreground underline underline-offset-4">discuss a similar project</Link>.</p></div></Container></Section>

      <CtaBanner
        title="Want your onboarding or support workflow to become the next proof page?"
        description="Book a discovery call to review your SaaS customer success, Shopify operations, SOP, CRM, or customer retention workflow."
      />
    </>
  );
}
