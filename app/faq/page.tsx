import { CTA } from "@/components/CTA";
import { FAQAccordion } from "@/components/FAQAccordion";
import { JsonLd } from "@/components/JsonLd";
import { faqItems, pageMetadata } from "@/content/site";
import { createMetadata } from "@/lib/metadata";
import Link from "next/link";
import { BookCall } from "@/components/BookCall";
import { Emph, PageHero } from "@/components/PageHero";

export const metadata = createMetadata(pageMetadata.faq);

export default function FAQPage() {
  return (
    <>
      <JsonLd variant="faq" path="/faq" />
      <PageHero
        eyebrow="FAQ"
        title={<>Frequently Asked <Emph>Questions</Emph></>}
        lede={<p>Answers about working with Jesel Cura for customer success consulting, onboarding workflows, support operations, Shopify operations, SOPs, and fractional support.</p>}
      />
      <section className="section">
        <div className="container-shell grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:items-start">
          <FAQAccordion items={faqItems} headingLevel={2} />
          <aside className="on-plum surface-plum rounded-[22px] bg-plum p-7 text-cloud lg:sticky lg:top-24">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-gold">Still deciding?</p>
            <h2 className="type-card-title mt-3 text-cloud">Ask it on a call instead</h2>
            <p className="type-card-body mt-3 text-lavender">
              A 30 to 45 minute conversation usually answers the questions a page cannot: your tools, your team, and where to start.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <BookCall location="faq-aside" />
              <Link href="/contact" className="type-fine font-bold text-cloud underline decoration-coral decoration-2 underline-offset-4 hover:text-gold">
                Or send a message
              </Link>
            </div>
          </aside>
        </div>
      </section>
      <CTA />
    </>
  );
}
