import { contactInfo } from "../../data/assets";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Jesel Cura",
  url: "https://www.jeselcura.me",
  jobTitle: "Shopify Developer, Frontend Developer, Customer Success Specialist",
  sameAs: [contactInfo.linkedin],
};

function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function PersonJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(personJsonLd) }}
    />
  );
}
