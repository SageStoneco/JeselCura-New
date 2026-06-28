import { contactInfo } from "../../data/assets";
import { caseStudies, faqs } from "../../data/site";
import { SITE_URL } from "../../lib/seo";

type JsonLdVariant = "home" | "services" | "faq" | "contact" | "caseStudies" | "operationsAudit" | "fractionalCs" | "csOps" | "shopifyEcommerceOps" | "shopifyOps";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Jesel Cura",
  url: SITE_URL,
  image: `${SITE_URL}/og-image.svg`,
  jobTitle: "Fractional Customer Success & Operations Consultant",
  description:
    "Jesel Cura helps SaaS, Shopify, and e-commerce teams improve onboarding, support workflows, SOPs, customer handoffs, retention operations, and day-to-day operations.",
  sameAs: [contactInfo.linkedin],
  email: contactInfo.email,
};

const services = [
  ["Operations Audit", "Workflow review, bottleneck identification, support and onboarding process assessment, SOP review, and a prioritized action plan."],
  ["Shopify Operations Support", "Support for ecommerce support workflows, order issue processes, Shopify SOPs, and post-purchase customer communication."],
  ["Fractional CS & Operations Partner", "Ongoing customer success operations, onboarding and retention workflow support, support process improvement, internal documentation, and weekly execution."],
];

const professionalServiceSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Jesel Cura Customer Success & Operations Consulting",
  url: SITE_URL,
  image: `${SITE_URL}/og-image.svg`,
  description:
    "Fractional customer success and operations consulting for SaaS, Shopify, and e-commerce teams that need clearer onboarding, support workflows, SOPs, retention processes, and operational follow-through.",
  founder: { "@type": "Person", name: "Jesel Cura", url: SITE_URL },
  areaServed: "Worldwide",
  serviceType: services.map(([name]) => name),
  knowsAbout: [
    "SaaS operations",
    "Shopify operations",
    "ecommerce operations",
    "customer success operations",
    "SOP development",
    "customer onboarding workflow cleanup",
    "CRM workflow improvement",
    "customer support operations",
    "retention operations",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Customer success and operations consulting services",
    itemListElement: services.map(([name, description]) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name, description, provider: { "@type": "Person", name: "Jesel Cura" } },
    })),
  },
};

const websiteSchema = { "@context": "https://schema.org", "@type": "WebSite", name: "Jesel Cura", url: SITE_URL, description: "Fractional customer success and operations consulting for SaaS, Shopify, and ecommerce teams.", publisher: { "@type": "Person", name: "Jesel Cura", url: SITE_URL } };

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
  ],
};
const serviceSchemas = services.map(([name, description]) => ({ "@context": "https://schema.org", "@type": "Service", name, description, provider: { "@type": "Person", name: "Jesel Cura", url: SITE_URL }, areaServed: "Worldwide" }));
const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.structuredDataAnswer ?? String(f.a) } })) };
const fractionalCsSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Fractional Customer Success Consulting",
  url: `${SITE_URL}/fractional-customer-success-consultant`,
  description: "Fractional customer success consulting for SaaS teams that need stronger onboarding, cleaner customer handoffs, better support workflows, SOPs, and retention operations.",
  provider: { "@type": "Person", name: "Jesel Cura", url: SITE_URL },
  areaServed: "Worldwide",
  serviceType: "Fractional Customer Success Consulting",
};

const fractionalCsFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    ["What does a fractional customer success consultant do?", "A fractional customer success consultant helps SaaS teams improve customer onboarding, customer handoffs, support workflows, SOPs, customer communication, and retention operations without requiring a full-time leadership hire."],
    ["Is this only for SaaS companies?", "This page is focused on SaaS customer success, but the same operating principles can support lean service and ecommerce teams with recurring customer workflows."],
    ["Can you help with customer onboarding workflows?", "Yes. I can review the current onboarding path, clarify ownership, improve templates, document handoffs, and create practical onboarding workflows your team can maintain."],
    ["Do you work inside our existing tools?", "Often, yes. I usually start by improving CRM workflows, documentation, templates, and team habits before recommending new tools."],
    ["How do we start?", "Start with a discovery call so we can review your current customer success operations and decide whether an audit, sprint, or fractional engagement is the right fit."],
  ].map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
};
const csOpsSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Customer Success Operations Consulting",
  url: `${SITE_URL}/customer-success-operations-consultant`,
  description: "Customer success operations consulting for teams improving CS workflows, documentation, reporting, customer handoffs, lifecycle touchpoints, and operational consistency.",
  provider: { "@type": "Person", name: "Jesel Cura", url: SITE_URL },
  areaServed: "Worldwide",
  serviceType: "Customer Success Operations Consulting",
};
const csOpsFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    ["What is customer success operations consulting?", "It is practical support for the systems behind customer success: workflows, documentation, handoffs, reporting, lifecycle touchpoints, and the routines that keep customer work consistent."],
    ["Can you help if we already have a CS team?", "Yes. Jesel supports existing CS teams that need cleaner processes, documentation, reporting visibility, and cross-functional handoffs."],
    ["Is this a strategy engagement or implementation support?", "It can be both. The work typically starts with clarity and prioritization, then moves into practical documentation, workflow, and implementation support."],
  ].map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
};
const shopifyEcommerceOpsSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Shopify Ecommerce Operations Support",
  url: `${SITE_URL}/shopify-ecommerce-operations-support`,
  description: "Shopify ecommerce operations support for brands improving support workflows, order communication, SOPs, CRM and customer data hygiene, follow-ups, and operational clarity.",
  provider: { "@type": "Person", name: "Jesel Cura", url: SITE_URL },
  areaServed: "Worldwide",
  serviceType: "Shopify Ecommerce Operations Support",
};
const shopifyEcommerceOpsFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    ["What is Shopify ecommerce operations support?", "It is practical support for the workflows behind the customer experience, including support processes, order communication, SOPs, customer data hygiene, follow-ups, and operational clarity."],
    ["Is this Shopify development?", "No. This focuses on operations, customer communication, support workflows, documentation, and data hygiene."],
    ["Can you help with support macros and SOPs?", "Yes. Deliverables can include support categories, macros, escalation notes, refund or return SOPs, order issue workflows, and follow-up routines."],
  ].map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
};
const shopifyOpsSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Shopify Operations Support",
  url: `${SITE_URL}/shopify-operations-support`,
  description: "Shopify operations support for ecommerce teams improving support workflows, SOPs, order issue processes, and customer experience.",
  provider: { "@type": "Person", name: "Jesel Cura", url: SITE_URL },
  areaServed: "Worldwide",
  serviceType: "Shopify Operations Support",
};
const shopifyOpsFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    ["What is Shopify operations support?", "Shopify operations support helps ecommerce teams improve the behind-the-scenes workflows that affect orders, support, fulfillment coordination, documentation, and customer experience."],
    ["Can you help with Shopify customer support workflows?", "Yes. I can help organize support categories, templates, escalation paths, order issue workflows, and documentation so customer questions are easier to handle consistently."],
    ["Do you write Shopify SOPs?", "Yes. Depending on scope, deliverables may include Shopify SOPs for support, order issue handling, refunds or returns coordination, fulfillment handoffs, and recurring admin tasks."],
    ["Is this the same as hiring a Shopify developer?", "No. This service focuses on ecommerce operations support, customer experience, workflows, SOPs, and coordination. It can complement development work when operational clarity is needed."],
    ["How do we start?", "Start by booking a discovery call. We will discuss where support, order operations, customer communication, or documentation is creating friction."],
  ].map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
};

const operationsAuditSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Customer Success and Operations Audit",
  url: `${SITE_URL}/operations-audit`,
  description: "A focused diagnostic for SaaS, Shopify, and e-commerce teams that need to find bottlenecks in onboarding, support workflows, SOPs, handoffs, and operational execution.",
  provider: { "@type": "Person", name: "Jesel Cura", url: SITE_URL },
  areaServed: "Worldwide",
  serviceType: "Operations Audit",
};

const caseStudiesSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Customer Success & Operations Case Studies",
  url: `${SITE_URL}/case-studies`,
  description: "Examples and templates showing customer success, onboarding, support operations, SOP, CRM workflow, and ecommerce customer experience work.",
  mainEntity: {
    "@type": "ItemList",
    itemListElement: caseStudies.map((study, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${SITE_URL}/case-studies/${study.slug}`,
      name: study.title,
      description: study.excerpt,
    })),
  },
};
const contactPageSchema = { "@context": "https://schema.org", "@type": "ContactPage", name: "Book a Discovery Call | Jesel Cura", url: `${SITE_URL}/contact`, about: professionalServiceSchema };

export function JsonLd({ variant = "home" }: { variant?: JsonLdVariant }) {
  const schemas = variant === "home" ? [personSchema, professionalServiceSchema, websiteSchema] : variant === "services" ? serviceSchemas : variant === "faq" ? [faqSchema] : variant === "caseStudies" ? [caseStudiesSchema] : variant === "operationsAudit" ? [operationsAuditSchema] : variant === "fractionalCs" ? [fractionalCsSchema, fractionalCsFaqSchema] : variant === "csOps" ? [csOpsSchema, csOpsFaqSchema] : variant === "shopifyEcommerceOps" ? [shopifyEcommerceOpsSchema, shopifyEcommerceOpsFaqSchema] : variant === "shopifyOps" ? [shopifyOpsSchema, shopifyOpsFaqSchema] : [contactPageSchema];
  return <>{schemas.map((schema, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />)}</>;
}
