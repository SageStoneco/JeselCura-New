import { CTA } from "@/components/CTA";
import { FAQAccordion } from "@/components/FAQAccordion";
import { JsonLd } from "@/components/JsonLd";
import { faqItems, pageMetadata } from "@/content/site";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(pageMetadata.faq);

export default function FAQPage() {
  return (
    <>
      <JsonLd variant="faq" path="/faq" />
      <section className="section section-soft">
        <div className="container-shell max-w-4xl text-center">
          <p className="eyebrow justify-center">FAQ</p>
          <h1 className="type-page-title mt-4">Frequently Asked Questions</h1>
          <p className="type-body-lg mt-5 text-muted">
            Answers about working with Jesel Cura for customer success consulting, onboarding workflows, support operations, Shopify operations, SOPs, and fractional support.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container-shell max-w-4xl">
          <FAQAccordion items={faqItems} headingLevel={2} />
        </div>
      </section>
      <CTA />
    </>
  );
}
