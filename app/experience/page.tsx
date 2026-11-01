import { CTA } from "@/components/CTA";
import { JsonLd } from "@/components/JsonLd";
import { brand, experience, pageMetadata } from "@/content/site";
import { createMetadata } from "@/lib/metadata";
import Link from "next/link";
import { BookCall } from "@/components/BookCall";
import { Emph, PageHero, PortraitPanel } from "@/components/PageHero";

export const metadata = createMetadata(pageMetadata.experience);

export default function ExperiencePage() {
  return (
    <>
      <JsonLd variant="experience" path="/experience" title={pageMetadata.experience.title} />
      <PageHero
        eyebrow="Experience"
        title={<>Experience Across <Emph>Operations</Emph>, Customer Success, Ecommerce, and Real Estate</>}
        lede={<p>A practical background across operations leadership, customer support and success, workflow improvement, documentation, team coordination, and business support.</p>}
        actions={
          <>
            <BookCall location="experience-hero" />
            <Link href="/about" className="button button-secondary">About Jesel</Link>
          </>
        }
        aside={<PortraitPanel image={brand.portraits.remoteOffice} objectPosition="50% 28%" />}
      />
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
