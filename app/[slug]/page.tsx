import { notFound } from "next/navigation";
import Link from "next/link";
import { CTA } from "@/components/CTA";
import { JsonLd } from "@/components/JsonLd";
import { FAQAccordion } from "@/components/FAQAccordion";
import { faqItems } from "@/content/site";
import { getService, services } from "@/content/services";
import { createMetadata } from "@/lib/metadata";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return createMetadata({
    title: service.metadataTitle,
    description: service.description,
    path: `/${service.slug}`,
  });
}

export default async function ServiceLandingPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  return (
    <>
      <JsonLd variant="service" path={`/${service.slug}`} title={service.title} description={service.description} breadcrumbs={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: service.shortTitle, path: `/${service.slug}` }]} />
      <section className="section section-soft">
        <div className="container-shell max-w-4xl">
          <p className="eyebrow">{service.eyebrow}</p>
          <h1 className="type-page-title mt-4">{service.title}</h1>
          <p className="type-body-lg mt-5 text-charcoal/72">{service.summary}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="button button-primary">{service.slug === "fractional-customer-success-manager" ? "Discuss Fractional Customer Success Support" : service.slug === "customer-success-operations-consultant" ? "Review Your Customer Success Operations" : service.slug === "shopify-operations-support" ? "Review Your Shopify Support Workflow" : service.slug === "sop-consulting" ? "Discuss Your SOP Documentation" : service.slug === "crm-workflow-cleanup" ? "Review Your CRM Workflow" : service.slug === "customer-onboarding-workflows" ? "Review Your Customer Onboarding Workflow" : service.slug === "support-operations-consulting" ? "Improve Your Support Operations" : service.slug === "ecommerce-operations-consultant" ? "Review Your Ecommerce Operations" : "Book a Call"}</Link>
            <Link href="/services" className="button button-secondary">Compare Services</Link>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="surface p-6">
            <p className="eyebrow">Best fit</p>
            <h2 className="type-subsection-title mt-3">{service.bestFor}</h2>
            <p className="type-card-body mt-5 text-charcoal/72">{service.description}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {service.problems.map((item) => (
              <div key={item} className="surface type-card-body p-5 font-semibold text-charcoal/78">{item}</div>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container-shell grid gap-8 md:grid-cols-2">
          <div>
            <p className="eyebrow">Services included</p>
            <ul className="mt-5 grid gap-3">
              {service.deliverables.map((item) => (
                <li key={item} className="surface type-card-body p-4 font-semibold text-charcoal/78">{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow">Outcomes</p>
            <ul className="mt-5 grid gap-3">
              {service.outcomes.map((item) => (
                <li key={item} className="surface type-card-body p-4 font-semibold text-charcoal/78">{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container-shell max-w-4xl">
          <p className="eyebrow">FAQ</p>
          <div className="mt-6">
            <FAQAccordion items={faqItems.slice(0, 4)} />
          </div>
        </div>
      </section>
      <CTA title={`Ready to discuss ${service.shortTitle.toLowerCase()}?`} description="Review your workflow, customer friction, team capacity, and the next practical step." />
    </>
  );
}
