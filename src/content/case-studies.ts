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
  relatedLinks: { label: string; href: string }[];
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
      "A clearer onboarding workflow with defined ownership, customer statuses, and next actions. Results are framed qualitatively to protect client confidentiality.",
    resultSnapshot: [
      "Defined customer status and next-action ownership.",
      "Created reusable onboarding checklist and customer update templates.",
      "Reduced reliance on founder memory for recurring follow-up.",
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
      "A stronger Shopify customer support workflow with clearer triage, escalation, and follow-up steps. Results are framed qualitatively to protect client confidentiality.",
    resultSnapshot: [
      "Clarified support categories, ownership, and escalation rules.",
      "Documented recurring order issue and post-purchase workflows.",
      "Created calmer follow-up steps for customer-facing exceptions.",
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
