import type { IconName } from "@/lib/icons";
import { podcastDestinations } from "./podcast-links";

export const site = {
  name: "Jesel Cura",
  url: "https://www.jeselcura.me",
  defaultImage: "/assets/og-image.png",
  description:
    "Fractional customer success and operations consulting for SaaS, Shopify, and ecommerce teams.",
};

export const contactInfo = {
  name: "Jesel Cura",
  role: "Fractional Customer Success & Operations Consultant",
  email: "hello@jeselcura.me",
  location: "Remote, working across global time zones",
  calendar: "https://cal.com/jeselcura/30min",
  linkedin: "https://www.linkedin.com/in/jeselcura",
  upwork: "https://www.upwork.com/freelancers/jeselcura",
};

/**
 * Companies Jesel founded. Linked (followed) from the footer, About page and
 * JSON-LD so each venture gets a sitewide backlink with descriptive anchor text.
 */
export const ventures = {
  sagestone: {
    name: "SageStone",
    legalName: "Sage Stone Inc.",
    url: "https://www.sagestoneinc.com",
    anchor: "SageStone, dedicated virtual assistants and outsourcing",
    description: "Dedicated Filipino virtual assistants, customer support, and back-office talent for growing teams.",
  },
  kuha: {
    name: "Kuha",
    url: "https://www.kuha.app",
    anchor: "Kuha, QR code photo sharing for events",
  },
} as const;

/**
 * Jesel's podcast, presented as its own sub-brand ("Moonlit Tide": Deep Sea,
 * Sunset Coral, Mango, Seafoam). The show page and the players come from
 * Spotify, so episodes stay current without a redeploy. No listener numbers
 * here on purpose.
 */
export const podcast = {
  name: "The Young and Adulting Podcast with Jess!",
  shortName: "Young and Adulting",
  url: podcastDestinations.spotify,
  appleUrl: podcastDestinations.apple,
  youtubeUrl: podcastDestinations.youtube,
  embedUrl: "https://open.spotify.com/embed/show/69T2Tyr3yLJ1WPFuJtMLHK?utm_source=generator&theme=0",
  anchor: "The Young and Adulting Podcast with Jess on Spotify",
  tagline: "Real talk on life & career.",
  description:
    "My podcast about the two things every young adult is figuring out at the same time: your personal life and your career. Honest stories, lessons learned the hard way, and practical takes from someone building a career in customer success and operations while still figuring out the rest.",
  cover: {
    src: "/images/podcast/young-and-adulting-cover.webp",
    alt: "The Young and Adulting Podcast with Jess cover art",
    width: 1200,
    height: 1200,
  },
  tiktok: { handle: "@tyoungandadulting", url: "https://www.tiktok.com/@tyoungandadulting" },
  latestEpisode: {
    title: "Behind the Scenes of Courtship: \u201cTalking Stage\u201d Unveiled",
    embedUrl: "https://open.spotify.com/embed/episode/5853aJjkf2zImlhww5wWuI?utm_source=generator&theme=0",
  },
  topics: [
    { pillar: "Personal", title: "Growing up for real", body: "Identity, confidence, and becoming the person you actually want to be." },
    { pillar: "Personal", title: "Love and relationships", body: "The talking stage, family, friendships, and the boundaries that hold them together." },
    { pillar: "Career", title: "Building a career", body: "First jobs, switching paths, remote work, and getting good at what you do." },
    { pillar: "Career", title: "Money and ambition", body: "Salaries, side hustles, saving, and chasing big goals without burning out." },
  ],
} as const;

/**
 * One label for the one conversion, referenced everywhere. The site previously
 * shipped four variants of this button ("Book a Call", "Book a call",
 * "Book a discovery call", "Schedule a 30-minute intro").
 */
export const bookingCta = {
  label: "Book a call",
  /** Used where there is room for the reassurance line under the button. */
  note: "A 30 to 45 minute call to map what's happening in your customer operations and the clearest next step. No pressure, no long-term commitment.",
} as const;

