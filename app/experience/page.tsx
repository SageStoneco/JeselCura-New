import Image from "next/image";
import { CTA } from "@/components/CTA";
import { JsonLd } from "@/components/JsonLd";
import { brand, experience, pageMetadata } from "@/content/site";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(pageMetadata.experience);

export default function ExperiencePage() {
  return (
    <>
      <JsonLd variant="experience" path="/experience" title={pageMetadata.experience.title} />
      <section className="section section-soft">
        <div className="container-shell grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
          <p className="eyebrow">Experience</p>
          <h1 className="type-page-title mt-4">Experience Across Operations, Customer Success, Ecommerce, and Real Estate</h1>
          <p className="type-body-lg mt-5 text-muted">
            A practical background across operations leadership, customer support and success, workflow improvement, documentation, team coordination, and business support.
          </p>
          </div>
          <div className="surface mx-auto w-full max-w-[400px] overflow-hidden p-3">
            <Image
              src={brand.portraits.remoteOffice.src}
              alt={brand.portraits.remoteOffice.alt}
              width={brand.portraits.remoteOffice.width}
              height={brand.portraits.remoteOffice.height}
              priority
              sizes="(min-width: 1024px) 400px, 92vw"
              className="hero-photo aspect-[4/5] w-full rounded-[10px] object-cover object-[50%_28%]"
            />
          </div>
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
