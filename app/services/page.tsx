import Link from "next/link";
import { FAQAccordion } from "@/components/FAQAccordion";
import { BookCall } from "@/components/BookCall";
import { JsonLd } from "@/components/JsonLd";
import { CTA } from "@/components/CTA";
import { ServiceCard } from "@/components/ServiceCard";
import { auditOffer, faqItems, pageMetadata } from "@/content/site";
import { primaryServices, services } from "@/content/services";
import { createMetadata } from "@/lib/metadata";
import { Emph, GlancePanel, PageHero } from "@/components/PageHero";

export const metadata = createMetadata(pageMetadata.services);

/**
 * The buying path. Nine service pages exist for search, but a buyer picks a
 * shape of engagement, not a page. These three are the shapes the work takes
 * (the contact form and FAQ already use the same terms).
 */
const engagements = [
  {
    name: "Operations Audit",
    href: "/operations-audit",
    what: "A diagnostic of onboarding, support, SOPs, CRM and handoffs.",
    bestWhen: "You know something is slowing customers down but not what to fix first.",
    youGet: "Workflow map, risk and priority matrix, 30/60/90-day roadmap.",
    length: auditOffer.duration ?? "Fixed scope, agreed before kickoff",
    cost: auditOffer.fee ? `${auditOffer.feeFrom ? "From " : ""}${auditOffer.fee}` : null,
  },
  {
    name: "Implementation sprint",
    href: "/customer-onboarding-workflows",
    what: "Hands-on build of the fixes: SOPs, CRM views, templates, routing.",
    bestWhen: "The problem is clear and the team needs it built and adopted.",
    youGet: "Working SOPs, CRM changes, templates and checklists in your tools.",
    length: "Scoped per project",
    cost: null,
  },
  {
    name: "Fractional retainer",
    href: "/fractional-customer-success-manager",
    what: "Ongoing senior CS and operations ownership, part-time.",
    bestWhen: "You need a leader for the customer side but not a full-time hire yet.",
    youGet: "Operating rhythms, reporting, escalation ownership, team coaching.",
    length: "Monthly, no long lock-in",
    cost: null,
  },
] as const;

export default function ServicesPage() {
  return (
    <>
      <JsonLd variant="services" path="/services" title={pageMetadata.services.title} />
      <PageHero
        eyebrow="Services"
        title={<>Customer Success &amp; <Emph>Operations Services</Emph></>}
        lede={<p>Practical support for lean SaaS, Shopify, ecommerce, and service teams that need calmer onboarding, support workflows, SOPs, ownership, and recurring operating rhythms.</p>}
        actions={
          <>
            <BookCall location="services-hero" />
            <Link href="/operations-audit" className="button button-secondary">Not sure? Start with an audit</Link>
          </>
        }
        aside={
          <GlancePanel
            label="How engagements usually run"
            items={engagements.map((e) => ({ title: e.name, body: e.bestWhen, href: e.href }))}
            footer={<p className="type-fine text-lavender">Start at any step. Most teams start with the audit.</p>}
          />
        }
      />
      <section className="section">
        <div className="container-shell">
          <p className="eyebrow">Primary services</p>
          <h2 className="type-section-title mt-3 max-w-3xl">Start with the customer operations bottleneck in front of you</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {primaryServices.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>
      <section className="section section-soft" aria-labelledby="compare-title">
        <div className="container-shell">
          <p className="eyebrow">Compare engagements</p>
          <h2 id="compare-title" className="type-section-title mt-3 max-w-3xl">Three ways to work together</h2>
          <div className="mt-8 overflow-x-auto rounded-[16px] border border-[var(--border)] bg-white">
            <table className="w-full min-w-[44rem] border-collapse text-left">
              <caption className="sr-only">Comparison of the audit, implementation sprint and fractional retainer</caption>
              <thead>
                <tr className="border-b border-[var(--border)]">
                  <th scope="col" className="w-40 p-5"><span className="sr-only">Detail</span></th>
                  {engagements.map((e) => (
                    <th key={e.name} scope="col" className="p-5 align-bottom">
                      <Link href={e.href} className="type-card-title-sm text-plum underline decoration-coral/55 decoration-2 underline-offset-4 hover:text-coral-deep">{e.name}</Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="type-card-body text-muted">
                {([
                  ["What it is", "what"],
                  ["Best when", "bestWhen"],
                  ["You get", "youGet"],
                  ["Length", "length"],
                ] as const).map(([label, key]) => (
                  <tr key={key} className="border-b border-[var(--border)] last:border-b-0">
                    <th scope="row" className="p-5 align-top font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted">{label}</th>
                    {engagements.map((e) => (
                      <td key={e.name} className="p-5 align-top">{e[key]}</td>
                    ))}
                  </tr>
                ))}
                {engagements.some((e) => e.cost) ? (
                  <tr>
                    <th scope="row" className="p-5 align-top font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted">Investment</th>
                    {engagements.map((e) => (
                      <td key={e.name} className="p-5 align-top font-semibold text-plum">{e.cost ?? "Quoted after the call"}</td>
                    ))}
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="section" aria-labelledby="focus-title">
        <div className="container-shell">
          <p className="eyebrow">Specialist focus areas</p>
          <h2 id="focus-title" className="type-section-title mt-3 max-w-3xl">Narrower problems, same three engagements</h2>
          <ul className="mt-8 grid gap-x-10 gap-y-6 md:grid-cols-2">
            {services.filter((service) => !service.priority).map((service) => (
              <li key={service.slug} className="border-t border-[var(--border)] pt-5">
                <Link href={`/${service.slug}`} className="arrow-link type-card-title-sm inline-flex text-plum underline decoration-coral/55 decoration-2 underline-offset-4 hover:text-coral-deep">
                  {service.shortTitle}
                </Link>
                <p className="type-card-body mt-2 text-muted">{service.bestFor}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="eyebrow">FAQ</p>
            <h2 className="type-section-title mt-3">Questions about how engagements work</h2>
          </div>
          <FAQAccordion items={faqItems.slice(0, 4)} />
        </div>
      </section>
      <CTA />
    </>
  );
}
