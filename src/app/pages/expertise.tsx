import { Link } from "react-router";
import { ArrowRight, Check } from "lucide-react";
import { seo } from "../data/site";
import { useSeo } from "../lib/seo";
import { Button } from "../components/ui/button";
import { Container, Section } from "../components/common/container";
import { PageHero } from "../components/common/page-hero";
import { SectionHeader } from "../components/common/section-header";
import { Reveal } from "../components/common/reveal";
import { FaqList } from "../components/common/faq";
import { CtaBanner } from "../components/common/cta-banner";
import { JsonLd } from "../components/common/json-ld";

const coreServices = [
  { id: "fractional-cs-leadership", title: "Fractional CS Leadership", bestFor: "SaaS, Shopify, and ecommerce teams that need ongoing customer success and operations leadership without a full-time hire.", deliverables: ["CS operating rhythm", "Onboarding and retention workflow support", "Support process improvement", "SOP and CRM cleanup", "Weekly execution and follow-through"], type: "Ongoing fractional partnership", link: "/fractional-customer-success-consultant" },
  { id: "shopify-ecommerce-operations", title: "Shopify / Ecommerce Operations Support", bestFor: "Shopify and ecommerce teams that need cleaner support workflows, order issue processes, SOPs, and post-purchase communication.", deliverables: ["Shopify support workflow review", "Order issue process cleanup", "Support macros and SOPs", "Escalation path documentation", "Retention-focused customer communication"], type: "Focused ecommerce operations support", link: "/shopify-ecommerce-operations-support" },
  { id: "onboarding-cleanup", title: "Customer Onboarding Workflow Cleanup", bestFor: "Teams whose onboarding depends on manual reminders, unclear ownership, or inconsistent customer handoffs.", deliverables: ["Journey map", "Onboarding checklist", "CRM stage recommendations", "Customer communication templates", "Activation and handoff notes"], type: "Focused workflow cleanup", link: "/customer-onboarding-workflow-cleanup" },
  { id: "support-sops-crm", title: "Support SOPs & CRM Workflow Improvements", bestFor: "Teams with scattered documentation, inconsistent support processes, or CRM data that does not show the truth.", deliverables: ["Support SOP cleanup", "CRM field and stage recommendations", "Escalation workflows", "Knowledge base structure", "Retention follow-up routines"], type: "Focused SOP and systems sprint", link: "/support-sops-crm-workflow-improvements" },
  { id: "operations-audit", title: "Operations Audit", bestFor: "Teams that know something is slowing down onboarding, support, or internal workflows but need clarity on what to fix first.", deliverables: ["Workflow review", "Bottleneck identification", "Support/onboarding process assessment", "SOP and documentation review", "Prioritized action plan"], type: "Focused diagnostic project", link: "/operations-audit" },
];

const servicesFaq = [
  { q: "Which service is right for me?", a: "If you need clarity before making changes, start with an Operations Audit. If you already know what needs cleanup, choose an Optimization Sprint. If you need ongoing execution and follow-through, the Fractional CS & Operations Partner option is usually the best fit." },
  { q: "Do you work with early-stage SaaS companies?", a: "Yes. I work well with lean SaaS teams that need stronger onboarding, support workflows, customer handoffs, documentation, and retention processes before hiring a full-time CS or ops lead." },
  { q: "Do you work with Shopify or e-commerce brands?", a: "Yes. I help Shopify and e-commerce brands improve support workflows, post-purchase operations, order-related processes, documentation, and customer experience." },
  { q: "Can you improve our onboarding process without changing all our tools?", a: "Often, yes. I usually start by improving the workflow, ownership, templates, documentation, and handoff points inside your current tools before recommending new software." },
  { q: "Do you create SOPs and process documentation?", a: "Yes. SOP creation, cleanup, and documentation are central parts of the audit, sprint, and ongoing support options." },
  { q: "How long does an operations audit take?", a: "Timing depends on the scope and number of workflows reviewed, but an audit is designed to be a focused diagnostic engagement with a prioritized action plan at the end." },
];