export const brand = {
  wordmark: "/brand/jeselcura-wordmark-plum.svg",
  wordmarkPlum: "/brand/jeselcura-wordmark-plum.svg",
  wordmarkCloud: "/brand/jeselcura-wordmark-cloud.svg",
  // Compact lockups drop the mono role line so the wordmark can read at the
  // small sizes used in the header and footer.
  wordmarkPlumCompact: "/brand/jeselcura-wordmark-plum-no-tagline.svg",
  wordmarkCloudCompact: "/brand/jeselcura-wordmark-cloud-no-tagline.svg",
  iconMark: "/brand/jeselcura-icon-mark.svg",
  iconMarkCloud: "/brand/jeselcura-icon-mark-cloud.svg",
  wordmarkTagline: "/brand/jeselcura-logo-light.svg",
  monogram: "/brand/jeselcura-icon-mark.svg",
  // Portraits, 3:4-ish WebP at 1000px wide. Alt text lives with each image.
  portraits: {
    window: { src: "/images/jesel-portrait-window.webp", width: 1000, height: 1334, alt: "Jesel Cura smiling by a sunlit window in a navy blazer" },
    desk: { src: "/images/jesel-portrait-desk.webp", width: 1000, height: 1331, alt: "Jesel Cura at a desk with a laptop and notebook, smiling at the camera" },
    whiteboard: { src: "/images/jesel-portrait-whiteboard.webp", width: 941, height: 1672, alt: "Jesel Cura with arms crossed in front of a whiteboard mapping vision, strategy, and execution" },
    remoteOffice: { src: "/images/jesel-portrait-remote-office.webp", width: 1000, height: 1502, alt: "Jesel Cura in a remote-team office with a world map and a video call on screen" },
  },
};

/**
 * The Operations Audit as a product. `duration` and `fee` render on the audit
 * page, in its FAQ and in the Service schema as soon as they are set. Fill them
 * with the real terms (e.g. duration: "10 business days", fee: "US$2,500",
 * feeFrom: true, priceUsd: 2500). Left unset, nothing about time or price shows.
 */
export const auditOffer: {
  duration?: string;
  fee?: string;
  /** true renders the fee as "From …". */
  feeFrom?: boolean;
  /** Numeric price for schema.org offers. */
  priceUsd?: number;
} = {};

