import { contactInfo } from "../../data/assets";
import { SITE_URL } from "../../lib/seo";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Jesel Cura",
  url: SITE_URL,
  jobTitle: "Shopify Developer, Frontend Developer, Customer Success Specialist",
  sameAs: [SITE_URL, contactInfo.linkedin],
};

export function PersonJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
    />
  );
}
