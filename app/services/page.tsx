import Link from "next/link";
import { FAQAccordion } from "@/components/FAQAccordion";
import { CTA } from "@/components/CTA";
import { ServiceCard } from "@/components/ServiceCard";
import { faqItems, pageMetadata } from "@/content/site";
import { services } from "@/content/services";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(pageMetadata.services);

export default function ServicesPage() {
  return (
    <>
      <section className="section section-soft">
        <div className="container-shell max-w-4xl text-center">
          <p className="eyebrow">Services</p>
          <h1 className="type-page-title mt-4">Customer Success &amp; Operations Services</h1>
          <p className="type-body-lg mt-5 text-charcoal/72">
            Practical customer success and operations services for SaaS, Shopify, and ecommerce teams that need cleaner onboarding, support workflows, SOPs, CRM processes, and retention operations.
          </p>
          <Link href="/contact" className="button button-primary mt-8">
            Book a Call
          </Link>
        </div>
      </section>
      <section className="section">
        <div className="container-shell grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </section>
      <section className="section section-soft">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="eyebrow">Compare Services</p>
            <h2 className="type-section-title mt-3">Choose the engagement that matches your operational need</h2>
          </div>
          <FAQAccordion items={faqItems.slice(0, 4)} />
        </div>
      </section>
      <CTA />
    </>
  );
}
