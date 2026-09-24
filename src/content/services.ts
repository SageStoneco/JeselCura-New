import type { IconName } from "@/lib/icons";

export type ServicePage = {
  slug: string;
  title: string;
  shortTitle: string;
  metadataTitle: string;
  description: string;
  eyebrow: string;
  bestFor: string;
  summary: string;
  priority?: boolean;
  /** Line icon used in the Services menu and on service cards. */
  icon?: IconName;
  /** One short line for the Services menu. */
  navBlurb?: string;
  heroSubtitle?: string;
  microcopy?: string;
  whoFor?: string[];
  workOn?: string[];
  problems: string[];
  deliverables: string[];
  outcomes: string[];
};

export const services: ServicePage[] = [
  {
    slug: "fractional-customer-success-manager",
    icon: "compass",
    navBlurb: "Senior CS and ops leadership, part time",
    title: "Fractional customer success & operations for lean SaaS teams.",
    shortTitle: "Fractional Customer Success & Operations",
    metadataTitle: "Fractional Customer Success & Operations | Jesel Cura",
    description:
      "Senior-level customer success and operations support focused on onboarding workflows, SOPs, ownership, handoffs, and operating rhythms.",
    eyebrow: "Fractional customer success & operations",
    bestFor: "For SaaS teams who need senior customer success and operations support but are not ready for another full-time leader.",
    summary:
      "We work on recurring workflows, ownership, handoffs, and rhythms so your team can stop running on adrenaline. Senior support without another full-time hire.",
    priority: true,
    heroSubtitle:
      "Get senior-level customer success and operations support focused on workflows, SOPs, and recurring work without hiring another full-time leader.",
    microcopy:
      "We will spend 30 to 45 minutes mapping what is happening in your customer operations and the clearest next step. No pressure and no long-term commitment.",
    whoFor: [
      "Founder-led SaaS teams where customer follow-up still depends too much on the founder.",
      "Lean CS or support teams that need clearer ownership, handoffs, and recurring rhythms.",
      "Teams preparing for growth but not ready for another full-time customer success leader.",
      "Operators who need practical execution support across onboarding, retention, and customer communication.",
    ],
    workOn: ["Customer onboarding workflows", "Support queues and escalation paths", "SOPs and customer communication templates", "Customer ownership and handoffs", "Operating rhythms and visibility routines"],
    problems: ["Founder still owns repeat customer work", "Customer status is hard to see", "Support and onboarding handoffs vary", "Retention follow-up happens reactively"],
    deliverables: ["CS operating rhythm", "Onboarding and retention workflow support", "Support process improvement", "SOP and CRM cleanup", "Weekly execution and follow-through"],
    outcomes: ["Less founder dependency", "Clearer customer ownership", "More consistent customer communication", "Practical systems the team can maintain"],
  },

  {
    slug: "customer-success-operations-consultant",
    icon: "signal",
    navBlurb: "Ownership, handoffs, and CS rhythms",
    title: "Customer Success Operations Consultant for Workflow and Systems Cleanup",
    shortTitle: "CS Operations Consulting",
    metadataTitle: "Customer Success Operations Consultant | Jesel Cura",
    description:
      "Customer success operations consulting for lifecycle design, process mapping, CRM workflows, SOPs, escalation paths, reporting, and handoffs.",
    eyebrow: "Customer success operations consultant",
    bestFor: "Teams that need better systems, workflows, tooling, ownership, and operational design before customer work can scale.",
    summary:
      "Consulting for customer lifecycle architecture, CRM workflows, documentation, escalation paths, reporting routines, and handoff structure.",
    problems: ["Lifecycle stages are unclear", "CRM workflows do not match the real process", "Escalations and handoffs lose ownership", "Reporting does not show customer risk"],
    deliverables: ["Lifecycle architecture review", "Process mapping", "CRM workflow recommendations", "Escalation and handoff design", "Reporting routine improvements"],
    outcomes: ["Clearer operating model", "Stronger workflow visibility", "Better ownership across teams", "More reliable customer follow-through"],
  },
  {
    slug: "shopify-operations-support",
    icon: "bag",
    navBlurb: "Order issues, returns, and support SOPs",
    title: "Shopify Operations Support for Growing Ecommerce Teams",
    shortTitle: "Shopify & Ecommerce Operations Support",
    metadataTitle: "Shopify Operations Support | Jesel Cura",
    description:
      "Shopify operations support for order handoffs, inbox organization, repeatable support processes, SOPs, and customer experience operations.",
    eyebrow: "Shopify & ecommerce operations support",
    bestFor: "Shopify and ecommerce teams managing growing support volume and order-related customer questions.",
    summary:
      "For Shopify and ecommerce operators whose support and fulfillment workflows are growing faster than their systems. We help you clean up queues, SOPs, and handoffs so your team delivers consistent, calm customer experiences at scale.",
    priority: true,
    heroSubtitle:
      "Clean up support queues, fulfillment handoffs, SOPs, and customer communication so growing order volume does not turn into daily firefighting.",
    microcopy:
      "We will spend 30 to 45 minutes mapping your Shopify support and operations workflow, then identify the clearest next step.",
    whoFor: [
      "Shopify brands whose support queue is growing faster than their current process.",
      "Ecommerce teams handling order issues, returns, fulfillment questions, and post-purchase updates reactively.",
      "Operators who need SOPs, templates, and clearer handoffs between support and fulfillment.",
      "Lean teams that want calmer customer experiences without adding unnecessary complexity.",
    ],
    workOn: ["Support queue triage", "Order issue workflows", "Refund, return, and fulfillment handoffs", "Support macros and SOPs", "Post-purchase customer communication"],
    problems: ["Order questions are handled differently each time", "Support macros and escalations are unclear", "Refund and return SOPs are missing", "Post-purchase follow-up depends on memory"],
    deliverables: ["Shopify support workflow review", "Order issue process cleanup", "Support macros and SOPs", "Escalation path documentation", "Retention-focused customer communication"],
    outcomes: ["Faster, more consistent customer responses", "Clearer order issue ownership", "Cleaner support documentation", "Better post-purchase customer experience"],
  },
  {
    slug: "customer-onboarding-workflows",
    icon: "flag",
    navBlurb: "Signup to first value, with clear owners",
    title: "Customer Onboarding Workflow Consulting",
    shortTitle: "Onboarding Workflow Cleanup",
    metadataTitle: "Customer Onboarding Workflow Consulting | Jesel Cura",
    description:
      "Customer onboarding workflow consulting for cleaner onboarding steps, handoffs, documentation, checklists, CRM visibility, and customer communication.",
    eyebrow: "Customer onboarding workflow consultant",
    bestFor: "Teams whose onboarding depends on manual reminders, unclear ownership, or inconsistent customer handoffs.",
    summary:
      "For SaaS and service teams where onboarding is spread across docs, emails, and manual reminders. We clarify ownership, standardize steps, and build practical workflows in your CRM and tools so more customers reach outcomes without chasing.",
    priority: true,
    heroSubtitle:
      "Clarify ownership, standardize onboarding steps, and create practical workflows inside your CRM and tools so customers reach outcomes without chasing.",
    microcopy:
      "We will spend 30 to 45 minutes mapping your onboarding workflow and identifying the clearest next step.",
    whoFor: [
      "SaaS and service teams where onboarding lives across docs, email, meetings, and manual reminders.",
      "Teams with inconsistent customer handoffs after signup, sale, or kickoff.",
      "Operators who need clearer activation steps, customer updates, and CRM visibility.",
      "Lean teams that want more customers reaching outcomes without adding more tools first.",
    ],
    workOn: ["Kickoff and handoff workflows", "Activation checklists", "CRM stages and next actions", "Customer update templates", "Blocker visibility and escalation notes"],
    problems: ["Onboarding varies by teammate", "Customers are unsure what happens next", "CRM stages do not show true status", "Sales or support handoffs lose context"],
    deliverables: ["Journey map", "Onboarding checklist", "CRM stage recommendations", "Customer communication templates", "Activation and handoff notes"],
    outcomes: ["Clearer path to first value", "Less manual chasing", "More consistent customer communication", "Better blocker visibility"],
  },
  {
    slug: "sop-consulting",
    icon: "clipboard",
    navBlurb: "Documentation your team actually uses",
    title: "SOP Consulting for Small Teams",
    shortTitle: "SOP Consulting",
    metadataTitle: "SOP Consulting for Small Teams | Jesel Cura",
    description:
      "SOP consulting for small teams that need repeatable workflows, documentation, handoff notes, checklists, and process clarity before delegating work.",
    eyebrow: "SOP consultant for small teams",
    bestFor: "Growing teams that keep reinventing the same work and need durable documentation.",
    summary:
      "For lean teams that keep reinventing the same work. We co-create SOPs that match how your team actually operates, reduce friction, and make recurring tasks easier to hand off and improve over time.",
    priority: true,
    heroSubtitle:
      "Create practical SOPs that match how your team actually works, reduce repeated questions, and make recurring tasks easier to hand off.",
    microcopy:
      "We will spend 30 to 45 minutes mapping the recurring work that needs documentation and the clearest next step.",
    whoFor: [
      "Lean teams that keep answering the same operational questions.",
      "Founders or managers who need to delegate recurring work more clearly.",
      "Teams with scattered documentation, stale SOPs, or process notes nobody uses.",
      "Operators who want practical documentation close to the work, not a heavy policy library.",
    ],
    workOn: ["Workflow documentation", "Handoff checklists", "Customer and internal templates", "Knowledge base structure", "SOP maintenance rhythms"],
    problems: ["SOPs are scattered or missing", "Work depends on memory", "New team members ramp slowly", "Handoffs do not have a source of truth"],
    deliverables: ["SOP audit", "Workflow documentation", "Handoff checklists", "Knowledge base structure", "Monthly maintenance rhythm"],
    outcomes: ["Reusable documentation", "Clearer delegation", "Less repeated explanation", "More consistent execution"],
  },
  {
    slug: "crm-workflow-cleanup",
    icon: "layers",
    navBlurb: "Stages that show the next action",
    title: "CRM Workflow Cleanup for Customer Success and Operations Teams",
    shortTitle: "CRM Workflow Cleanup",
    metadataTitle: "CRM Workflow Cleanup for CS Teams | Jesel Cura",
    description:
      "CRM workflow cleanup for cleaner records, better ownership, reliable follow-ups, lifecycle visibility, handoffs, and customer success operations.",
    eyebrow: "CRM workflow cleanup",
    bestFor: "Teams that need to trust customer status, ownership, next steps, and follow-up visibility.",
    summary:
      "Cleaner records, better ownership, reliable follow-ups, and lifecycle visibility for teams that need to trust what the CRM says.",
    problems: ["CRM records are stale", "Fields do not support action", "Customer owner is unclear", "Follow-up lives in side spreadsheets"],
    deliverables: ["Field and stage recommendations", "Customer status definitions", "Follow-up views", "CRM hygiene routine", "Ownership map"],
    outcomes: ["More trustworthy CRM visibility", "Clearer next actions", "Less duplicate tracking", "Better lifecycle follow-through"],
  },
  {
    slug: "support-operations-consulting",
    icon: "headset",
    navBlurb: "Triage, escalation, and follow-up",
    title: "Support Operations Consulting for Lean Teams",
    shortTitle: "Support Operations Consulting",
    metadataTitle: "Support Operations Consulting for Lean Teams | Jesel Cura",
    description:
      "Support operations consulting for inbox flows, ticket routing, escalation paths, response consistency, macros, SOPs, and support documentation.",
    eyebrow: "Support operations consultant",
    bestFor: "Teams that want customers to get clearer answers faster without making support feel robotic.",
    summary:
      "Inbox flows, ticket routing, escalation paths, response consistency, and support documentation for lean teams.",
    problems: ["Support answers vary", "Escalations are unclear", "Macros are missing or stale", "Support insights do not feed operations"],
    deliverables: ["Support category map", "Escalation workflow", "Response templates", "Support SOPs", "Quality review rhythm"],
    outcomes: ["More consistent answers", "Faster handoffs", "Cleaner documentation", "Better support visibility"],
  },
  {
    slug: "ecommerce-operations-consultant",
    icon: "trend",
    navBlurb: "Back-office systems before you scale",
    title: "Ecommerce Operations Consultant for Growing Teams",
    shortTitle: "Ecommerce Operations Consultant",
    metadataTitle: "Ecommerce Operations Consultant | Jesel Cura",
    description:
      "Ecommerce operations consulting for back-office workflows, support operations, customer communication, fulfillment handoffs, SOPs, and process documentation.",
    eyebrow: "Ecommerce operations consultant",
    bestFor: "Ecommerce teams that need calmer back-office workflows and stronger customer operations.",
    summary:
      "Back-office workflows, support operations, customer communication, fulfillment handoffs, and process documentation for growing ecommerce teams.",
    problems: ["Fulfillment handoffs are messy", "Customer issues are reactive", "Back-office steps are undocumented", "Reporting does not show recurring issues"],
    deliverables: ["Back-office workflow review", "Fulfillment handoff map", "Customer communication templates", "Process documentation", "Issue tracking rhythm"],
    outcomes: ["Calmer post-purchase operations", "Clearer internal handoffs", "More reliable follow-up", "Better operational visibility"],
  },
  {
    slug: "operations-audit",
    icon: "search",
    navBlurb: "Map the friction, get a 30/60/90 plan",
    title: "Customer Success and Operations Audit",
    shortTitle: "Operations Audit",
    metadataTitle: "SaaS and Ecommerce Operations Audit | Jesel Cura",
    description:
      "Find gaps in onboarding, support workflows, SOPs, CRM visibility, escalation paths, ownership, and retention follow-through.",
    eyebrow: "Operations audit",
    bestFor: "Teams that know something is slowing down onboarding, support, or internal workflows but need clarity on what to fix first.",
    summary:
      "A focused diagnostic for customer-facing operations, ending with a prioritized action plan your team can use.",
    problems: ["The team knows friction exists but not where to start", "Workflow problems cross tools or people", "SOPs are out of date", "Customer handoffs lose context"],
    deliverables: ["Workflow review", "Bottleneck identification", "Support and onboarding process assessment", "SOP and documentation review", "Prioritized action plan"],
    outcomes: ["Clearer fix priorities", "Better view of workflow gaps", "Practical next steps", "A cleaner path into implementation"],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export const primaryServices = services.filter((service) => service.priority);
