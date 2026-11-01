import Link from "next/link";
import { BookCall } from "@/components/BookCall";
import { CTA } from "@/components/CTA";
import { FAQAccordion } from "@/components/FAQAccordion";
import { JsonLd } from "@/components/JsonLd";
import { auditOffer, pageMetadata } from "@/content/site";
import { createMetadata } from "@/lib/metadata";
import { Emph, GlancePanel, PageHero } from "@/components/PageHero";

export const metadata = createMetadata(pageMetadata.operationsAudit);

const auditFaq = [
  { q: "What is included in the audit?", a: "The audit reviews onboarding, lifecycle stages, CRM visibility, support routing, escalation paths, handoffs, SOP quality, reporting routines, role ownership, tool gaps, and founder dependency, then turns the findings into prioritized recommendations." },
  {
    q: "How long does the audit take?",
    a: auditOffer.duration
      ? `The standard audit runs ${auditOffer.duration}, from kickoff to the roadmap handover. Larger teams with many tools or stakeholders may need longer, and that is agreed before work starts.`
      : "Most customer success operations audits are scoped as a focused diagnostic engagement. Timing depends on the number of workflows, tools, and stakeholders involved, and is confirmed after discovery.",
  },
  ...(auditOffer.fee
    ? [{ q: "How much does the audit cost?", a: `The audit is a fixed fee${auditOffer.feeFrom ? " starting at" : " of"} ${auditOffer.fee}, agreed in writing before work starts. If you continue into implementation, that is scoped separately.` }]
    : []),
  { q: "What systems can you review?", a: "I can review the systems your team already uses for CRM records, support inboxes, ticket routing, ecommerce operations, documentation, customer communication, reporting, and remote team coordination." },
  { q: "Do you also implement the recommendations?", a: "Yes. The audit can stand alone as a roadmap, or it can lead into implementation support for SOPs, CRM cleanup, onboarding workflows, templates, reporting routines, and support operations." },
  { q: "Is the audit suitable for a small team?", a: "Yes. The audit is designed for lean teams that need clearer ownership and repeatable customer operations before adding more headcount or software." },
  { q: "Can you work with remote teams?", a: "Yes. The review can be completed remotely using shared process notes, workflow walkthroughs, tool access, async input, and focused working sessions across time zones." },
  { q: "What happens after the audit?", a: "You receive a prioritized roadmap, 30-, 60-, and 90-day action plan, ownership recommendations, and optional implementation support so the team can move from findings to practical improvements." },
];

const auditSteps = ["Discovery", "Workflow and tool review", "Stakeholder or process input", "Findings analysis", "Prioritized recommendations", "Implementation handoff"];

const sections = [
  { title: "Who the audit is for", items: ["Lean SaaS teams that need clearer onboarding and lifecycle ownership.", "Shopify and ecommerce teams handling support, order, fulfillment, and post-purchase workflows reactively.", "Founders who are still the default owner for daily support escalations.", "Customer success teams with unclear ownership across onboarding, support, renewals, and retention follow-up.", "Teams with undocumented workflows or SOPs that are outdated, scattered, or hard to find.", "Businesses using multiple tools without consistent processes or reporting visibility."] },
  { title: "Signs you may need an audit", items: ["Onboarding depends on manual reminders or personal memory.", "CRM records are incomplete, inconsistent, or hard to trust.", "Support escalations do not have a clear owner or response path.", "SOPs are outdated, missing, or disconnected from the real workflow.", "Customer handoffs vary by team member and lose context.", "Founders remain the default escalation point for routine issues.", "Recurring follow-ups are missed or tracked outside the main system.", "Retention risk is difficult to identify before customers become frustrated."] },
  { title: "What the audit reviews", items: ["Customer onboarding journey and activation steps.", "Lifecycle stages, customer statuses, and definitions of done.", "CRM fields, views, ownership, and follow-up routines.", "Support inbox or ticket routing, categories, macros, and response paths.", "Escalation paths, customer handoffs, and internal decision points.", "SOP quality, discoverability, maintenance rhythm, and tool fit.", "Follow-up, renewal, reporting, role ownership, process gaps, and founder dependency."] },
  { title: "What the client receives", items: ["Current-state workflow map showing how customer work moves today.", "Bottleneck summary with the risks slowing onboarding, support, or retention follow-through.", "Risk and priority matrix so the team knows what to fix first.", "SOP gap inventory and ownership recommendations.", "Prioritized implementation roadmap with a 30-, 60-, and 90-day action plan.", "Template, checklist, CRM view, or automation recommendations where they support the workflow.", "Optional implementation support for teams that want help putting the roadmap into practice."] },
];

