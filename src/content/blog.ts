export type BlogPost = {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  body: { heading?: string; paragraphs: string[]; callout?: string }[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "build-sops-that-help-your-team-scale",
    title: "How to Build SOPs That Help Your Team Scale",
    category: "SOPs and process improvement",
    date: "July 5, 2026",
    readTime: "7 min read",
    excerpt: "A practical guide to building SOPs for scaling teams without creating documentation nobody uses.",
    body: [
      {
        heading: "Start with the workflow",
        paragraphs: [
          "SOPs for scaling teams should begin with the recurring work that creates risk, customer friction, or repeated questions. Focus first on onboarding, support escalations, CRM updates, fulfillment handoffs, and recurring admin work.",
          "A useful SOP explains the trigger, owner, steps, definition of done, exceptions, and where the completed work should be documented.",
        ],
      },
      {
        heading: "Make SOPs usable",
        paragraphs: [
          "Keep documentation short, searchable, and close to the tools where work happens. Link templates, screenshots, examples, and escalation rules so teammates can act without asking the founder each time.",
          "Review SOPs monthly and retire anything stale. Better documentation should help teams delegate, improve consistency, and protect customer experience during growth.",
        ],
      },
    ],
  },
  {
    slug: "operating-rhythms-for-remote-teams",
    title: "Operating Rhythms for Remote Teams",
    category: "Remote team leadership",
    date: "July 5, 2026",
    readTime: "7 min read",
    excerpt: "How remote teams can use operating rhythms to clarify ownership, follow-ups, customer work, and weekly priorities.",
    body: [
      {
        heading: "Why rhythms matter",
        paragraphs: [
          "Remote team operating rhythms reduce ambiguity. They define when priorities are reviewed, where updates live, who owns follow-up, and how customer-facing issues move from discovery to resolution.",
          "Without a rhythm, remote teams often replace clarity with more meetings. The goal is reliable visibility.",
        ],
      },
    ],
  },
  {
    slug: "real-estate-operations-reduce-friction",
    title: "How Real Estate Operations Teams Can Reduce Friction",
    category: "Real estate operations",
    date: "July 5, 2026",
    readTime: "7 min read",
    excerpt: "Privacy-safe operational improvements for real estate teams that need clearer handoffs, vendor coordination, and recurring process documentation.",
    body: [
      {
        heading: "Find the friction points",
        paragraphs: [
          "Real estate operations support often improves tenant communication, vendor coordination, maintenance workflows, owner updates, leasing administration, and recurring compliance follow-up.",
          "Friction usually appears when tasks cross people or systems and nobody owns the next visible step.",
        ],
      },
    ],
  },
  {
    slug: "ecommerce-back-office-operations",
    title: "Ecommerce Back-Office Operations: What to Clean Up Before Scaling",
    category: "Ecommerce operations",
    date: "July 5, 2026",
    readTime: "7 min read",
    excerpt: "A checklist for ecommerce back-office operations, including support workflows, customer communication, fulfillment handoffs, SOPs, and CRM cleanup.",
    body: [
      {
        heading: "Clean up before volume increases",
        paragraphs: [
          "Ecommerce back-office operations become harder to fix after order volume grows. Before scaling, review support categories, Shopify routines, fulfillment handoffs, refund and return SOPs, customer tags, and open-loop follow-up.",
        ],
      },
    ],
  },
  {
    slug: "improve-saas-customer-onboarding",
    title: "How to Improve SaaS Customer Onboarding Without Adding More Tools",
    category: "Customer success",
    date: "June 28, 2026",
    readTime: "9 min read",
    excerpt: "A practical guide to improving SaaS customer onboarding by clarifying ownership, checklists, customer communication, CRM stages, and activation workflows before buying another platform.",
    body: [
      {
        heading: "Start by defining what activated means",
        paragraphs: [
          "Onboarding cannot be improved until the team agrees on the destination. Write the activation definition in plain language, then list the customer actions, internal actions, and support moments required to get there.",
          "If a step does not help the customer reach first value, it may be noise.",
        ],
        callout: "Improve the workflow first. Add tools only after the process is clear.",
      },
    ],
  },
  {
    slug: "shopify-customer-support-workflow-checklist",
    title: "Shopify Customer Support Workflow Checklist for Small Ecommerce Teams",
    category: "Ecommerce operations",
    date: "June 28, 2026",
    readTime: "9 min read",
    excerpt: "A practical Shopify customer support workflow checklist for small ecommerce teams improving support SOPs, order issue handling, escalations, and post-purchase customer experience.",
    body: [
      {
        heading: "Define support categories before you write SOPs",
        paragraphs: [
          "Start by grouping the support work your team sees most often. Common categories include order status, address changes, damaged or missing items, returns, refund requests, payment questions, product questions, and fulfillment delays.",
          "Each category should have a clear owner, response template, Shopify lookup steps, escalation rule, and definition of done.",
        ],
        callout: "A calm support queue usually starts with clear operations, not faster typing.",
      },
    ],
  },
];

export function getPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
