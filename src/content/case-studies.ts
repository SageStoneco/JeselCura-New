export type CaseStudy = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  metadataDescription?: string;
  context: string;
  problem: string;
  changed: string[];
  outcome: string;
  learnings: string[];
  resultSnapshot: string[];
  /** Written per engagement. These were previously hardcoded in the template,
   *  so both case studies advertised the same four outputs. */
  deliverables: string[];
  relatedLinks: { label: string; href: string }[];
  /**
   * Before/after numbers for the results strip. Leave empty until the figures
   * are confirmed with the client (PRODUCT.md: never invent numbers). Ranges
   * and approximations are fine ("~14 days"); anonymized is fine.
   */
  metrics?: { label: string; before: string; after: string; note?: string }[];
  /** ISO date the engagement wrapped, used for Article schema. */
  datePublished?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "saas-onboarding-workflow-case-study",
    title: "SaaS Customer Onboarding Workflow Case Study",
    category: "SaaS customer success",
    excerpt:
      "A privacy-safe workflow example for a SaaS team that needs clearer onboarding, customer handoffs, activation checklists, SOPs, and CRM follow-up rhythm.",
    context:
      "A lean SaaS team with founder involvement, shared CRM notes, manual onboarding reminders, and support handoffs spread across several tools.",
    problem:
      "A SaaS customer onboarding workflow depended on manual reminders, scattered notes, and inconsistent handoffs after signup.",
    changed: [
      "Reviewed the customer journey from signup through first value and ongoing support.",
      "Audited onboarding emails, kickoff steps, CRM fields, task ownership, and internal handoffs.",
      "Created an onboarding checklist, customer communication templates, and SOP notes for recurring steps.",
    ],
    outcome:
      "A clearer onboarding workflow with defined ownership, customer statuses, and next actions, and a founder who is no longer the routing layer for every new account.",
    resultSnapshot: [
      "Defined customer status and next-action ownership.",
      "Created reusable onboarding checklist and customer update templates.",
      "Reduced reliance on founder memory for recurring follow-up.",
    ],
    deliverables: [
      "Signup-to-first-value journey map with the drop-off points marked",
      "Onboarding checklist with a named owner and definition of done per step",
      "CRM stage set rebuilt around next action rather than lifecycle phase",
      "Kickoff and check-in email templates for the recurring customer updates",
      "SOP notes for the steps that repeat on every new account",
    ],
    learnings: [
      "Activation is easier to support when the team agrees on what first value means.",
      "CRM stages should show the next action, not just the customer's broad lifecycle phase.",
      "Onboarding templates work best when they are paired with owner and blocker visibility.",
    ],
    relatedLinks: [
      { label: "Improve onboarding workflows", href: "/customer-onboarding-workflows" },
      { label: "Explore fractional CS support", href: "/fractional-customer-success-manager" },
      { label: "Book a call", href: "/contact" },
    ],
  },
  {
    slug: "shopify-support-operations-case-study",
    title: "Shopify Support Operations Case Study",
    category: "Shopify operations support",
    excerpt:
      "A privacy-safe workflow example for a Shopify or ecommerce team improving order issue handling, support SOPs, post-purchase communication, and escalation workflows.",
    metadataDescription:
      "A privacy-safe Shopify workflow example for improving order issue handling, support SOPs, post-purchase communication, and escalations.",
    context:
      "A growing Shopify operation with support, fulfillment, payment, and customer update questions moving through a lean team.",
    problem:
      "Shopify support operations were handled reactively across order issues, fulfillment questions, returns, payment exceptions, and customer updates.",
    changed: [
      "Reviewed common support tickets, Shopify order workflows, fulfillment handoffs, escalation paths, and customer templates.",
      "Documented support SOPs for recurring order issues, refund or return scenarios, and post-purchase updates.",
      "Created checklist-style workflows for triage, ownership, resolution, and follow-up.",
    ],
    outcome:
      "A stronger Shopify customer support workflow with clearer triage, escalation, and follow-up steps, so order exceptions stop ageing quietly in the queue.",
    resultSnapshot: [
      "Clarified support categories, ownership, and escalation rules.",
      "Documented recurring order issue and post-purchase workflows.",
      "Created calmer follow-up steps for customer-facing exceptions.",
    ],
    deliverables: [
      "Ticket category set mapped to owner, template, and escalation rule",
      "Support SOPs for refunds, returns, and payment exceptions",
      "Triage checklist that follows the Shopify order lookup path",
      "Post-purchase update templates for delays and fulfillment issues",
      "Follow-up rota so exceptions are chased before they age",
    ],
    learnings: [
      "Support categories should connect directly to ownership, templates, and escalation rules.",
      "Shopify workflows are easier to maintain when documentation follows the order lookup path.",
      "Post-purchase communication improves when follow-up steps are visible before issues age.",
    ],
    relatedLinks: [
      { label: "Clean up Shopify operations", href: "/shopify-operations-support" },
      { label: "Improve support operations", href: "/support-operations-consulting" },
      { label: "Book a call", href: "/contact" },
    ],
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}