/** Primary navigation. The logo is the way home, so Home is not listed here. */
export const navLinks = [
  { label: "Services", href: "/services" },
  { label: "Operations Audit", href: "/operations-audit" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Resources", href: "/blog" },
  { label: "About", href: "/about" },
] as const;

export const pageMetadata = {
  home: {
    path: "/",
    title: "Fractional Customer Success & Ops | Jesel Cura",
    description:
      "Customer success and operations support for SaaS, Shopify, and ecommerce teams improving onboarding, SOPs, CRM visibility, and retention workflows.",
  },
  services: {
    path: "/services",
    title: "Customer Success Operations Services | Jesel Cura",
    description:
      "Explore operations audits, onboarding workflows, SOP documentation, CRM cleanup, Shopify support workflows, and fractional CS support.",
  },
  operationsAudit: {
    path: "/operations-audit",
    title: "SaaS and Ecommerce Operations Audit | Jesel Cura",
    description:
      "Find gaps in onboarding, support workflows, SOPs, CRM visibility, escalation paths, ownership, and retention follow-through.",
  },
  caseStudies: {
    path: "/case-studies",
    title: "Customer Success & Operations Case Studies | Jesel Cura",
    description:
      "Explore practical examples of improved customer onboarding, Shopify support operations, SOPs, CRM workflows, customer handoffs, and retention processes.",
  },
  experience: {
    path: "/experience",
    title: "Customer Success & Operations Experience | Jesel Cura",
    description:
      "Explore Jesel Cura's experience in customer success, ecommerce operations, onboarding workflows, SOP documentation, CRM, and remote support.",
  },
  podcast: {
    path: "/podcast",
    title: "The Young and Adulting Podcast with Jess | Jesel Cura",
    description:
      "Real talk on life and career. Jesel Cura's podcast about personal growth, relationships, building a career, and money for young adults. Listen on Spotify.",
  },
  about: {
    path: "/about",
    title: "About Jesel Cura | Customer Success & Operations Consultant",
    description:
      "Learn about Jesel Cura, a fractional customer success and operations consultant helping SaaS, Shopify, ecommerce, service, and real estate teams.",
  },
  podcastEpisodes: {
    path: "/podcast/episodes",
    title: "Young & Adulting Podcast Episodes | Jesel Cura",
    description:
      "Every episode of Young & Adulting with Jess, with show notes and an on-site player: real talk on life, love, money, and building a career in your 20s.",
  },
  healthCheck: {
    path: "/health-check",
    title: "Customer Ops Health Check | Jesel Cura",
    description:
      "A free 3-minute self-assessment for SaaS and Shopify teams: score your onboarding, support, SOPs, CRM, and handoffs, and see which area to fix first.",
  },
  faq: {
    path: "/faq",
    title: "Customer Success Consulting FAQ | Jesel Cura",
    description:
      "Answers about fractional customer success consulting, operations audits, Shopify support workflows, customer onboarding, SOP documentation, and CRM cleanup.",
  },
  contact: {
    path: "/contact",
    title: "Book a Discovery Call | Jesel Cura",
    description:
      "Contact Jesel Cura to discuss fractional customer success support, operations audits, Shopify workflows, onboarding systems, SOP documentation, and CRM cleanup.",
  },
  blog: {
    path: "/blog",
    title: "Customer Success Operations Blog | Jesel Cura",
    description:
      "Practical articles on SaaS onboarding, customer success operations, SOPs, Shopify support workflows, CRM cleanup, and retention for lean teams.",
  },
};

export const homepageAnswer =
  "For teams where customer work has outgrown founder memory, side-channel updates, and one-off fixes. The work turns recurring onboarding, support, SOP, handoff, and reporting friction into practical systems your team can keep using.";

export const trustPoints = [
  "Cleaner onboarding workflows that stop slipping through the cracks.",
  "Support queues that feel calmer and more predictable.",
  "SOPs that match how your team actually works day to day.",
  "Operating rhythms that keep your team out of constant firefighting.",
];

export const credibility = {
  industriesLead: "Operations & customer success experience across",
  industries: ["SaaS", "Ecommerce & Shopify", "Real estate operations", "Service teams"],
  toolsLead: "Built to work inside your tools",
  tools: ["CRM", "Helpdesk", "Shopify", "PMS", "SOP libraries"],
};

export const audiences = [
  {
    icon: "user" as IconName,
    title: "Founder-led teams",
    body: "For teams where customer follow-up, onboarding, and support still depend too much on the founder.",
  },
  {
    icon: "headset" as IconName,
    title: "Lean CS and support teams",
    body: "For teams that need clearer ownership, reusable templates, and workflows that are easier to run.",
  },
  {
    icon: "bag" as IconName,
    title: "Shopify and ecommerce operators",
    body: "For brands handling order issues, customer questions, returns, and post-purchase follow-up reactively.",
  },
  {
    icon: "trend" as IconName,
    title: "SaaS teams preparing to scale",
    body: "For SaaS teams that need onboarding, CRM visibility, and lifecycle routines before more headcount.",
  },
];

/**
 * Engagement outcomes for the TrackRecord metric row.
 *
 * DELIBERATELY EMPTY. The brand guardrail is "pair a number with a story", and
 * no verified engagement figures exist in this repo yet - inventing them would
 * defeat the point. Add real entries (anonymised ranges are fine) and the row
 * renders itself; leave it empty and nothing is shown.
 *
 * Example shape:
 *   { label: "Onboarding cycle", value: "6wks → 2wks", story: "SaaS team, after ownership and CRM stages were rebuilt." }
 */
export const outcomeMetrics: { label: string; value: string; story: string }[] = [];

export const workStarts = [
  {
    icon: "phone" as IconName,
    title: "Initial call",
    body: "Spend 30 to 45 minutes mapping what is happening in your customer operations and where the pressure is showing up.",
  },
  {
    icon: "search" as IconName,
    title: "Audit",
    body: "Review the recurring onboarding, support, SOP, CRM, and handoff moments that slow the team down.",
  },
  {
    icon: "layers" as IconName,
    title: "Design and prioritize",
    body: "Name the trigger, owner, next action, tools, and definition of done for the work that repeats.",
  },
  {
    icon: "check-circle" as IconName,
    title: "Implement and adjust",
    body: "Create SOPs, templates, checklists, CRM views, and routines your team can maintain in the real workflow.",
  },
];

export const calmSystemsFramework = [
  {
    title: "Diagnose friction",
    body: "Find where recurring customer work is breaking down before adding more process or another tool.",
  },
  {
    title: "Map recurring work and workflows",
    body: "Trace the real onboarding, support, SOP, and handoff work around the systems your team already uses.",
  },
  {
    title: "Prioritize practical systems",
    body: "Decide which workflows, SOPs, and routines will relieve the most pressure first, without overbuilding.",
  },
  {
    title: "Implement and adjust with the team",
    body: "Build the systems inside your live workflow, then refine them with the people who run the work day to day.",
  },
];

export const faqItems = [
  {
    q: "What does a fractional customer success & operations consultant actually do?",
    a: "A fractional customer success and operations consultant helps improve onboarding, support workflows, customer handoffs, SOPs, retention routines, reporting visibility, and recurring customer work without requiring another full-time leader.",
  },
  {
    q: "How long does a typical engagement last?",
    a: "Many projects start with a focused audit or cleanup sprint, then move into implementation support if the team needs help rolling out workflows, SOPs, CRM views, or operating rhythms.",
  },
  {
    q: "Do you work directly with our CS and support team or just leadership?",
    a: "Both. The best work usually includes leadership context plus practical input from the people handling onboarding, support, customer questions, SOPs, and daily handoffs.",
  },
  {
    q: "Can you work across our existing tools like CRM, helpdesk, Shopify, or PMS?",
    a: "Yes. The work is designed around your existing tools first. That can include CRM views, helpdesk categories, Shopify support workflows, SOP libraries, reporting notes, or property management workflows.",
  },
  {
    q: "What kind of outcomes should we expect in the first 90 days?",
    a: "Expect clearer workflow ownership, fewer missed handoffs, more usable SOPs, calmer support routines, cleaner customer status visibility, and a more practical operating rhythm for recurring work.",
  },
  {
    q: "How do we start working together?",
    a: "Book a call so we can spend 30 to 45 minutes mapping what is happening in your customer operations and the clearest next step. No pressure and no long-term commitment.",
  },
];

export const proofPoints = [
  {
    icon: "eye" as IconName,
    title: "Recurring work becomes visible",
    body: "Customer status, handoffs, blockers, and next actions move out of memory and into lightweight systems the team can trust.",
  },
  {
    icon: "repeat" as IconName,
    title: "Teams stop reinventing the same answer",
    body: "Support responses, onboarding steps, SOPs, and customer updates become easier to reuse without making the experience feel robotic.",
  },
  {
    icon: "signal" as IconName,
    title: "Founders get cleaner operating signal",
    body: "The team can see what is slipping, what needs escalation, and where customer friction keeps repeating.",
  },
];

export const resourceClusters = [
  {
    title: "Fractional CS",
    description: "Operating rhythms, customer ownership, retention routines, and founder relief for lean SaaS teams.",
    links: [
      { label: "Operating Rhythms for Remote Teams", href: "/blog/operating-rhythms-for-remote-teams" },
      { label: "Fractional CS support", href: "/fractional-customer-success-manager" },
    ],
  },
  {
    title: "Shopify operations",
    description: "Support queues, order issues, fulfillment handoffs, and post-purchase customer workflows.",
    links: [
      { label: "Shopify Support Workflow Checklist", href: "/blog/shopify-customer-support-workflow-checklist" },
      { label: "Shopify operations support", href: "/shopify-operations-support" },
    ],
  },
  {
    title: "SOP systems",
    description: "Practical documentation for teams that need repeatable work without process theater.",
    links: [
      { label: "How to Build SOPs That Help Your Team Scale", href: "/blog/build-sops-that-help-your-team-scale" },
      { label: "SOP consulting", href: "/sop-consulting" },
    ],
  },
  {
    title: "Onboarding workflows",
    description: "Cleaner activation paths, handoffs, CRM stages, customer updates, and follow-up routines.",
    links: [
      { label: "Improve SaaS Customer Onboarding", href: "/blog/improve-saas-customer-onboarding" },
      { label: "Onboarding workflow cleanup", href: "/customer-onboarding-workflows" },
    ],
  },
];

export const experience = [
  {
    role: "Director of Operations",
    company: "Sage Stone Inc.",
    period: "2023 to Present",
    scope:
      "Business operations, client success initiatives, remote team management, workflow development, SOP creation, onboarding systems, and reporting structures.",
  },
  {
    role: "Business Development and Operations Lead",
    company: "Seeto Realty",
    period: "2022 to 2023",
    scope:
      "Property operations, tenant and owner communications, maintenance coordination, leasing workflows, portfolio reporting, and business development support.",
  },
  {
    role: "Ecommerce Operations Specialist",
    company: "MintAds",
    period: "2021 to 2022",
    scope:
      "Shopify-adjacent payment operations, transaction reporting, ecommerce customer experience workflows, fraud-related support, and fulfillment issue resolution.",
  },
  {
    role: "Operations Generalist and Interim Team Lead",
    company: "Ethos Support",
    period: "2020 to 2021",
    scope:
      "Cross-functional operations, process improvement, documentation, team leadership, workflow management, and remote support planning.",
  },
];
