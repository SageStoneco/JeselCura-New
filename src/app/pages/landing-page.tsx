import { Link, useLocation, useParams } from "react-router";
import { ArrowRight, Check } from "lucide-react";
import { useSeo } from "../lib/seo";
import { Button } from "../components/ui/button";
import { Container, Section } from "../components/common/container";
import { PageHero } from "../components/common/page-hero";
import { FaqList } from "../components/common/faq";
import { CtaBanner } from "../components/common/cta-banner";
import { JsonLd } from "../components/common/json-ld";
import type { FAQ } from "../data/site";

type DedicatedPage = {
  title: string;
  description: string;
  h1: string;
  eyebrow: string;
  path: string;
  schema: "fractionalCs" | "csOps" | "shopifyEcommerceOps";
  hero: string;
  narrative: string[];
  who: string[];
  problems: string[];
  services: string[];
  outcomes: string[];
  process: string[];
  faqs: FAQ[];
  ctaTitle: string;
  ctaDescription: string;
};

const dedicatedPages: Record<string, DedicatedPage> = {
  "fractional-customer-success-consultant": {
    title: "Fractional Customer Success & Operations Consultant for SaaS & Ecommerce | Jesel Cura",
    description: "Fix onboarding, support workflows, SOPs, CRM visibility, and retention operations without hiring a full-time customer success leader.",
    h1: "Fractional Customer Success & Operations Consultant",
    eyebrow: "fractional customer success consultant",
    path: "/fractional-customer-success-consultant",
    schema: "fractionalCs",
    hero: "Premium, practical customer success support for teams that need clearer onboarding, better customer handoffs, stronger support operations, cleaner CRM visibility, and retention routines that actually get used.",
    narrative: [
      "Fractional customer success consulting is most useful when the business has enough customer activity to need structure, but not enough internal bandwidth to hire, onboard, and manage a full-time customer success leader. The work sits between strategy and execution: clarifying what should happen for each customer, documenting how the team should handle recurring moments, and building lightweight routines that people can maintain after the engagement ends.",
      "For SaaS teams, that may mean mapping the path from sales handoff to onboarding, activation, adoption, and renewal follow-up. For Shopify and ecommerce teams, it may mean defining post-purchase communication, escalation paths, customer record cleanup, repeat support answers, and retention touchpoints. In both cases, the goal is not to add a heavy enterprise process. The goal is to make the customer journey easier to see, easier to own, and easier to improve week after week.",
      "Jesel focuses on practical operational assets: onboarding checklists, support templates, customer handoff notes, CRM views, customer status definitions, SOPs, and follow-up cadences. These assets help founders and lean teams reduce memory-based work, make customer communication more consistent, and spot open loops before they become churn risks or support backlogs.",
    ],
    who: ["SaaS founders who need customer success structure before hiring full time", "Ecommerce and Shopify teams managing repeat customer questions and follow-ups", "Lean CS or support teams that need workflows, not more meetings", "Operators who want customer ownership, next steps, and handoffs to be visible"],
    problems: ["Customer onboarding depends on memory or founder involvement", "Support, success, and operations handoffs are inconsistent", "CRM records do not clearly show customer status, owner, or next action", "SOPs are missing, scattered, or too heavy for the team to maintain", "Retention routines happen reactively instead of rhythmically", "Customer communication varies by teammate or channel"],
    services: ["Onboarding workflow mapping and cleanup", "Sales-to-success, support-to-operations, and internal customer handoff checklists", "Support operations routines, templates, and escalation paths", "Retention touchpoint planning and customer follow-up routines", "SOP creation for recurring CS, support, and admin tasks", "CRM/customer record views, fields, and hygiene recommendations"],
    outcomes: ["A clearer customer journey from signup or purchase through follow-up", "Less founder dependency for repeatable customer work", "More consistent customer communication and internal ownership", "Documentation your team can use without slowing down", "Improved visibility into customer status, risks, and next steps"],
    process: ["Audit the current customer journey, tools, documentation, and team responsibilities.", "Prioritize the workflow gaps that create the most customer or team friction.", "Build practical SOPs, templates, handoffs, CRM views, and routines around the way your team works.", "Support rollout through a focused sprint or ongoing fractional customer success partnership."],
    faqs: [
      { q: "What does a fractional customer success consultant do?", a: "A fractional customer success consultant helps teams improve customer onboarding, support operations, customer handoffs, CRM visibility, SOPs, and retention routines without adding a full-time leadership hire." },
      { q: "Do you only work with SaaS teams?", a: "No. SaaS teams are a strong fit, and I also support ecommerce and Shopify teams with customer communication, post-purchase workflows, and operational follow-through." },
      { q: "Can you work inside our existing CRM and support tools?", a: "Yes. I usually start by improving workflows, ownership, views, templates, and documentation in the tools your team already uses." },
    ],
    ctaTitle: "Ready to make customer success easier to run?",
    ctaDescription: "Book a discovery call to discuss onboarding, support workflows, SOPs, CRM visibility, handoffs, and retention routines.",
  },
  "customer-success-operations-consultant": {
    title: "Customer Success and Operations Consulting | Jesel Cura",
    description: "Customer Success and Operations Consulting for teams improving onboarding, support workflows, CRM processes, SOPs, customer handoffs, and retention routines.",
    h1: "Customer Success and Operations Consulting",
    eyebrow: "customer success operations consultant",
    path: "/customer-success-operations-consultant",
    schema: "csOps",
    hero: "Operational support for teams that want customer success to feel organized, visible, and repeatable—from documentation and reporting to lifecycle touchpoints and customer handoffs.",
    narrative: [
      "Customer success operations consulting focuses on the operating system behind customer-facing work. It is not only about account strategy or customer meetings; it is about the workflows, ownership rules, documentation, reporting, and lifecycle routines that allow a team to deliver a consistent customer experience. When those pieces are unclear, customer success becomes reactive, handoffs lose context, and leaders struggle to see which customers need attention.",
      "This page is for teams that already care about customer outcomes but need a cleaner way to run the recurring work. Jesel can review how customers move through onboarding, adoption, support, renewal preparation, and ongoing follow-up. From there, the work turns into practical improvements such as lifecycle stage definitions, handoff checklists, knowledge base cleanup, CRM field recommendations, recurring reporting views, meeting cadences, and SOPs for common customer moments.",
      "The result is a customer success operation that feels easier to manage. Teammates know where customer context lives, what actions happen next, and how to document important changes. Leaders get better visibility into risks and open loops. Customers experience fewer gaps between sales, onboarding, support, and account ownership because the internal process has been clarified around the moments that matter most.",
    ],
    who: ["Founders and operators building the first version of CS operations", "Customer success leaders who need process, documentation, and reporting support", "Teams with handoffs across sales, onboarding, support, and account ownership", "Lean teams that need consistency without enterprise-level process"],
    problems: ["CS workflows vary from person to person", "Documentation exists but is hard to find, trust, or maintain", "Customer handoffs lose context between teams", "Reporting does not show the right lifecycle risks or next steps", "Lifecycle touchpoints are informal and easy to miss", "Operational routines are not consistent enough to scale"],
    services: ["CS workflow review and operating rhythm design", "Documentation cleanup, SOPs, and internal knowledge base structure", "Customer handoff maps and ownership checkpoints", "Reporting recommendations for customer status, follow-ups, and risks", "Lifecycle touchpoint planning across onboarding, adoption, renewal, and retention", "Templates and routines for recurring CS operations"],
    outcomes: ["More consistent customer experiences across lifecycle stages", "Clearer owner, status, and next-step visibility", "Cleaner documentation that supports faster execution", "Better handoffs between customer-facing and operations teams", "A practical operating rhythm for recurring CS work"],
    process: ["Review current CS workflows, customer journey stages, tools, and documentation.", "Identify where ownership, reporting, or lifecycle follow-through breaks down.", "Create the workflow maps, SOPs, templates, reporting views, and handoff routines needed first.", "Help the team adopt the new operating rhythm and refine it after real use."],
    faqs: [
      { q: "What is customer success operations consulting?", a: "It is practical support for the systems behind customer success: workflows, documentation, handoffs, reporting, lifecycle touchpoints, and the routines that keep customer work consistent." },
      { q: "Can you help if we already have a CS team?", a: "Yes. I can support existing CS teams that need cleaner processes, documentation, reporting visibility, and cross-functional handoffs." },
      { q: "Is this a strategy engagement or implementation support?", a: "It can be both. The work typically starts with clarity and prioritization, then moves into practical documentation, workflow, and implementation support." },
    ],
    ctaTitle: "Ready to tighten your CS operations?",
    ctaDescription: "Book a discovery call to review workflows, documentation, reporting, handoffs, lifecycle touchpoints, and operational consistency.",
  },
  "shopify-ecommerce-operations-support": {
    title: "Shopify & Ecommerce Operations Support | Customer Success & Retention Consulting",
    description: "Streamline Shopify and ecommerce operations, support workflows, SOPs, customer data, follow-ups, and retention strategies.",
    h1: "Shopify & Ecommerce Operations Support",
    eyebrow: "Shopify ecommerce operations support",
    path: "/shopify-ecommerce-operations-support",
    schema: "shopifyEcommerceOps",
    hero: "Behind-the-scenes operations support for Shopify and ecommerce brands that need clearer support workflows, order communication, SOPs, customer data hygiene, follow-ups, and operational visibility.",
    narrative: [
      "Shopify and ecommerce operations support is for brands where the customer experience depends on many small operational moments happening correctly: order questions answered clearly, fulfillment issues escalated to the right person, refund and return policies applied consistently, VIP or repeat buyers followed up with thoughtfully, and customer records kept clean enough to trust. When these workflows live only in someone’s head, support slows down and customers receive inconsistent answers.",
      "Jesel helps ecommerce teams translate recurring store and support work into clear, usable processes. That can include reviewing helpdesk categories, Shopify admin routines, customer tags, support macros, fulfillment issue handoffs, post-purchase follow-up, refund and return SOPs, and open-loop tracking. The goal is to create operational clarity without stripping away the brand voice or forcing the team into a complicated system it will not maintain.",
      "This support is especially helpful for founders, operators, and small teams preparing to delegate customer operations. Better workflows make it easier to train a teammate, keep order communication consistent during busy periods, and understand which issues need escalation. Cleaner customer and order data also makes reporting, follow-up, and retention work more reliable as the store grows.",
    ],
    who: ["Shopify founders and ecommerce operators managing growing support volume", "Brands that need repeatable workflows for order issues and customer communication", "Teams using helpdesk, CRM, and Shopify data but lacking clean ownership", "Small teams preparing to delegate support or operations more confidently"],
    problems: ["Order and customer questions are handled differently each time", "Support workflows, tags, macros, and escalations are unclear", "SOPs for refunds, returns, fulfillment issues, and follow-ups are missing", "Customer data is duplicated, outdated, or hard to trust", "Post-purchase follow-up depends on someone remembering", "The team lacks a clear source of truth for customer operations"],
    services: ["Support workflow cleanup for order, shipping, return, refund, and product questions", "Customer and order communication templates", "Shopify, helpdesk, and CRM/customer data hygiene recommendations", "SOPs for recurring ecommerce support and operations tasks", "Follow-up routines for post-purchase issues, VIP customers, and open loops", "Operational visibility maps for ownership, status, and escalation paths"],
    outcomes: ["Faster, more consistent customer responses", "Clearer internal ownership for order and support issues", "Cleaner customer records and follow-up visibility", "SOPs that reduce repeated questions and one-off decisions", "A more organized customer experience without changing the brand voice"],
    process: ["Review Shopify operations, helpdesk categories, customer messages, SOPs, and data handoffs.", "Identify the highest-friction support, order communication, and follow-up gaps.", "Create practical SOPs, templates, tags, workflows, and data hygiene recommendations.", "Support implementation through an operations audit, sprint, or ongoing support."],
    faqs: [
      { q: "What is Shopify ecommerce operations support?", a: "It is practical support for the workflows behind the customer experience, including support processes, order communication, SOPs, customer data hygiene, follow-ups, and operational clarity." },
      { q: "Is this Shopify development?", a: "No. This focuses on operations, customer communication, support workflows, documentation, and data hygiene. It can complement development work when the team needs clearer processes." },
      { q: "Can you help with support macros and SOPs?", a: "Yes. Deliverables can include support categories, macros, escalation notes, refund or return SOPs, order issue workflows, and follow-up routines." },
    ],
    ctaTitle: "Ready to clean up ecommerce operations?",
    ctaDescription: "Book a discovery call to discuss support workflows, order communication, SOPs, customer data hygiene, follow-ups, and operational clarity.",
  },
  "customer-onboarding-workflow-cleanup": {
    title: "Customer Onboarding Workflow Cleanup for SaaS & Ecommerce | Jesel Cura",
    description: "Clean up customer onboarding workflows, handoffs, CRM stages, templates, and SOPs so SaaS and ecommerce customers reach value faster.",
    h1: "Customer Onboarding Workflow Cleanup",
    eyebrow: "SaaS onboarding optimization",
    path: "/customer-onboarding-workflow-cleanup",
    schema: "csOps",
    hero: "Practical cleanup for onboarding workflows that depend too much on memory, manual reminders, unclear ownership, or inconsistent customer handoffs.",
    narrative: [
      "Customer onboarding workflow cleanup helps SaaS, ecommerce, and service teams turn scattered first-touch processes into a repeatable path from signup or purchase to first value.",
      "Jesel reviews the current onboarding journey, CRM stages, customer communication, internal handoffs, setup checklists, and support escalations to find where customers wait, repeat themselves, or lose momentum.",
      "The output is a practical onboarding system: clear owners, useful checklists, customer templates, handoff notes, CRM status recommendations, and SOPs your team can maintain."
    ],
    who: ["SaaS teams with inconsistent activation workflows", "Ecommerce teams improving post-purchase onboarding or setup", "Founders still owning too many customer handoffs", "Support and CS teams that need clearer next steps"],
    problems: ["Onboarding varies by teammate", "Customers are unsure what happens next", "CRM stages do not reflect true onboarding status", "Handoffs from sales or support lose context", "Setup steps depend on manual reminders", "SOPs are missing or outdated"],
    services: ["Onboarding journey mapping", "Activation checklist design", "CRM stage and field recommendations", "Customer communication templates", "Sales-to-success handoff cleanup", "Onboarding SOP documentation"],
    outcomes: ["Clearer path to first value", "Less manual chasing", "More consistent customer communication", "Better visibility into blockers", "A repeatable onboarding workflow for lean teams"],
    process: ["Map the current onboarding journey and owner handoffs.", "Identify blockers, duplicated work, and missing communication.", "Build checklists, templates, CRM recommendations, and SOPs.", "Support rollout and refinement after real customer use."],
    faqs: [
      { q: "What is onboarding workflow cleanup?", a: "It is a focused review and improvement of the steps, owners, templates, CRM statuses, and SOPs that move a new customer toward first value." },
      { q: "Do we need a new onboarding tool?", a: "Usually not first. The work starts by clarifying the process and improving the tools your team already uses." },
      { q: "Can this support SaaS onboarding optimization?", a: "Yes. The workflow can be shaped around activation milestones, CRM stages, customer handoffs, and support touchpoints." }
    ],
    ctaTitle: "Ready to clean up onboarding?",
    ctaDescription: "Book a discovery call to review onboarding handoffs, CRM stages, templates, and SOPs."
  },
  "support-sops-crm-workflow-improvements": {
    title: "Support SOPs & CRM Workflow Improvements | Customer Success Operations",
    description: "Improve support SOPs, CRM workflows, escalation paths, documentation, and retention follow-up routines for lean customer success teams.",
    h1: "Support SOPs & CRM Workflow Improvements",
    eyebrow: "support SOPs and CRM workflows",
    path: "/support-sops-crm-workflow-improvements",
    schema: "csOps",
    hero: "Focused improvements for teams whose support process, SOPs, and CRM records do not clearly show what happened, who owns it, or what needs to happen next.",
    narrative: [
      "Support SOPs and CRM workflow improvements help teams make recurring customer work easier to answer, track, hand off, and improve.",
      "Jesel reviews support categories, macros, escalation rules, CRM fields, customer statuses, documentation, and follow-up routines to find gaps that create repeated questions or poor visibility.",
      "The work creates practical support operations assets: searchable SOPs, clearer escalation paths, CRM recommendations, ownership notes, and retention follow-up rhythms."
    ],
    who: ["Support teams answering the same questions manually", "CS teams that do not trust CRM visibility", "Shopify and ecommerce teams with recurring order issues", "Operators who need documentation close to the work"],
    problems: ["SOPs are scattered or too long", "CRM fields do not support action", "Escalations are unclear", "Support insights do not feed retention", "Customer status is hard to trust", "Follow-up depends on memory"],
    services: ["Support SOP cleanup", "CRM workflow and field recommendations", "Escalation path documentation", "Knowledge base structure", "Support macro and template review", "Retention follow-up workflow design"],
    outcomes: ["More consistent support answers", "Clearer CRM visibility", "Faster handoffs and escalations", "Documentation the team can use", "Stronger retention follow-through"],
    process: ["Review support tickets, SOPs, CRM views, and handoffs.", "Prioritize gaps causing repeated work or customer friction.", "Create cleaner SOPs, CRM recommendations, templates, and escalation notes.", "Help the team adopt and maintain the new workflow."],
    faqs: [
      { q: "Can you clean up existing SOPs?", a: "Yes. Existing SOPs can be shortened, reorganized, updated, and moved closer to the workflow where people need them." },
      { q: "Do you implement CRM changes?", a: "The engagement can include CRM field, stage, view, and hygiene recommendations, plus implementation support depending on access and scope." },
      { q: "Is this only for SaaS teams?", a: "No. It also fits Shopify, ecommerce, service, and support teams with recurring customer operations work." }
    ],
    ctaTitle: "Ready to improve support SOPs and CRM workflows?",
    ctaDescription: "Book a discovery call to discuss support documentation, CRM visibility, escalation paths, and retention follow-up."
  },
};

