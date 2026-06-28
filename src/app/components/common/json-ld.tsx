import { contactInfo } from "../../data/assets";
import { faqs } from "../../data/site";
import { SITE_URL } from "../../lib/seo";

type JsonLdVariant = "home" | "services" | "faq" | "contact" | "fractionalCs";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Jesel Cura",
  url: SITE_URL,
  image: `${SITE_URL}/og-image.svg`,
  jobTitle: "Fractional Customer Success and Operations Consultant",
  description:
    "Jesel Cura helps SaaS, Shopify, and e-commerce teams improve onboarding, support workflows, SOPs, customer handoffs, retention operations, and day-to-day operations.",
  sameAs: [SITE_URL, contactInfo.linkedin],
  email: contactInfo.email,
};

const services = [
  ["Operations Audit", "Workflow review, bottleneck identification, support and onboarding process assessment, SOP review, and a prioritized action plan."],
  ["Operations Optimization Sprint", "Implementation support for SOP cleanup, helpdesk workflows, onboarding flows, customer handoffs, process documentation, and lightweight automation recommendations."],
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
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Customer success and operations consulting services",
    itemListElement: services.map(([name, description]) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name, description, provider: { "@type": "Person", name: "Jesel Cura" } },
    })),
  },
};

const websiteSchema = { "@context": "https://schema.org", "@type": "WebSite", name: "Jesel Cura", url: SITE_URL };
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
const contactPageSchema = { "@context": "https://schema.org", "@type": "ContactPage", name: "Book a Discovery Call | Jesel Cura", url: `${SITE_URL}/contact`, about: professionalServiceSchema };

export function JsonLd({ variant = "home" }: { variant?: JsonLdVariant }) {
  const schemas = variant === "home" ? [personSchema, professionalServiceSchema, websiteSchema] : variant === "services" ? serviceSchemas : variant === "faq" ? [faqSchema] : variant === "fractionalCs" ? [fractionalCsSchema] : [contactPageSchema];
  return <>{schemas.map((schema, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />)}</>;
}
