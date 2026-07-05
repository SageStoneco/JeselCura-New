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
          <p className="eyebrow">FAQ</p>
          <h1 className="mt-4 text-5xl md:text-6xl">Frequently Asked Questions</h1>
          <p className="mt-5 text-lg leading-8 text-charcoal/70">
            Answers about working with Jesel Cura for customer success consulting, onboarding workflows, support operations, Shopify operations, SOPs, and fractional support.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container-shell max-w-4xl">
          <FAQAccordion items={faqItems} />
        </div>
      </section>
      <CTA />
    </>
  );
}