export function Expertise() {
  useSeo(seo.expertise);
  return (
    <>
      <JsonLd variant="services" breadcrumbs={[{ name: "Services", path: "/services" }]} />
      <PageHero eyebrow="Services" title="Customer Success & Operations Services" description="Practical customer success and operations services for SaaS, Shopify, and ecommerce teams that need cleaner onboarding, support workflows, SOPs, CRM processes, and retention operations.">
        <Button asChild size="lg" className="rounded-full px-7"><Link to="/contact">Book a Discovery Call</Link></Button>
      </PageHero>

      <Section><Container><div className="space-y-16">{coreServices.map((service, index)=><Reveal key={service.id}><article id={service.id} className="scroll-mt-28 rounded-3xl border border-border bg-card p-8 md:p-10"><p className="eyebrow text-[var(--gold)]">Service 0{index+1}</p><div className="mt-3 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]"><div><h2>{service.title}</h2><p className="mt-4 text-lg leading-relaxed text-muted-foreground">{service.bestFor}</p><div className="mt-7 flex flex-wrap gap-3"><Button asChild className="rounded-full"><Link to="/contact">Book a Discovery Call</Link></Button><Button asChild variant="outline" className="rounded-full bg-transparent"><Link to={service.link}>Learn more <ArrowRight className="size-4" /></Link></Button></div></div><div><p className="font-medium">What is included</p><ul className="mt-4 grid gap-3 sm:grid-cols-2">{service.deliverables.map((item)=><li key={item} className="flex gap-2 text-sm text-muted-foreground"><Check className="mt-0.5 size-4 shrink-0 text-[var(--accent)]" />{item}</li>)}</ul></div></div></article></Reveal>)}</div></Container></Section>

      <Section className="bg-[#efeadf]"><Container><SectionHeader eyebrow="Compare services" title="Choose the engagement that matches your current operational need" /><div className="mt-8 overflow-hidden rounded-2xl border border-border bg-card"><table className="w-full text-left text-sm"><thead className="bg-secondary"><tr><th className="p-4">Service</th><th className="p-4">Best For</th><th className="p-4">Key Deliverables</th><th className="p-4">Engagement Type</th></tr></thead><tbody>{coreServices.map((s)=><tr key={s.id} className="border-t border-border align-top"><td className="p-4 font-medium">{s.title}</td><td className="p-4 text-muted-foreground">{s.bestFor}</td><td className="p-4 text-muted-foreground">{s.deliverables.slice(0,3).join(", ")}</td><td className="p-4 text-muted-foreground">{s.type}</td></tr>)}</tbody></table></div></Container></Section>

      <Section><Container><div className="mb-10 rounded-3xl border border-border bg-card p-8"><h2>Helpful next steps</h2><p className="mt-4 text-muted-foreground">Compare real workflow examples on the <Link to="/case-studies" className="font-medium text-foreground underline underline-offset-4">customer operations case studies</Link>, start with a <Link to="/operations-audit" className="font-medium text-foreground underline underline-offset-4">customer success operations audit</Link>, explore <Link to="/fractional-customer-success-consultant" className="font-medium text-foreground underline underline-offset-4">fractional customer success consulting</Link>, compare <Link to="/customer-success-operations-consultant" className="font-medium text-foreground underline underline-offset-4">customer success operations consulting</Link>, get <Link to="/shopify-ecommerce-operations-support" className="font-medium text-foreground underline underline-offset-4">Shopify ecommerce operations support</Link>, review the <Link to="/faq" className="font-medium text-foreground underline underline-offset-4">customer success consulting FAQ</Link>, or <Link to="/contact" className="font-medium text-foreground underline underline-offset-4">book a discovery call for onboarding workflow cleanup</Link> to choose the best path.</p></div><div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]"><SectionHeader eyebrow="Services FAQ" title="Questions before choosing a service" /><FaqList items={servicesFaq} /></div></Container></Section>
      <CtaBanner title="Ready to make your customer operations easier to run?" description="Book a discovery call to discuss your onboarding, support workflows, SOPs, and operations needs." />
    </>
  );
}
