export type BlogPost = {
  slug: string;
  title: string;
  metadataTitle?: string;
  metadataDescription?: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  body: { heading?: string; paragraphs: string[]; callout?: string }[];
  relatedLinks: { label: string; href: string }[];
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
        heading: "Start with the workflow that keeps repeating",
        paragraphs: [
          "SOPs for scaling teams should begin with the recurring work that creates risk, customer friction, or repeated questions. Focus first on onboarding, support escalations, CRM updates, fulfillment handoffs, and recurring admin work.",
          "A useful SOP explains the trigger, owner, steps, definition of done, exceptions, and where the completed work should be documented.",
        ],
      },
      {
        heading: "Why SOPs fail",
        paragraphs: [
          "Documentation usually fails when it is written away from the work. A long policy page will not help a teammate resolve a customer question faster if the answer is buried three clicks away.",
          "The best process notes are specific, close to the tool, and easy to scan during a real task. They show what to do, what to check, and when to escalate.",
        ],
      },
      {
        heading: "A practical SOP framework",
        paragraphs: [
          "Start every SOP with the same small structure: when this process starts, who owns it, what steps happen, what good completion looks like, and what exceptions require judgment.",
          "Add templates, screenshots, CRM views, and examples only where they help someone act. Keep the page short enough that a teammate can use it during the work itself.",
        ],
      },
      {
        heading: "Common mistakes",
        paragraphs: [
          "Avoid documenting every possible edge case before the core workflow is clear. Teams need a reliable default path first, then escalation notes for the situations that need judgment.",
          "Review SOPs monthly and retire anything stale. Better documentation should help teams delegate, improve consistency, and protect customer experience during growth.",
        ],
      },
      {
        heading: "When to ask for help",
        paragraphs: [
          "If SOPs are missing because the team is too busy doing the work, start with a focused process cleanup. A practical SOP consulting pass can turn repeated questions into reusable systems without overbuilding documentation.",
        ],
      },
    ],
    relatedLinks: [
      { label: "Explore SOP consulting", href: "/sop-consulting" },
      { label: "Compare services", href: "/services" },
      { label: "Book a call", href: "/contact" },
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
      {
        heading: "Why the problem happens",
        paragraphs: [
          "Remote work exposes every unclear handoff. If a customer issue, onboarding blocker, or internal task does not have a visible owner, the team often waits for the next meeting instead of moving the work forward.",
          "The fix is not a heavier meeting calendar. The fix is a simple operating system for priorities, decisions, blockers, and next actions.",
        ],
      },
      {
        heading: "A weekly rhythm that works",
        paragraphs: [
          "Start the week by naming the customer-facing priorities that matter most. Midweek, check blockers and handoffs. End the week by closing loops, documenting decisions, and moving unfinished work into a clear next step.",
          "Use one shared place for customer risks, open questions, and ownership. The rhythm should make the work easier to see, not create another place to maintain.",
        ],
      },
      {
        heading: "Example workflow",
        paragraphs: [
          "A lean customer success team might review new onboardings on Monday, check activation blockers on Wednesday, and summarize open customer risks on Friday. Each update names the owner, customer status, next action, and due date.",
          "That simple cadence gives founders and operators enough visibility to help without pulling every detail into a meeting.",
        ],
      },
      {
        heading: "Common mistakes",
        paragraphs: [
          "Do not create a rhythm that only leaders can maintain. If updates take too long, people will skip them. Keep the format short, reusable, and tied to actual decisions.",
          "Do not let operating rhythms become status theater. The point is to surface blockers, close loops, and protect customer experience.",
        ],
      },
      {
        heading: "When to ask for help",
        paragraphs: [
          "If customer work lives across Slack, email, CRM notes, and memory, an operations audit can help identify the few routines that will create the most clarity first.",
        ],
      },
    ],
    relatedLinks: [
      { label: "Review operations audit", href: "/operations-audit" },
      { label: "Improve support operations", href: "/support-operations-consulting" },
      { label: "Book a call", href: "/contact" },
    ],
  },
  {
    slug: "real-estate-operations-reduce-friction",
    title: "How Real Estate Operations Teams Can Reduce Friction",
    metadataTitle: "Reduce Real Estate Operations Friction | Jesel Cura",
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
      {
        heading: "Why the problem happens",
        paragraphs: [
          "Real estate operations involve a lot of handoffs. A maintenance request can touch a tenant, property manager, vendor, owner, accounting process, and follow-up note before it is truly complete.",
          "When the workflow is not documented, teams rely on personal memory. That makes service quality harder to maintain as volume increases.",
        ],
      },
      {
        heading: "A practical cleanup framework",
        paragraphs: [
          "Start by mapping the work that creates the most repeated questions. Common examples include maintenance intake, vendor follow-up, leasing documents, owner updates, renewal reminders, and open issue tracking.",
          "For each workflow, define the trigger, owner, next action, communication template, escalation point, and completion note. Keep the process simple enough to use during a busy day.",
        ],
      },
      {
        heading: "Example workflow",
        paragraphs: [
          "For maintenance coordination, the team can use one intake checklist, one vendor status field, one owner update template, and one closeout note. Everyone can see what happened, what is waiting, and who owns the next step.",
          "This kind of structure reduces repeated searching and helps customer communication feel more consistent.",
        ],
      },
      {
        heading: "Common mistakes",
        paragraphs: [
          "Do not document real estate workflows only after something goes wrong. The best time to simplify recurring work is before the team is buried in exceptions.",
          "Avoid creating too many status labels. A small set of clear statuses is easier to maintain than a detailed taxonomy nobody trusts.",
        ],
      },
      {
        heading: "When to ask for help",
        paragraphs: [
          "If vendor coordination, tenant updates, or owner communication keep falling through the cracks, start with a focused workflow review before adding more software.",
        ],
      },
    ],
    relatedLinks: [
      { label: "Start with an operations audit", href: "/operations-audit" },
      { label: "Explore CRM workflow cleanup", href: "/crm-workflow-cleanup" },
      { label: "Book a call", href: "/contact" },
    ],
  },
  {
    slug: "ecommerce-back-office-operations",
    title: "Ecommerce Back-Office Operations: What to Clean Up Before Scaling",
    metadataTitle: "Ecommerce Back-Office Operations Cleanup | Jesel Cura",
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
      {
        heading: "Why the problem happens",
        paragraphs: [
          "Small ecommerce teams often build operations around helpful people instead of durable systems. That works for a while, but growing order volume makes every unclear handoff more expensive.",
          "The back office needs simple rules for order questions, returns, fulfillment exceptions, payment issues, and customer follow-up before those issues become daily firefighting.",
        ],
      },
      {
        heading: "A practical checklist",
        paragraphs: [
          "Review your most common support categories, the Shopify fields your team uses, the tags that trigger follow-up, and the handoff between customer support and fulfillment.",
          "Then document the default response, owner, escalation path, and completion note for each recurring issue. This gives the team a calmer path through repetitive work.",
        ],
      },
      {
        heading: "Example workflow",
        paragraphs: [
          "For a delayed order, the support workflow can include Shopify lookup steps, fulfillment contact rules, a customer update template, a follow-up reminder, and a closeout note once the issue is resolved.",
          "That structure helps teams answer customers clearly without making every case a custom decision.",
        ],
      },
      {
        heading: "Common mistakes",
        paragraphs: [
          "Do not wait for a support backlog to prove that operations need attention. Messy tags, missing macros, and unclear ownership are easier to fix before peak volume.",
          "Avoid creating SOPs that ignore the actual Shopify workflow. Documentation should match the screens, fields, and decisions your team already uses.",
        ],
      },
      {
        heading: "When to ask for help",
        paragraphs: [
          "If order issues, returns, and post-purchase questions are handled differently by each teammate, ecommerce operations consulting can help create a cleaner operating baseline.",
        ],
      },
    ],
    relatedLinks: [
      { label: "Explore ecommerce operations consulting", href: "/ecommerce-operations-consultant" },
      { label: "Clean up Shopify operations", href: "/shopify-operations-support" },
      { label: "Book a call", href: "/contact" },
    ],
  },
  {
    slug: "improve-saas-customer-onboarding",
    title: "How to Improve SaaS Customer Onboarding Without Adding More Tools",
    metadataTitle: "Improve SaaS Customer Onboarding | Jesel Cura",
    metadataDescription:
      "Improve SaaS onboarding by clarifying ownership, checklists, customer communication, CRM stages, and activation workflows before adding tools.",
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
      {
        heading: "Why onboarding breaks down",
        paragraphs: [
          "SaaS onboarding often gets messy when sales handoff notes, kickoff tasks, product setup, training, and success follow-up live in different places. Customers feel the gaps even when the team is working hard.",
          "Before adding more tools, clarify the workflow that should happen every time a customer moves from signed to active.",
        ],
      },
      {
        heading: "A practical onboarding framework",
        paragraphs: [
          "Map the handoff, kickoff, setup, activation, blocker review, and first value moments. For each step, name the owner, customer-facing message, internal task, CRM status, and completion signal.",
          "Use checklists for repeatable steps and leave space for human judgment where the customer context matters.",
        ],
      },
      {
        heading: "Example workflow",
        paragraphs: [
          "A lean SaaS team can use one handoff summary, one onboarding checklist, one activation status, and one weekly blocker review. The team knows what is waiting, customers know what happens next, and founders can see risk earlier.",
        ],
      },
      {
        heading: "Common mistakes",
        paragraphs: [
          "Do not confuse more customer emails with better onboarding. Communication helps only when the internal workflow is clear enough to support what the email promises.",
          "Do not let CRM stages describe hopes instead of reality. Customer status should tell the team what action is needed next.",
        ],
      },
      {
        heading: "When to ask for help",
        paragraphs: [
          "If onboarding quality depends on who happens to run the account, a focused onboarding workflow cleanup can bring the steps, templates, and CRM visibility into one practical system.",
        ],
      },
    ],
    relatedLinks: [
      { label: "Improve onboarding workflows", href: "/customer-onboarding-workflows" },
      { label: "Explore fractional CS support", href: "/fractional-customer-success-manager" },
      { label: "Book a call", href: "/contact" },
    ],
  },
  {
    slug: "shopify-customer-support-workflow-checklist",
    title: "Shopify Customer Support Workflow Checklist for Small Ecommerce Teams",
    metadataTitle: "Shopify Support Workflow Checklist | Jesel Cura",
    metadataDescription:
      "A Shopify support workflow checklist for small ecommerce teams improving SOPs, order issues, escalations, and post-purchase experience.",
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
      {
        heading: "Why Shopify support gets reactive",
        paragraphs: [
          "Shopify support becomes reactive when order details, customer context, fulfillment updates, and refund rules live in separate places. The support team can answer faster only when the operating path is clear.",
          "A support workflow gives teammates a shared way to investigate, respond, escalate, and close the loop.",
        ],
      },
      {
        heading: "A practical workflow checklist",
        paragraphs: [
          "For each common ticket type, document the Shopify lookup steps, the customer response template, the escalation rule, the internal owner, and the follow-up requirement.",
          "Keep macros human and editable. The goal is consistency, not robotic customer communication.",
        ],
      },
      {
        heading: "Example workflow",
        paragraphs: [
          "For a missing item ticket, the workflow can include order lookup, fulfillment verification, photo or customer detail request, escalation to the correct owner, response template, and follow-up reminder.",
          "That gives the team a reliable path while still allowing judgment for unusual customer situations.",
        ],
      },
      {
        heading: "Common mistakes",
        paragraphs: [
          "Do not build macros before defining escalation. A fast reply that sends the issue to the wrong person still creates friction.",
          "Do not let tags multiply without rules. Every tag should help someone make a decision or find a pattern.",
        ],
      },
      {
        heading: "When to ask for help",
        paragraphs: [
          "If Shopify support depends on one person knowing where everything lives, operations support can turn that knowledge into SOPs, templates, and clearer ownership.",
        ],
      },
    ],
    relatedLinks: [
      { label: "Explore Shopify operations support", href: "/shopify-operations-support" },
      { label: "Improve support operations", href: "/support-operations-consulting" },
      { label: "Book a call", href: "/contact" },
    ],
  },
];

export function getPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
