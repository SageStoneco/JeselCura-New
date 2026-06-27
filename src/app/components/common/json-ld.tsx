import { contactInfo } from "../../data/assets";
import { services } from "../../data/site";
import { SITE_URL } from "../../lib/seo";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Jesel Cura",
  url: SITE_URL,
  image: `${SITE_URL}/og-image.svg`,
  jobTitle: "Virtual Assistant, Customer Support Specialist, Customer Success and Operations Support Professional",
  description:
    "Jesel Cura provides virtual assistant, customer support, customer success, and operations support services for founders and growing businesses.",
  sameAs: [SITE_URL, contactInfo.linkedin],
  email: contactInfo.email,
};

const professionalServiceSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Jesel Cura Virtual Assistant, Customer Support & Operations Support",
  url: SITE_URL,
  image: `${SITE_URL}/og-image.svg`,
  description:
    "Professional virtual assistant, customer support, customer success, and operations support services for founders, e-commerce teams, real estate operators, and growing businesses.",
  founder: { "@type": "Person", name: "Jesel Cura", url: SITE_URL },
  areaServed: "Worldwide",
  serviceType: [
    "Virtual assistant services",
    "Customer support services",
    "Customer success support",
    "Operations support",
    "SOP development",
    "CRM and workflow systems support",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Jesel Cura services",
    itemListElement: services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.title,
        description: service.summary,
        url: `${SITE_URL}/services#${service.slug}`,
      },
    })),
  },
};

export function JsonLd() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(professionalServiceSchema) }}
      />
    </>
  );
}