const servicePageOverrides: Record<string, Partial<DedicatedPage>> = {
  "fractional-customer-success-manager": {
    title: "Fractional Customer Success Manager for Lean SaaS & Ecommerce Teams | Jesel Cura",
    description: "Ongoing fractional customer success manager support for SaaS, Shopify, and ecommerce teams that need onboarding, support operations, SOPs, CRM visibility, and retention routines without hiring full time.",
    h1: "Fractional Customer Success Manager for Lean SaaS & Ecommerce Teams",
    eyebrow: "fractional customer success manager",
    path: "/fractional-customer-success-manager",
    hero: "Ongoing customer success operations support without hiring full-time, built for lean teams that need cleaner onboarding, stronger handoffs, reliable follow-up, and visible customer ownership.",
  },
  "shopify-operations-support": {
    title: "Shopify Operations Support for Growing Ecommerce Teams | Jesel Cura",
    description: "Shopify operations support for support workflows, order and customer handoffs, inbox organization, repeatable support processes, SOPs, and customer experience operations.",
    h1: "Shopify Operations Support for Growing Ecommerce Teams",
    eyebrow: "Shopify operations support",
    path: "/shopify-operations-support",
    hero: "Support workflows, order and customer handoffs, inbox organization, repeatable support processes, and customer experience operations for growing Shopify teams.",
  },
  "customer-onboarding-workflows": {
    title: "Customer Onboarding Workflow Consulting | Jesel Cura",
    description: "Customer onboarding workflow consulting for cleaner onboarding steps, handoffs, documentation, checklists, CRM visibility, and customer communication.",
    h1: "Customer Onboarding Workflow Consulting",
    eyebrow: "customer onboarding workflow consultant",
    path: "/customer-onboarding-workflows",
    hero: "Cleaner onboarding steps, handoffs, documentation, checklists, and visibility so customers understand what happens next and teams know who owns each step.",
  },
  "sop-consulting": {
    title: "SOP Consulting for Small Teams | Jesel Cura",
    description: "SOP consulting for small teams that need repeatable workflows, documentation, handoff notes, checklists, and process clarity before delegating work.",
    h1: "SOP Consulting for Small Teams",
    eyebrow: "SOP consultant for small teams",
    path: "/sop-consulting",
    hero: "Documenting repeatable workflows so growing teams can delegate more clearly without burying people in process nobody uses.",
  },
  "crm-workflow-cleanup": {
    title: "CRM Workflow Cleanup for Customer Success and Operations Teams | Jesel Cura",
    description: "CRM workflow cleanup for cleaner records, better ownership, reliable follow-ups, lifecycle visibility, handoffs, and customer success operations.",
    h1: "CRM Workflow Cleanup for Customer Success and Operations Teams",
    eyebrow: "CRM workflow cleanup",
    path: "/crm-workflow-cleanup",
    hero: "Cleaner records, better ownership, reliable follow-ups, and lifecycle visibility for teams that need to trust what the CRM says.",
  },
  "support-operations-consulting": {
    title: "Support Operations Consulting for Lean Teams | Jesel Cura",
    description: "Support operations consulting for inbox flows, ticket routing, escalation paths, response consistency, macros, SOPs, and support documentation.",
    h1: "Support Operations Consulting for Lean Teams",
    eyebrow: "support operations consultant",
    path: "/support-operations-consulting",
    hero: "Inbox flows, ticket routing, escalation paths, response consistency, and support documentation for teams that want customers to get clearer answers faster.",
  },
  "ecommerce-operations-consultant": {
    title: "Ecommerce Operations Consultant for Growing Teams | Jesel Cura",
    description: "Ecommerce operations consulting for back-office workflows, support operations, customer communication, fulfillment handoffs, SOPs, and process documentation.",
    h1: "Ecommerce Operations Consultant for Growing Teams",
    eyebrow: "ecommerce operations consultant",
    path: "/ecommerce-operations-consultant",
    hero: "Back-office workflows, support operations, customer communication, fulfillment handoffs, and process documentation for growing ecommerce teams.",
  },
};

