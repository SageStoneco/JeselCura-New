import Link from "next/link";
import { FAQAccordion } from "@/components/FAQAccordion";
import { BookCall } from "@/components/BookCall";
import { JsonLd } from "@/components/JsonLd";
import { CTA } from "@/components/CTA";
import { ServiceCard } from "@/components/ServiceCard";
import { faqItems, pageMetadata } from "@/content/site";
import { primaryServices, services } from "@/content/services";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(pageMetadata.services);

export default function ServicesPage() {
  return (
    <>
      <JsonLd variant="services" path="/services" title={pageMetadata.services.title} />
      <section className="section section-soft">
        <div className="container-shell max-w-4xl text-center">
          <p className="eyebrow justify-center">Services</p>
          <h1 className="type-page-title mt-4">Customer Success &amp; Operations Services</h1>
          <p className="type-body-lg mt-5 text-muted">
            Practical support for lean SaaS, Shopify, ecommerce, and service teams that need calmer onboarding, support workflows, SOPs, ownership, and recurring operating rhythms.
          </p>
          <div className="mt-8 flex justify-center">
            <BookCall location="services-hero" />
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container-shell">
          <p className="eyebrow">Primary services</p>
          <h2 className="type-section-title mt-3 max-w-3xl">Start with the customer operations bottleneck in front of you</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {primaryServices.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container-shell">
          <p className="eyebrow">Additional cleanup paths</p>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.filter((service) => !service.priority).map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
          </div>
        </div>
      </section>
      <section className="section">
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
