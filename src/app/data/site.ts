import type { ReactNode } from "react";
// Single source of truth for site content. Copy is grounded in Jesel Cura's real
// background and mirrors the approved website copy + SEO structure. No fabricated
// metrics — outcomes are described qualitatively.

export const img = (id: string, w = 1200, h = 800) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&auto=format&q=80`;

export type NavLink = { label: string; to: string };

export const navLinks: NavLink[] = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Experience", to: "/experience" },
  { label: "Case Studies", to: "/case-studies" },
  { label: "FAQ", to: "/faq" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
];

// --- SEO metadata pack ------------------------------------------------------
export const seo = {
  home: {
    path: "/",
    title: "Fractional Customer Success & Operations Consultant | Jesel Cura",
    description:
      "I help SaaS and e-commerce teams improve onboarding, support workflows, SOPs, customer retention, and day-to-day operations through fractional customer success and operations support.",
    ogDescription:
      "Fractional customer success and operations support for SaaS and e-commerce teams that need cleaner onboarding, support workflows, SOPs, and retention operations.",
    twitterDescription:
      "Fractional customer success and operations support for SaaS and e-commerce teams that need cleaner onboarding, support workflows, SOPs, and retention operations.",
  },
  about: {
    path: "/about",
    title: "About Jesel Cura | Fractional Customer Success & Operations Consultant",
    description:
      "Learn how Jesel Cura helps SaaS, Shopify, and e-commerce businesses improve customer onboarding, support workflows, SOPs, retention, and operational consistency.",
    ogDescription:
      "Learn about Jesel Cura’s approach to customer success, support operations, onboarding workflows, SOPs, and operational support for SaaS and e-commerce teams.",
    twitterDescription:
      "Learn about Jesel Cura’s approach to customer success, support operations, onboarding workflows, SOPs, and operational support for SaaS and e-commerce teams.",
  },
  expertise: {
    title: "Customer Success & Operations Consulting Services | Jesel Cura",
    description:
      "Explore operations audits, optimization sprints, onboarding support, SOP development, and fractional customer success operations support for SaaS and e-commerce teams.",
    path: "/services",
    ogDescription:
      "Operations audits, optimization sprints, onboarding workflow support, SOP development, and fractional CS operations support for SaaS and e-commerce teams.",
    twitterDescription:
      "Operations audits, optimization sprints, onboarding workflow support, SOP development, and fractional CS operations support for SaaS and e-commerce teams.",
  },
  experience: {
    path: "/experience",
    title: "Customer Success & Operations Experience | Jesel Cura",
    description:
      "Explore Jesel Cura's experience across customer success, onboarding, support workflows, SOPs, Shopify operations, and operational execution.",
  },
  caseStudies: {
    path: "/case-studies",
    title: "Customer Success & Operations Case Studies | Jesel Cura",
    description:
      "See how Jesel Cura helps SaaS and e-commerce teams improve onboarding, support operations, SOPs, retention workflows, and customer experience.",
    ogDescription:
      "Case studies showing how SaaS and e-commerce teams improve customer onboarding, support workflows, SOPs, and operations with Jesel Cura.",
    twitterDescription:
      "Case studies showing how SaaS and e-commerce teams improve customer onboarding, support workflows, SOPs, and operations with Jesel Cura.",
  },
  faq: {
    path: "/faq",
    title: "Customer Success & Operations Consulting FAQ | Jesel Cura",
    description:
      "Get answers about working with Jesel Cura for customer success consulting, onboarding workflows, support operations, Shopify operations, SOPs, and fractional support.",
    ogDescription:
      "Answers about customer success consulting, support operations, onboarding workflows, SOP development, Shopify operations, and working with Jesel Cura.",
    twitterDescription:
      "Answers about customer success consulting, support operations, onboarding workflows, SOP development, Shopify operations, and working with Jesel Cura.",
  },
  blog: {
    path: "/blog",
    title: "Customer Success & Operations Insights | Jesel Cura Blog",
    description:
      "Practical articles on onboarding, support operations, SOPs, retention workflows, Shopify operations, and customer success for lean teams.",
  },
  contact: {
    path: "/contact",
    title: "Book a Discovery Call | Jesel Cura",
    description:
      "Book a discovery call with Jesel Cura to discuss customer success consulting, operations support, onboarding workflows, SOPs, and e-commerce operations.",
    ogDescription:
      "Book a discovery call to discuss customer success consulting, operations support, onboarding workflows, SOPs, support operations, and e-commerce operations.",
    twitterDescription:
      "Book a discovery call to discuss customer success consulting, operations support, onboarding workflows, SOPs, support operations, and e-commerce operations.",
  },
};

// --- Hero trust / expertise strip ------------------------------------------
export const trustStrip: string[] = [
  "8+ Years in Operations, Customer Success & Support",
  "SaaS, Shopify & E-commerce Operations Experience",
  "Onboarding, SOP & Support Workflow Improvement",
  "Remote Team Coordination & Process Documentation",
  "Available for Audits, Sprints & Fractional Partnerships",
];

export type Service = {
  slug: string;
  title: string;
  summary: string;
  bullets: string[];
  forWho: string;
  deliverables: string[];
};

export const services: Service[] = [
  {
    slug: "operations-management",
    title: "Operations Management",
    summary:
      "I support day-to-day operations, internal coordination, workflow management, and the systems that keep Shopify, eCommerce, and service teams aligned and accountable.",
    bullets: [
      "Business operations support and coordination",
      "Internal workflow management",
      "Cross-functional team support",
      "Operational follow-through and execution",
      "Accountability systems and process visibility",
      "Day-to-day business operations optimization",
    ],
    forWho:
      "Founders and growing teams who need a steady operational hand keeping the moving parts aligned.",
    deliverables: [
      "An operating rhythm and coordination cadence",
      "Clear ownership and accountability map",
      "Reliable day-to-day operational follow-through",
    ],
  },
  {
    slug: "customer-success",
    title: "Customer Success & Client Experience",
    summary:
      "I help businesses strengthen customer communication, onboarding, and support processes to create a better eCommerce customer experience, improve retention, and support customer success.",
    bullets: [
      "Onboarding systems and workflows",
      "Client communication processes",
      "Customer success support operations",
      "Retention-focused service improvements",
      "Follow-up and relationship management workflows",
      "Support process optimization",
    ],
    forWho:
      "Service, SaaS, and eCommerce businesses that want a more consistent customer experience and stronger retention.",
    deliverables: [
      "Onboarding playbook and communication templates",
      "Retention-focused support workflows",
      "Follow-up and relationship management cadence",
    ],
  },
  {
    slug: "process-improvement",
    title: "Process Improvement & SOP Development",
    summary:
      "I build and refine workflows, SOPs, and documentation that reduce bottlenecks, improve consistency, and make Shopify operations, support, and delivery easier to scale.",
    bullets: [
      "SOP creation and process documentation",
      "Workflow mapping and redesign",
      "Operational process standardization",
      "Bottleneck reduction and process improvement",
      "Internal knowledge base and systems documentation",
      "Scalable operating procedures",
    ],
    forWho:
      "Growing teams that keep reinventing the wheel and need durable, documented systems.",
    deliverables: [
      "Documented SOP library",
      "Mapped and standardized core workflows",
      "Searchable internal knowledge base structure",
    ],
  },
  {
    slug: "crm-workflow-systems",
    title: "CRM, Reporting & Workflow Systems",
    summary:
      "I help organize the systems behind operations — from CRM upkeep and reporting visibility to Shopify process tracking, admin structure, and support workflows.",
    bullets: [
      "CRM updates and maintenance",
      "Reporting dashboards and operational reporting",
      "Workflow visibility and tracking systems",
      "Documentation and process monitoring",
      "Admin system organization",
      "Support for recurring reporting and follow-through",
    ],
    forWho:
      "Teams flying blind without reliable reporting or buried under manual admin work.",
    deliverables: [
      "Maintained, trustworthy CRM",
      "Operational reporting and dashboards",
      "Workflow tracking and follow-up systems",
    ],
  },
  {
    slug: "real-estate-operations",
    title: "Real Estate / Property Operations Support",
    summary:
      "I support real estate and property operations through tenant communication, vendor coordination, maintenance workflows, and back-office process support.",
    bullets: [
      "Tenant and owner communications",
      "Maintenance coordination workflows",
      "Vendor management support",
      "Leasing administration support",
      "Renewals, compliance, and process follow-up",
      "Property operations coordination",
    ],
    forWho:
      "Brokerages, property managers, and real estate teams that need reliable back-office operations.",
    deliverables: [
      "Maintenance and vendor coordination workflow",
      "Tenant and owner communication cadence",
      "Leasing, renewals, and compliance follow-up system",
    ],
  },
  {
    slug: "ecommerce-operations",
    title: "Shopify & E-commerce Operations",
    summary:
      "I support Shopify and eCommerce teams with store operations, customer experience workflows, Liquid-aware improvements, payment processes, reporting, and day-to-day execution.",
    bullets: [
      "Shopify payment operations support",
      "Transaction monitoring and Shopify reporting",
      "Post-purchase customer experience support",
      "Fulfillment and order issue coordination",
      "Operational health checks",
      "Customer support workflow support",
      "Shopify storefront and conversion-support coordination",
    ],
    forWho:
      "Shopify and eCommerce brands that have outgrown ad-hoc operations and need dependable structure across store, support, and fulfillment workflows.",
    deliverables: [
      "Payment and transaction reporting workflow",
      "Post-purchase and fulfillment issue playbook",
      "Recurring Shopify store optimization and operational health checks",
    ],
  },
];

export type ValueProp = { title: string; body: string };

export const valueProps: ValueProp[] = [
  {
    title: "Systems and visibility",
    body: "Strong eCommerce businesses need more than traffic — they need fast storefronts, clear systems, and consistent execution behind the scenes.",
  },
  {
    title: "Workflows and communication",
    body: "I improve the Shopify workflows, communication, and documentation that often decide whether growth feels sustainable or chaotic.",
  },
  {
    title: "Customer experience and support",
    body: "Better customer success and support systems create a smoother eCommerce customer experience and stronger retention.",
  },
  {
    title: "A foundation for growth",
    body: "Whether the need is Shopify development support, store optimization, or process improvement, I help build a stronger operational foundation for growth.",
  },
];

export type Outcome = { title: string; body: string };

export const outcomes: Outcome[] = [
  {
    title: "More organized operations",
    body: "Create structure across recurring tasks, communication, reporting, and day-to-day execution.",
  },
  {
    title: "Clearer workflows and accountability",
    body: "Reduce confusion, improve handoffs, and create better visibility into what needs to happen and who owns it.",
  },
  {
    title: "Stronger customer and client experience",
    body: "Support onboarding, communication, retention, and eCommerce customer experience with more thoughtful customer success workflows.",
  },
  {
    title: "Better systems for growth",
    body: "Document processes, improve reporting, and build Shopify, React, Next.js, and Liquid-friendly systems that help teams scale with more confidence.",
  },
  {
    title: "Reduced operational friction",
    body: "Address bottlenecks, repetitive inefficiencies, and gaps in process that slow teams down.",
  },
  {
    title: "Improved cross-functional coordination",
    body: "Support smoother collaboration across leadership, support, admin, vendors, customers, and operational teams.",
  },
];

export type Experience = {
  role: string;
  company: string;
  period: string;
  scope: string;
  bullets: string[];
};

export const experience: Experience[] = [
  {
    role: "Director of Operations",
    company: "Sage Stone Inc.",
    period: "2023 — Present",
    scope:
      "Lead business operations, client success initiatives, remote team management, workflow development, SOP creation, onboarding systems, and reporting structures for a virtual support and business services company serving clients across industries.",
    bullets: [
      "Business operations leadership & remote team management",
      "Workflow development & SOP creation",
      "Onboarding systems & reporting structures",
      "Client success initiatives across industries",
    ],
  },
  {
    role: "Business Development & Operations Lead",
    company: "Seeto Realty",
    period: "2022 — 2023",
    scope:
      "Support property operations, tenant and owner communications, maintenance coordination, leasing administration workflows, portfolio reporting, and business development support for residential and commercial real estate operations.",
    bullets: [
      "Property operations & leasing administration",
      "Tenant & owner communications",
      "Maintenance coordination workflows",
      "Portfolio reporting & business development support",
    ],
  },
  {
    role: "E-commerce Operations Specialist",
    company: "MintAds",
    period: "2021 — 2022",
    scope:
      "Managed Shopify-adjacent payment operations, transaction reporting, eCommerce customer experience workflows, fraud-related support, and fulfillment issue resolution for a high-volume e-commerce business.",
    bullets: [
      "Payment operations & transaction reporting",
      "Customer experience workflows",
      "Fraud-related support",
      "Fulfillment issue resolution at high volume",
    ],
  },
  {
    role: "Operations Generalist / Interim Team Lead",
    company: "Ethos Support",
    period: "2020 — 2021",
    scope:
      "Supported cross-functional operations, internal process improvement, documentation, team leadership, workflow management, and operational planning in a remote support environment.",
    bullets: [
      "Cross-functional operations support",
      "Internal process improvement & documentation",
      "Team leadership & workflow management",
      "Operational planning in a remote environment",
    ],
  },
  {
    role: "Customer Support Specialist",
    company: "Seerstone",
    period: "2019 — 2020",
    scope:
      "Supported onboarding, customer communications, CRM maintenance, issue resolution, and retention-focused support improvements across multiple accounts.",
    bullets: [
      "Onboarding & customer communications",
      "CRM maintenance",
      "Issue resolution",
      "Retention-focused support across accounts",
    ],
  },
  {
    role: "Maintenance Coordinator Assistant",
    company: "E & G Real Estate Services",
    period: "2018 — 2019",
    scope:
      "Coordinated maintenance requests, vendor scheduling, work order tracking, operational reporting, and communication between tenants, contractors, and property teams.",
    bullets: [
      "Maintenance request coordination",
      "Vendor scheduling & work order tracking",
      "Operational reporting",
      "Tenant, contractor & property team communication",
    ],
  },
];

export const additionalExperience: string[] = [
  "Earlier customer support roles building a foundation in client communication and issue resolution",
  "Office and business administration supporting day-to-day operations",
  "E-commerce administration across orders, reporting, and back-office tasks",
  "Team leadership and coordination across remote support functions",
];

export type ProcessStep = { number: string; title: string; body: string };

export const process: ProcessStep[] = [
  {
    number: "01",
    title: "Assess",
    body: "Review current workflows, communication gaps, operational bottlenecks, onboarding processes, and day-to-day friction points.",
  },
  {
    number: "02",
    title: "Structure",
    body: "Create clearer workflows, SOPs, reporting systems, and accountability processes that make operations easier to manage.",
  },
  {
    number: "03",
    title: "Support",
    body: "Help execute, coordinate, and improve the operational work that affects customer experience, internal visibility, and team efficiency.",
  },
  {
    number: "04",
    title: "Optimize",
    body: "Refine systems over time, improve consistency, and strengthen the operational foundation needed to support growth.",
  },
];

export type Industry = { title: string; body: string };

export const industries: Industry[] = [
  { title: "SaaS & Service Businesses", body: "Operational support and customer success for growing teams." },
  { title: "Shopify & E-commerce Brands", body: "Store operations, frontend support, payment, and post-purchase customer experience." },
  { title: "Real Estate & Property", body: "Tenant, vendor, and owner coordination workflows." },
  { title: "Agencies & Remote Teams", body: "Delivery rhythms, documentation, and accountability." },
  { title: "Founders & Growing SMBs", body: "Fractional and project-based operations support." },
];

export const tools: string[] = [
  "HubSpot", "Salesforce", "Asana", "ClickUp", "Notion", "Monday.com",
  "Zendesk", "Intercom", "Slack", "Google Workspace", "Airtable", "Zapier",
  "Shopify", "Liquid", "React", "Next.js", "QuickBooks", "Trello", "Loom",
];

export type CaseStudy = {
  slug: string;
  title: string;
  category: string;
  image: string;
  excerpt: string;
  challenge: string;
  scope: string[];
  outcomes: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "service-business-operations",
    title: "Service business operations",
    category: "Operations & Customer Success",
    image: img("1552664730-d307ca884978"),
    excerpt:
      "Built onboarding systems, process documentation, and workflow improvements that supported smoother service delivery, customer success, and a stronger client experience.",
    challenge:
      "A growing service business was onboarding every client differently and running on memory. As the team grew, the lack of documented systems became the biggest constraint on quality, consistency, and the founder's time.",
    scope: [
      "Mapped the end-to-end client journey from sale to delivery.",
      "Built onboarding systems with documented playbooks and templates.",
      "Documented core processes and improved recurring workflows.",
      "Designed accountability and handoff points between roles.",
    ],
    outcomes: [
      "A repeatable onboarding experience that no longer depended on the founder.",
      "Smoother service delivery and a more consistent client experience.",
      "Faster ramp for new team members using documented systems.",
    ],
  },
  {
    slug: "real-estate-operations-support",
    title: "Real estate operations support",
    category: "Real Estate Operations",
    image: img("1560518883-ce09059eeffa"),
    excerpt:
      "Supported tenant communications, maintenance workflows, vendor coordination, and owner-facing operations across property management environments.",
    challenge:
      "Tenant requests, vendor coordination, and owner communications were scattered across inboxes and threads. Follow-ups were inconsistent and owners didn't always feel kept in the loop.",
    scope: [
      "Built maintenance coordination and vendor management workflows.",
      "Created tenant and owner communication processes and cadences.",
      "Centralized work-order and document tracking.",
      "Established follow-up rhythms to close the loop on every request.",
    ],
    outcomes: [
      "Maintenance requests tracked reliably from intake to completion.",
      "Owners kept consistently informed through a clear communication cadence.",
      "Less time lost chasing vendors and reconstructing context.",
    ],
  },
  {
    slug: "ecommerce-back-office-operations",
    title: "Shopify and eCommerce operations",
    category: "E-commerce Operations",
    image: img("1556742049-0cfed4f6a45d"),
    excerpt:
      "Managed Shopify-adjacent eCommerce operations, reporting, fulfillment issue handling, and customer experience workflows for a high-volume online business.",
    challenge:
      "Payment edge cases, fulfillment issues, and post-purchase problems were handled reactively, creating support backlogs and friction in the most sensitive part of the Shopify customer journey.",
    scope: [
      "Supported payment operations and Shopify transaction reporting.",
      "Coordinated fulfillment and order issue resolution.",
      "Standardized post-purchase issue handling to improve eCommerce customer experience.",
      "Set up operational reporting to surface recurring storefront, payment, and fulfillment issues early.",
    ],
    outcomes: [
      "Calmer, more consistent post-purchase customer experience.",
      "Faster resolution of payment and fulfillment issues.",
      "Recurring issues surfaced and addressed at the source.",
    ],
  },
  {
    slug: "remote-team-operations",
    title: "Remote team operations",
    category: "Remote Team Leadership",
    image: img("1531973576160-7125cd663d86"),
    excerpt:
      "Helped improve internal workflows, documentation, accountability, and day-to-day operational execution across distributed support teams.",
    challenge:
      "A distributed support team was operating without clear ownership, consistent rhythms, or documented processes — leaving execution dependent on a few key individuals.",
    scope: [
      "Improved internal workflows and operating rhythms.",
      "Documented core processes to reduce key-person dependency.",
      "Introduced clearer accountability across the team.",
      "Supported day-to-day operational execution.",
    ],
    outcomes: [
      "A more stable, accountable remote operation.",
      "Less dependency on individuals through documented process.",
      "Smoother day-to-day execution and cross-team communication.",
    ],
  },
];

export type Testimonial = { quote: string; name: string; title: string };

export const testimonials: Testimonial[] = [
  {
    quote:
      "Jesel brought calm and structure to operations that had been held together by sheer effort. Within weeks our team knew who owned what and the founder stopped being the bottleneck.",
    name: "Client Founder",
    title: "Service Business",
  },
  {
    quote:
      "She thinks in systems. Onboarding went from a scramble to a documented, repeatable experience — and our clients noticed the difference immediately.",
    name: "Operations Partner",
    title: "SaaS Company",
  },
  {
    quote:
      "Reliable, organized, and genuinely strategic. Jesel coordinated vendors, owners, and tenants in a way that finally kept everyone in the loop.",
    name: "Managing Broker",
    title: "Real Estate",
  },
  {
    quote:
      "Our post-purchase operations were chaos. Jesel built workflows that made resolutions faster and our customers calmer. A true operations partner.",
    name: "E-commerce Founder",
    title: "Direct-to-Consumer Brand",
  },
];

export type FAQ = { q: string; a: ReactNode; structuredDataAnswer?: string };

export const faqs: FAQ[] = [
  { q: "What does a fractional customer success consultant do?", a: "A fractional customer success consultant helps improve onboarding, support workflows, customer handoffs, retention processes, documentation, and customer experience without requiring a full-time hire." },
  { q: "Do you work with SaaS startups?", a: "Yes. I support early and lean SaaS teams that need clearer onboarding, customer success workflows, support processes, SOPs, and operational follow-through." },
  { q: "Do you work with Shopify or e-commerce brands?", a: "Yes. I help Shopify and e-commerce teams improve support workflows, backend operations, order-related processes, documentation, and post-purchase customer experience." },
  { q: "Can you help if our SOPs are outdated or missing?", a: "Yes. I can audit existing documentation, identify missing procedures, clean up outdated SOPs, and create practical documentation your team can actually use." },
  { q: "Can you improve our onboarding workflow?", a: "Yes. I help map onboarding steps, clarify ownership, improve customer handoffs, create templates, and document the process so onboarding feels more consistent." },
  { q: "Can you help clean up customer support processes?", a: "Yes. I can review helpdesk workflows, repetitive questions, escalation paths, macros, response processes, and documentation to make support easier to manage." },
  { q: "What tools do you work with?", a: "I am comfortable with tools such as HubSpot, Salesforce, Asana, ClickUp, Notion, Monday.com, Zendesk, Intercom, Slack, Google Workspace, Airtable, Zapier, Shopify, Trello, and Loom." },
  { q: "How do I know which service I need?", a: "Start with an operations audit if you need clarity, an optimization sprint if you already know what needs cleanup, or fractional support if you need ongoing execution." },
  { q: "Do you replace a full-time operations hire?", a: "No. I provide fractional and project-based support for teams that need experienced operational help before they are ready for a full-time hire or alongside an existing team." },
  { q: "How do we start working together?", a: "Book a discovery call so we can discuss your current workflows, customer experience challenges, team capacity, and the right next step." },
];

export type BlogPost = {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  image: string;
  featured?: boolean;
  body: { heading?: string; paragraphs: string[]; callout?: string }[];
};

export const blogCategories = [
  "All",
  "Operations Management",
  "Customer Success",
  "SOPs & Process Improvement",
  "CRM & Workflow Systems",
  "Real Estate Operations",
  "E-commerce Operations",
  "Remote Team Leadership",
  "Founder Operations",
];

export const blogPosts: BlogPost[] = [
  {
    slug: "customer-success-and-operational-excellence",
    title: "The connection between customer success and operational excellence",
    category: "Customer Success",
    date: "June 10, 2026",
    readTime: "6 min read",
    excerpt:
      "The smoothest customer experiences are almost always backed by quiet, disciplined operations. Here's how the two connect — and why you can't fix one without the other.",
    image: img("1552664730-d307ca884978", 1400, 900),
    featured: true,
    body: [
      {
        paragraphs: [
          "When customers describe a company they love, they rarely talk about its org chart. They talk about how things felt — how easy onboarding was, how quickly someone responded, how nothing fell through the cracks. What they're really describing is operations.",
          "Every customer-facing moment sits on top of a process. When that process is clear and owned, the experience feels effortless. When it isn't, customers feel the friction long before anyone internally calls it an operations problem.",
        ],
      },
      {
        heading: "The handoffs are where it breaks",
        paragraphs: [
          "Most poor customer experiences aren't caused by bad people — they're caused by unclear handoffs. Sales hands to onboarding, onboarding hands to support, support hands back to the account team. Each gap is a place where context gets lost and customers have to repeat themselves.",
          "Mapping those handoffs and assigning clear ownership is some of the highest-leverage operations work you can do. It's invisible when it works and painfully obvious when it doesn't.",
        ],
        callout:
          "If a customer ever has to ask \"who's handling this?\", that's an operations gap — not a customer-service one.",
      },
      {
        heading: "Start with the journey, not the org chart",
        paragraphs: [
          "Instead of optimizing departments in isolation, follow a single customer from first contact to renewal. Where do they wait? Where do they repeat themselves? Where does the experience depend on one person remembering to do something?",
          "Those are the moments to systematize first. Fix the journey and the experience improves — even if the org chart never changes.",
        ],
      },
    ],
  },
  {
    slug: "build-sops-that-help-your-team-scale",
    title: "How to build SOPs that actually help your team scale",
    category: "SOPs & Process Improvement",
    date: "May 28, 2026",
    readTime: "5 min read",
    excerpt:
      "Most SOPs die in a folder nobody opens. The difference between documentation that gathers dust and documentation that runs the business is smaller than you think.",
    image: img("1454165804606-c3d57bc86b40", 1400, 900),
    body: [
      {
        paragraphs: [
          "An SOP isn't a document — it's a tool. And like any tool, it only matters if people reach for it. The most beautifully formatted process guide is worthless if your team works from memory instead.",
        ],
      },
      {
        heading: "Write for the person in a hurry",
        paragraphs: [
          "Assume the reader is busy, mid-task, and slightly stressed. Lead with the steps, not the philosophy. Use plain language, number everything, and show what 'done' looks like.",
          "Add a short Loom or screenshots where words fall short. People follow what they can see far more reliably than what they have to interpret.",
        ],
        callout: "A good SOP answers one question instantly: what do I do next?",
      },
      {
        heading: "Keep it where the work happens",
        paragraphs: [
          "The best documentation lives one click from the task it describes — linked in the project tool, pinned in the channel, embedded in the workflow. If finding the SOP is harder than guessing, people will guess.",
          "And treat SOPs as living documents. Assign owners, review them on a cadence, and update them the moment reality drifts from the page.",
        ],
      },
    ],
  },
  {
    slug: "what-founders-should-delegate-first",
    title: "What founders should delegate first in operations",
    category: "Founder Operations",
    date: "May 14, 2026",
    readTime: "7 min read",
    excerpt:
      "If your business stalls every time you step away, you don't have an operations problem — you have a delegation and structure problem. Here's where to start.",
    image: img("1600880292203-757bb62b4baf", 1400, 900),
    body: [
      {
        paragraphs: [
          "Many founders accidentally become the single point of failure in their own business. Every decision routes through them, every exception waits for their input, and growth quietly caps out at whatever they can personally hold.",
          "The way out isn't working harder — it's deciding what to hand off first, and building the structure that lets other people carry it well.",
        ],
      },
      {
        heading: "Delegate the recurring before the rare",
        paragraphs: [
          "Start with the work that happens often and follows a pattern: recurring reporting, routine customer communication, scheduling, follow-ups, and standard onboarding steps. These are the easiest to document and the most draining to keep doing yourself.",
          "Write down how you'd do each one, who can own it instead, and what the guardrails are. That turns a task you're holding into a system someone else can run.",
        ],
        callout:
          "Delegation fails when you hand off tasks without context. It works when you hand off ownership with guardrails.",
      },
      {
        heading: "Make accountability visible",
        paragraphs: [
          "When ownership is clear and progress is visible, people don't need to ask permission — they need to be trusted and supported. A simple operating cadence makes that possible without micromanagement.",
        ],
      },
    ],
  },
  {
    slug: "build-a-crm-that-tells-the-truth",
    title: "Building a CRM that tells the truth",
    category: "CRM & Workflow Systems",
    date: "April 30, 2026",
    readTime: "5 min read",
    excerpt:
      "A CRM is only as useful as the data inside it. If your team doesn't trust the numbers, they'll quietly build spreadsheets on the side. Here's how to fix that.",
    image: img("1486312338219-ce68d2c6f44d", 1400, 900),
    body: [
      {
        paragraphs: [
          "The fastest way to kill a CRM is to let the data rot. Once people stop trusting the pipeline, they stop updating it — and the whole system becomes theater.",
        ],
      },
      {
        heading: "Design for the person doing the data entry",
        paragraphs: [
          "Every required field is a tax on the person updating it. Keep stages simple, automate what you can, and only capture what you'll actually use in a report or a decision.",
          "When updating the CRM is easy and the reports are clearly useful, hygiene takes care of itself.",
        ],
        callout: "If your team keeps a 'real' spreadsheet next to the CRM, the CRM has already lost.",
      },
    ],
  },
  {
    slug: "operating-rhythms-for-remote-teams",
    title: "The operating rhythms that keep remote teams calm",
    category: "Remote Team Leadership",
    date: "April 16, 2026",
    readTime: "6 min read",
    excerpt:
      "Remote teams don't need more meetings — they need the right ones. A few well-designed rhythms can replace a constant low hum of anxiety.",
    image: img("1531973576160-7125cd663d86", 1400, 900),
    body: [
      {
        paragraphs: [
          "Without the ambient awareness of an office, remote teams can drift into two failure modes: too many meetings, or none of the right ones. The fix is a deliberate set of rhythms.",
        ],
      },
      {
        heading: "A few rhythms beat constant pings",
        paragraphs: [
          "A weekly planning touchpoint, a lightweight daily async update, and a monthly review give a team structure without drowning it in calls. Everyone knows when alignment happens, so they stop seeking it constantly.",
        ],
        callout: "Predictable rhythms reduce anxiety. People relax when they know when the next checkpoint is.",
      },
    ],
  },
  {
    slug: "real-estate-operations-reduce-friction",
    title: "Real estate operations processes that reduce daily friction",
    category: "Real Estate Operations",
    date: "March 29, 2026",
    readTime: "5 min read",
    excerpt:
      "Vendor calls, tenant requests, owner updates — property operations live or die on coordination. A simple workflow keeps everyone in the loop.",
    image: img("1560518883-ce09059eeffa", 1400, 900),
    body: [
      {
        paragraphs: [
          "Property operations are a coordination problem more than anything else. The work itself is rarely complicated — but keeping vendors, tenants, and owners aligned across dozens of open threads is.",
        ],
      },
      {
        heading: "Centralize the requests, standardize the updates",
        paragraphs: [
          "A single intake for maintenance requests and a standard cadence for owner updates removes most of the chaos. When every request has a clear status and owner, follow-up stops being guesswork.",
        ],
        callout: "Owners don't need constant updates — they need to never wonder what's happening.",
      },
    ],
  },
  {
    slug: "ecommerce-back-office-workflows",
    title: "E-commerce back-office workflows that save time and reduce errors",
    category: "E-commerce Operations",
    date: "March 12, 2026",
    readTime: "5 min read",
    excerpt:
      "The customer sees the storefront. The business runs on everything behind it — payments, fulfillment, and post-purchase support. Here's how to tighten that layer.",
    image: img("1556742049-0cfed4f6a45d", 1400, 900),
    body: [
      {
        paragraphs: [
          "Most e-commerce friction doesn't happen on the product page — it happens after checkout, in the back office. Payment edge cases, fulfillment hiccups, and returns are where time leaks and errors creep in.",
        ],
      },
      {
        heading: "Standardize the exceptions",
        paragraphs: [
          "The orders that go smoothly don't need your attention. The exceptions do. Document how to handle the common edge cases — failed payments, address issues, returns, and disputes — so they're resolved the same calm way every time.",
          "Pair that with lightweight reporting and the patterns become visible: the same issue showing up repeatedly is usually a process problem, not a customer problem.",
        ],
        callout: "Your post-purchase workflow is part of the product. Customers judge you most when something goes wrong.",
      },
    ],
  },
  {
    slug: "signs-you-need-better-workflows",
    title: "5 signs your business needs better operational workflows",
    category: "Operations Management",
    date: "February 26, 2026",
    readTime: "6 min read",
    excerpt:
      "Operational drag rarely announces itself. It shows up as small, recurring friction. Here are five signals that it's time to invest in better systems.",
    image: img("1497032205916-ac775f0649ae", 1400, 900),
    body: [
      {
        paragraphs: [
          "Few businesses decide to fix their operations on a good day. The work usually starts after a missed handoff, a frustrated customer, or a founder realizing they're the only one who knows how something works. The signals are there earlier, though — if you know what to watch for.",
        ],
      },
      {
        heading: "The five signals",
        paragraphs: [
          "1. The same questions get asked over and over because nothing is documented. 2. Work stalls whenever a specific person is unavailable. 3. Handoffs between people or tools regularly drop context. 4. You can't easily answer 'what's the status?' without chasing people. 5. Onboarding a new team member takes far longer than it should.",
          "Any one of these is normal. Several of them together is a sign your business is running on effort instead of systems — and that's exactly where structure pays off.",
        ],
        callout: "Operational drag is quiet. It rarely breaks anything outright — it just slows everything down.",
      },
      {
        heading: "Where to start",
        paragraphs: [
          "Pick the one workflow that causes the most recurring friction and document it end to end. Assign an owner, define what 'done' looks like, and put the documentation where the work happens. Then move to the next. Momentum compounds.",
        ],
      },
    ],
  },
];