const baseForServicePage: Record<string, keyof typeof dedicatedPages> = {
  "fractional-customer-success-manager": "fractional-customer-success-consultant",
  "shopify-operations-support": "shopify-ecommerce-operations-support",
  "customer-onboarding-workflows": "customer-onboarding-workflow-cleanup",
  "sop-consulting": "support-sops-crm-workflow-improvements",
  "crm-workflow-cleanup": "support-sops-crm-workflow-improvements",
  "support-operations-consulting": "support-sops-crm-workflow-improvements",
  "ecommerce-operations-consultant": "shopify-ecommerce-operations-support",
};

Object.entries(servicePageOverrides).forEach(([slug, overrides]) => {
  const base = dedicatedPages[baseForServicePage[slug]];
  dedicatedPages[slug] = { ...base, ...overrides };
});


const legacyPages = {
  "customer-onboarding-consultant": { title: "Customer Onboarding Consultant for SaaS & Service Teams | Jesel Cura", description: "Improve onboarding workflows, welcome sequences, customer handoffs, documentation, and activation steps with practical customer onboarding consulting.", h1: "Customer Onboarding Consultant for Smoother Customer Handoffs", keyword: "customer onboarding consultant", focus: "Improving onboarding workflows, welcome sequences, customer handoffs, documentation, and activation steps." },
  "support-operations-consultant": { title: "Support Operations Consultant for SaaS & Ecommerce Teams | Jesel Cura", description: "Support operations consulting for cleaner helpdesk workflows, response processes, macros, SOPs, escalation paths, and support quality.", h1: "Support Operations Consultant for Cleaner, Faster Customer Support", keyword: "support operations consultant", focus: "Improving helpdesk workflows, response processes, macros, SOPs, escalation paths, and support quality." },
  "sop-consultant": { title: "SOP Consultant for Customer Success & Operations Teams | Jesel Cura", description: "SOP consulting for onboarding, support, customer handoffs, admin workflows, recurring operations, and clearer internal documentation.", h1: "SOP Consultant for Clearer, Easier-to-Follow Operations", keyword: "SOP consultant", focus: "Creating and improving SOPs for onboarding, support, customer handoffs, admin workflows, and recurring operations." },
  "operations-audit": { title: "Customer Success Operations Audit for SaaS Teams", description: "Audit SaaS or Shopify onboarding, support workflows, SOPs, handoffs, and operations bottlenecks with a prioritized action plan.", h1: "Customer Success and Operations Audit", keyword: "operations audit", focus: "Diagnosing bottlenecks in onboarding, support workflows, SOPs, customer handoffs, and operational execution." },
  "customer-retention-consultant": { title: "Customer Retention Consultant for SaaS & Ecommerce Teams | Jesel Cura", description: "Customer retention consulting for better customer health workflows, onboarding, support consistency, retention touchpoints, and lifecycle processes.", h1: "Customer Retention Consultant for Better Customer Experience and Repeat Revenue", keyword: "customer retention consultant", focus: "Improving customer health workflows, onboarding, support consistency, retention touchpoints, and post-purchase/customer lifecycle processes." },
} as const;

