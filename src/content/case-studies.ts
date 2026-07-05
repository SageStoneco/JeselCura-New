export type CaseStudy = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  problem: string;
  changed: string[];
  outcome: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "saas-onboarding-workflow-case-study",
    title: "SaaS Customer Onboarding Workflow Case Study",
    category: "SaaS customer success",
    excerpt:
      "A placeholder proof page for a SaaS team that needs a clearer onboarding workflow, customer handoffs, activation checklist, SOPs, and CRM follow-up rhythm.",
    problem:
      "A SaaS customer onboarding workflow depended on manual reminders, scattered notes, and inconsistent handoffs after signup.",
    changed: [
      "Reviewed the customer journey from signup through first value and ongoing support.",
      "Audited onboarding emails, kickoff steps, CRM fields, task ownership, and internal handoffs.",
      "Created an onboarding checklist, customer communication templates, and SOP notes for recurring steps.",
    ],
    outcome:
      "A clearer onboarding workflow with defined ownership, customer statuses, and next actions. Add verified metrics only when real client data is approved.",
  },
  {
    slug: "shopify-support-operations-case-study",
    title: "Shopify Support Operations Case Study",
    category: "Shopify operations support",
    excerpt:
      "A placeholder proof page for a Shopify or ecommerce team improving order issue handling, support SOPs, post-purchase communication, and escalation workflows.",
    problem:
      "Shopify support operations were handled reactively across order issues, fulfillment questions, returns, payment exceptions, and customer updates.",
    changed: [
      "Reviewed common support tickets, Shopify order workflows, fulfillment handoffs, escalation paths, and customer templates.",
      "Documented support SOPs for recurring order issues, refund or return scenarios, and post-purchase updates.",
      "Created checklist-style workflows for triage, ownership, resolution, and follow-up.",
    ],
    outcome:
      "A stronger Shopify customer support workflow with clearer triage, escalation, and follow-up steps. Add verified outcomes only when approved.",
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}
