import { CTA } from "@/components/CTA";
import { JsonLd } from "@/components/JsonLd";
import { experience, pageMetadata } from "@/content/site";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(pageMetadata.experience);

export default function ExperiencePage() {
  return (
    <>
      <JsonLd variant="experience" path="/experience" title={pageMetadata.experience.title} />
      <section className="section section-soft">
        <div className="container-shell max-w-4xl text-center">
          <p className="eyebrow justify-center">Experience</p>
          <h1 className="type-page-title mt-4">Experience Across Operations, Customer Success, Ecommerce, and Real Estate</h1>
          <p className="type-body-lg mt-5 text-muted">
            A practical background across operations leadership, customer support and success, workflow improvement, documentation, team coordination, and business support.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container-shell grid gap-5">
          {experience.map((item) => (
            <article key={`${item.role}-${item.company}`} className="surface grid gap-4 p-6 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="eyebrow">{item.period}</p>
                <h2 className="type-card-title mt-3">{item.role}</h2>
                <p className="mt-2 font-bold text-muted">{item.company}</p>
              </div>
              <p className="type-body-lg text-muted">{item.scope}</p>
            </article>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
