import { CTA } from "@/components/CTA";
import { experience, pageMetadata } from "@/content/site";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(pageMetadata.experience);

export default function ExperiencePage() {
  return (
    <>
      <section className="section section-soft">
        <div className="container-shell max-w-4xl text-center">
          <p className="eyebrow">Experience</p>
          <h1 className="type-page-title mt-4">Experience Across Operations, Customer Success, Ecommerce, and Real Estate</h1>
          <p className="type-body-lg mt-5 text-charcoal/72">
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
                <p className="mt-2 font-bold text-charcoal/70">{item.company}</p>
              </div>
              <p className="type-body-lg text-charcoal/72">{item.scope}</p>
            </article>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