export default function OperationsAuditPage() {
  return (
    <>
      <JsonLd variant="service" path="/operations-audit" priceUsd={auditOffer.priceUsd} title="Customer Success Operations Audit for SaaS & Ecommerce" description={pageMetadata.operationsAudit.description} faqItems={auditFaq} breadcrumbs={[{ name: "Home", path: "/" }, { name: "Operations Audit", path: "/operations-audit" }]} />
      <PageHero
        eyebrow="Customer success operations audit"
        title={<>Customer Success <Emph>Operations Audit</Emph> for SaaS, Shopify &amp; Ecommerce Teams</>}
        lede={<p>A focused diagnostic for growing teams whose customer operations evolved quickly but are now difficult to manage, delegate, or measure. The audit clarifies what is happening across onboarding, support, SOPs, CRM visibility, handoffs, retention routines, and founder-dependent follow-up.</p>}
        actions={
          <>
            <BookCall location="operations-audit-hero" />
            <Link href="/health-check" className="button button-secondary">Take the free Health Check first</Link>
          </>
        }
        aside={
          <GlancePanel
            label="The audit at a glance"
            numbered={false}
            items={[
              ...(auditOffer.duration ? [{ title: auditOffer.duration, body: "Kickoff to roadmap handover" }] : []),
              ...(auditOffer.fee ? [{ title: `${auditOffer.feeFrom ? "From " : ""}${auditOffer.fee}`, body: "Fixed fee, agreed before work starts" }] : []),
              { title: "30-, 60-, and 90-day roadmap", body: "Prioritized fixes with an owner for each" },
              { title: "Workflow map and risk matrix", body: "How customer work moves today and what to fix first" },
              { title: "Remote, across time zones", body: "Walkthroughs, tool access, and async input" },
              { title: "Stands alone or leads into implementation", body: "No obligation to continue" },
            ]}
          />
        }
      />
      <section className="section"><div className="container-shell grid gap-6 md:grid-cols-2">{sections.map((section) => (<article key={section.title} className="surface p-6"><h2 className="type-card-title">{section.title}</h2><ul className="marker-list type-card-body mt-5 grid gap-3 text-muted">{section.items.map((item) => <li key={item}>{item}</li>)}</ul></article>))}</div></section>
      <section className="section section-soft"><div className="container-shell grid gap-8 lg:grid-cols-[0.8fr_1.2fr]"><div><p className="eyebrow">Process</p><h2 className="type-section-title mt-3">A clear diagnostic sequence</h2><p className="type-card-body mt-4 text-muted">The engagement is designed to produce practical decisions, not a generic report. Each step connects what the team says is happening with what the tools, documentation, and customer workflow actually show.</p></div><ol className="grid gap-3 font-semibold text-muted sm:grid-cols-2">{auditSteps.map((item, index) => <li key={item} className="surface type-card-body p-4">{index + 1}. {item}</li>)}</ol></div></section>
      <section className="section"><div className="container-shell max-w-4xl"><p className="eyebrow">Outcomes</p><h2 className="type-section-title mt-3">What improves after the audit</h2><p className="type-body-lg mt-4 text-muted">Teams leave with clearer ownership, fewer missed follow-ups, more consistent onboarding, better CRM visibility, more reliable customer handoffs, less founder dependency, improved support escalation, and clearer next-step priorities. The goal is a customer operations system your team can maintain without adding unnecessary complexity.</p><p className="type-card-body mt-4 text-muted">If implementation support is the right next step, the roadmap can become SOP documentation, CRM cleanup, support workflow design, onboarding templates, reporting routines, and team coordination rhythms.</p></div></section>
      <section className="section section-soft"><div className="container-shell max-w-4xl"><h2 className="type-section-title">Frequently Asked Questions</h2><div className="mt-6"><FAQAccordion items={auditFaq} /></div></div></section>
      <CTA title="Book a Customer Success Operations Audit" description="Discuss your current workflow and get a practical next step for improving onboarding, support operations, SOPs, CRM visibility, handoffs, and retention follow-through." />
    </>
  );
}