function Checklist({ items }: { items: string[] }) {
  return <ul className="mt-5 grid gap-3 sm:grid-cols-2">{items.map((item) => <li key={item} className="flex gap-2 text-sm text-muted-foreground"><Check className="mt-0.5 size-4 shrink-0 text-[var(--accent)]" />{item}</li>)}</ul>;
}

function Numbered({ items }: { items: string[] }) {
  return <ol className="mt-6 space-y-4">{items.map((item, index) => <li key={item} className="flex gap-4"><span className="font-serif text-2xl text-[var(--accent)]">{index + 1}.</span><span className="text-muted-foreground">{item}</span></li>)}</ol>;
}

function InternalLinks() {
  return <p className="mt-6 text-sm text-muted-foreground">Explore <Link to="/services" className="font-medium text-foreground underline underline-offset-4">SOP and CRM workflow support services</Link>, start with a <Link to="/operations-audit" className="font-medium text-foreground underline underline-offset-4">customer success operations audit</Link>, review <Link to="/case-studies" className="font-medium text-foreground underline underline-offset-4">customer operations case studies</Link>, read the <Link to="/faq" className="font-medium text-foreground underline underline-offset-4">customer success consulting FAQ</Link>, or <Link to="/contact" className="font-medium text-foreground underline underline-offset-4">contact Jesel about onboarding workflow cleanup</Link>.</p>;
}

