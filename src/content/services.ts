export type ServicePage = {
  slug: string;
  title: string;
  shortTitle: string;
  metadataTitle: string;
  description: string;
  eyebrow: string;
  bestFor: string;
  summary: string;
  problems: string[];
  deliverables: string[];
  outcomes: string[];
};

export const services: ServicePage[] = [
  {
    slug: "fractional-customer-success-manager",
    title: "Fractional Customer Success Manager for Lean SaaS & Ecommerce Teams",
    shortTitle: "Fractional CS Leadership",
    metadataTitle: "Fractional Customer Success Manager for Lean SaaS & Ecommerce Teams | Jesel Cura",
    description:
      "Ongoing fractional customer success manager support for SaaS, Shopify, and ecommerce teams that need onboarding, support operations, SOPs, CRM visibility, and retention routines without hiring full time.",
    eyebrow: "Fractional customer success manager",
    bestFor: "Lean teams that need ongoing customer success and operations support without another full-time hire.",
    summary:
      "Ongoing support for cleaner onboarding, stronger customer handoffs, reliable follow-up, CRM visibility, and customer success routines.",
    problems: ["Founder still owns repeat customer work", "Customer status is hard to see", "Support and onboarding handoffs vary", "Retention follow-up happens reactively"],
    deliverables: ["CS operating rhythm", "Onboarding and retention workflow support", "Support process improvement", "SOP and CRM cleanup", "Weekly execution and follow-through"],
    outcomes: ["Less founder dependency", "Clearer customer ownership", "More consistent customer communication", "Practical systems the team can maintain"],
  },

  {
    slug: "customer-success-operations-consultant",
    title: "Customer Success Operations Consultant for Workflow and Systems Cleanup",
    shortTitle: "CS Operations Consulting",
    metadataTitle: "Customer Success Operations Consultant for SaaS & Ecommerce | Jesel Cura",
    description:
      "Customer success operations consulting focused on lifecycle architecture, process mapping, CRM workflows, documentation, escalation design, reporting routines, and customer handoff structure.",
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
    title: "Shopify Operations Support for Growing Ecommerce Teams",
    shortTitle: "Shopify Operations Support",
    metadataTitle: "Shopify Operations Support for Growing Ecommerce Teams | Jesel Cura",
    description:
      "Shopify operations support for support workflows, order and customer handoffs, inbox organization, repeatable support processes, SOPs, and customer experience operations.",
    eyebrow: "Shopify operations support",
    bestFor: "Shopify and ecommerce teams managing growing support volume and order-related customer questions.",
    summary:
      "Support workflows, order and customer handoffs, inbox organization, repeatable support processes, and customer experience operations.",
    problems: ["Order questions are handled differently each time", "Support macros and escalations are unclear", "Refund and return SOPs are missing", "Post-purchase follow-up depends on memory"],
    deliverables: ["Shopify support workflow review", "Order issue process cleanup", "Support macros and SOPs", "Escalation path documentation", "Retention-focused customer communication"],
    outcomes: ["Faster, more consistent customer responses", "Clearer order issue ownership", "Cleaner support documentation", "Better post-purchase customer experience"],
  },
  {
    slug: "customer-onboarding-workflows",
    title: "Customer Onboarding Workflow Consulting",
    shortTitle: "Onboarding Workflow Cleanup",
    metadataTitle: "Customer Onboarding Workflow Consulting | Jesel Cura",
    description:
      "Customer onboarding workflow consulting for cleaner onboarding steps, handoffs, documentation, checklists, CRM visibility, and customer communication.",
    eyebrow: "Customer onboarding workflow consultant",
    bestFor: "Teams whose onboarding depends on manual reminders, unclear ownership, or inconsistent customer handoffs.",
    summary:
      "Cleaner onboarding steps, handoffs, documentation, checklists, and visibility so customers understand what happens next.",
    problems: ["Onboarding varies by teammate", "Customers are unsure what happens next", "CRM stages do not show true status", "Sales or support handoffs lose context"],
    deliverables: ["Journey map", "Onboarding checklist", "CRM stage recommendations", "Customer communication templates", "Activation and handoff notes"],
    outcomes: ["Clearer path to first value", "Less manual chasing", "More consistent customer communication", "Better blocker visibility"],
  },
  {
    slug: "sop-consulting",
    title: "SOP Consulting for Small Teams",
    shortTitle: "SOP Consulting",
    metadataTitle: "SOP Consulting for Small Teams | Jesel Cura",
    description:
      "SOP consulting for small teams that need repeatable workflows, documentation, handoff notes, checklists, and process clarity before delegating work.",
    eyebrow: "SOP consultant for small teams",
    bestFor: "Growing teams that keep reinventing the same work and need durable documentation.",
    summary:
      "Document repeatable workflows so growing teams can delegate more clearly without burying people in process nobody uses.",
    problems: ["SOPs are scattered or missing", "Work depends on memory", "New team members ramp slowly", "Handoffs do not have a source of truth"],
    deliverables: ["SOP audit", "Workflow documentation", "Handoff checklists", "Knowledge base structure", "Monthly maintenance rhythm"],
    outcomes: ["Reusable documentation", "Clearer delegation", "Less repeated explanation", "More consistent execution"],
  },
  {
    slug: "crm-workflow-cleanup",
    title: "CRM Workflow Cleanup for Customer Success and Operations Teams",
    shortTitle: "CRM Workflow Cleanup",
    metadataTitle: "CRM Workflow Cleanup for Customer Success and Operations Teams | Jesel Cura",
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
    title: "Ecommerce Operations Consultant for Growing Teams",
    shortTitle: "Ecommerce Operations Consultant",
    metadataTitle: "Ecommerce Operations Consultant for Growing Teams | Jesel Cura",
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
    title: "Customer Success and Operations Audit",
    shortTitle: "Operations Audit",
    metadataTitle: "Customer Success Operations Audit for SaaS & Ecommerce | Jesel Cura",
    description:
      "Identify gaps in customer onboarding, support workflows, SOPs, CRM visibility, escalation paths, ownership, and retention follow-through with a focused operations audit.",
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
