import { notFound } from "next/navigation";
import Link from "next/link";
import { CTA } from "@/components/CTA";
import { JsonLd } from "@/components/JsonLd";
import { FAQAccordion } from "@/components/FAQAccordion";
import { faqItems, workStarts } from "@/content/site";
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
  const whoFor = service.whoFor ?? service.problems;
  const workOn = service.workOn ?? service.deliverables;

  return (
    <>
      <JsonLd variant="service" path={`/${service.slug}`} title={service.title} description={service.description} breadcrumbs={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: service.shortTitle, path: `/${service.slug}` }]} />
      <section className="section section-soft">
        <div className="container-shell max-w-4xl">
          <p className="eyebrow">{service.eyebrow}</p>
          <h1 className="type-page-title mt-4">{service.title}</h1>
          <p className="type-body-lg mt-5 text-charcoal/72">{service.heroSubtitle ?? service.summary}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="button button-primary">Book a call</Link>
            <Link href="/services" className="button button-secondary">Compare Services</Link>
          </div>
          <p className="type-fine mt-4 max-w-2xl font-semibold text-charcoal/62">{service.microcopy ?? "We will spend 30 to 45 minutes mapping the current workflow and the clearest next step."}</p>
        </div>
      </section>
      <section className="section">
        <div className="container-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="surface p-6">
            <p className="eyebrow">Who this is for</p>
            <h2 className="type-subsection-title mt-3">Teams that need this support</h2>
            <p className="type-card-body mt-5 font-semibold text-charcoal/78">{service.bestFor}</p>
            <p className="type-card-body mt-4 text-charcoal/72">{service.description}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {whoFor.map((item) => (
              <div key={item} className="surface type-card-body p-5 font-semibold text-charcoal/78">{item}</div>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container-shell grid gap-8 md:grid-cols-2">
          <div>
            <p className="eyebrow">What we work on</p>
            <h2 className="type-subsection-title mt-3">Workflow cleanup areas</h2>
            <ul className="mt-5 grid gap-3">
              {workOn.map((item) => (
                <li key={item} className="surface type-card-body p-4 font-semibold text-charcoal/78">{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow">Outcomes</p>
            <h2 className="type-subsection-title mt-3">What improves</h2>
            <ul className="mt-5 grid gap-3">
              {service.outcomes.map((item) => (
                <li key={item} className="surface type-card-body p-4 font-semibold text-charcoal/78">{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container-shell">
          <p className="eyebrow">How engagements work</p>
          <h2 className="type-section-title mt-3 max-w-3xl">A practical path from friction to operating rhythm</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {workStarts.map((step, index) => (
              <article key={step.title} className="surface p-6">
                <p className="type-fine font-bold text-gold">Step {index + 1}</p>
                <h3 className="type-card-title-sm mt-3">{step.title}</h3>
                <p className="type-card-body mt-3 text-charcoal/72">{step.body}</p>
              </article>
            ))}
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
      <CTA title={`Ready to discuss ${service.shortTitle.toLowerCase()}?`} description={service.microcopy ?? "Review your workflow, customer friction, team capacity, and the next practical step."} />
    </>
  );
}