function DedicatedLanding({ page }: { page: DedicatedPage }) {
  useSeo({ title: page.title, description: page.description, path: page.path });
  return <><JsonLd variant={page.schema} breadcrumbs={[{ name: "Services", path: "/services" }, { name: page.h1, path: page.path }]} /><PageHero eyebrow={page.eyebrow} title={page.h1} description={page.hero}><div className="flex flex-col justify-center gap-3 sm:flex-row"><Button asChild size="lg" className="rounded-full"><Link to="/contact">Book a Discovery Call</Link></Button><Button asChild size="lg" variant="outline" className="rounded-full bg-transparent"><Link to="/services">View SOP and CRM workflow support<ArrowRight className="size-4" /></Link></Button></div></PageHero><Section><Container className="max-w-4xl"><h2>{page.faqs[0]?.q ?? `What is ${page.eyebrow}?`}</h2><p className="mt-4 text-lg leading-relaxed text-muted-foreground">{page.faqs[0]?.a ?? page.narrative[0]}</p></Container></Section><Section><Container><div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]"><div><h2>What this service covers</h2><div className="mt-5 space-y-4 text-muted-foreground leading-relaxed">{page.narrative.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div></div><div className="rounded-3xl border border-border bg-card p-8"><h2>Who it helps</h2><Checklist items={page.who} /></div></div><InternalLinks /></Container></Section><Section className="bg-[#efeadf]"><Container><h2>Problems solved</h2><Checklist items={page.problems} /></Container></Section><Section><Container><h2>Priority workflows</h2><Checklist items={page.services.slice(0, 4)} /></Container></Section><Section className="bg-[#efeadf]"><Container><h2>Services included</h2><Checklist items={page.services} /></Container></Section><Section><Container><h2>Outcomes</h2><Checklist items={page.outcomes} /></Container></Section><Section className="bg-[#efeadf]"><Container><div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]"><div><h2>Process</h2><Numbered items={page.process} /></div><div className="rounded-3xl border border-border bg-card p-8"><h2>CTA</h2><p className="mt-4 text-muted-foreground">If your customer-facing operations feel too dependent on memory, disconnected tools, or one overloaded person, a focused conversation can clarify the next best step.</p><Button asChild className="mt-6 rounded-full"><Link to="/contact">Book a Discovery Call</Link></Button></div></div></Container></Section><Section><Container className="max-w-4xl"><h2 className="mb-8">FAQs</h2><FaqList items={page.faqs} /></Container></Section><CtaBanner title={page.ctaTitle} description={page.ctaDescription} buttonLabel="Book a Discovery Call" buttonTo="/contact" /></>;
}

