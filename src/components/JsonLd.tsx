import { caseStudies } from "@/content/case-studies";
import { faqItems, site, contactInfo } from "@/content/site";

export function JsonLd({ variant = "home", path = "/" }: { variant?: "home" | "faq" | "caseStudies" | "contact"; path?: string }) {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: contactInfo.name,
    url: site.url,
    jobTitle: contactInfo.role,
    email: contactInfo.email,
    sameAs: [contactInfo.linkedin],
  };

  const professionalService = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Jesel Cura Customer Success & Operations Consulting",
    url: site.url,
    founder: { "@type": "Person", name: contactInfo.name },
    areaServed: "Worldwide",
    serviceType: ["Operations Audit", "Shopify Operations Support", "Fractional Customer Success Consulting"],
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  const collection = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Customer Success & Operations Case Studies",
    url: `${site.url}/case-studies`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: caseStudies.map((study, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: study.title,
        url: `${site.url}/case-studies/${study.slug}`,
      })),
    },
  };

  const contact = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Book a Discovery Call | Jesel Cura",
    url: `${site.url}${path}`,
    about: professionalService,
  };

  const schemas = variant === "faq" ? [faq] : variant === "caseStudies" ? [collection] : variant === "contact" ? [contact] : [person, professionalService];

  return (
    <>
      {schemas.map((schema, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
    </>
  );
}
