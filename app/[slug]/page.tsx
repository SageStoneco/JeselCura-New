import { notFound } from "next/navigation";
import Link from "next/link";
import { CTA } from "@/components/CTA";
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
      <section className="section section-soft">
        <div className="container-shell max-w-4xl">
          <p className="eyebrow">{service.eyebrow}</p>
          <h1 className="mt-4 text-5xl md:text-6xl">{service.title}</h1>
          <p className="mt-5 text-lg leading-8 text-charcoal/70">{service.summary}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="button button-primary">Book a Call</Link>
            <Link href="/services" className="button button-secondary">Compare Services</Link>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="surface p-6">
            <p className="eyebrow">Best fit</p>
            <h2 className="mt-3 text-3xl">{service.bestFor}</h2>
            <p className="mt-5 text-charcoal/70">{service.description}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {service.problems.map((item) => (
              <div key={item} className="surface p-5 text-sm font-semibold text-charcoal/75">{item}</div>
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
                <li key={item} className="surface p-4 text-sm font-semibold text-charcoal/76">{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow">Outcomes</p>
            <ul className="mt-5 grid gap-3">
              {service.outcomes.map((item) => (
                <li key={item} className="surface p-4 text-sm font-semibold text-charcoal/76">{item}</li>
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
      <CTA title={`Ready to discuss ${service.shortTitle.toLowerCase()}?`} description="Book a call to review your workflow, customer friction, team capacity, and the next practical step." />
    </>
  );
}