const genericProblems = ["Unclear ownership", "Manual repeat work", "Scattered documentation", "Inconsistent customer communication", "Slow or unclear handoffs", "Processes that depend on memory"];
const genericDeliverables = ["Workflow review and recommendations", "SOP or documentation improvements", "Customer handoff map", "Support or onboarding process cleanup", "Prioritized action plan", "Practical next steps your team can maintain"];
const genericProcess = ["Review current workflows and customer touchpoints", "Identify bottlenecks, gaps, and repeated friction", "Create or improve documentation and handoffs", "Prioritize changes by impact and effort", "Support implementation or recommend the next engagement"];
const genericFaqs: FAQ[] = [{ q: "Who is this for?", a: "This is for lean SaaS, Shopify, e-commerce, and service teams that need clearer customer-facing operations but are not ready for a full-time operations or customer success hire." }, { q: "Do we need to change tools first?", a: "No. I usually start by improving workflows, ownership, templates, and documentation in the tools your team already uses." }, { q: "Can you implement the recommendations?", a: "Yes. Depending on scope, implementation can happen through an optimization sprint or an ongoing fractional CS and operations partnership." }];

export function LandingPage() {
  const { slug: routeSlug } = useParams();
  const location = useLocation();
  const slug = routeSlug ?? location.pathname.replace(/^\/+|\/+$/g, "");
  const dedicated = dedicatedPages[slug];
  if (dedicated) return <DedicatedLanding page={dedicated} />;
  const page = legacyPages[slug as keyof typeof legacyPages] ?? legacyPages["customer-onboarding-consultant"];
  useSeo({ title: page.title, description: page.description, path: `/${slug}` });
  return <><JsonLd variant={slug === "operations-audit" ? "operationsAudit" : "services"} breadcrumbs={[{ name: "Services", path: "/services" }, { name: page.h1, path: `/${slug}` }]} /><PageHero eyebrow={page.keyword} title={page.h1} description={page.focus}><Button asChild size="lg" className="rounded-full"><Link to="/contact">Book a Discovery Call</Link></Button></PageHero><Section><Container className="max-w-4xl"><h2>What is an operations audit?</h2><p className="mt-4 text-lg leading-relaxed text-muted-foreground">An operations audit is a focused review of onboarding, support workflows, SOPs, CRM visibility, handoffs, and bottlenecks, ending with a prioritized action plan your team can implement.</p></Container></Section><Section><Container><div className="grid gap-10 lg:grid-cols-2"><div><h2>How this support helps</h2><p className="mt-4 text-muted-foreground leading-relaxed">This focused service page helps teams understand whether Jesel can improve recurring customer operations, documentation, and follow-through.</p><h2 className="mt-10">Who it is for</h2><p className="mt-4 text-muted-foreground leading-relaxed">Founders, operators, CS leaders, support managers, and ecommerce teams that need practical help with customer-facing workflows.</p></div><div className="rounded-2xl border border-border bg-card p-7"><h2>Common problems solved</h2><Checklist items={genericProblems} /></div></div><InternalLinks /></Container></Section><Section className="bg-[#efeadf]"><Container><div className="grid gap-8 md:grid-cols-2"><div><h2>Deliverables</h2><Checklist items={genericDeliverables} /></div><div><h2>Process</h2><Numbered items={genericProcess} /></div></div></Container></Section><Section><Container className="max-w-4xl"><h2 className="mb-8">FAQ</h2><FaqList items={genericFaqs} /></Container></Section><CtaBanner title="Ready to make your customer operations easier to run?" description="Book a discovery call to discuss your onboarding, support workflows, SOPs, and operations needs." /></>;
}
