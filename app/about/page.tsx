import Image from "next/image";
import Link from "next/link";
import { CTA } from "@/components/CTA";
import { audiences, brand, calmSystemsFramework, pageMetadata } from "@/content/site";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(pageMetadata.about);

export default function AboutPage() {
  return (
    <>
      <section className="section section-soft">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="surface overflow-hidden p-3">
            <Image src={brand.casualPortrait} alt="Jesel Cura outdoor portrait" width={900} height={1125} className="aspect-[4/5] rounded-lg object-cover object-center" />
          </div>
          <div>
            <p className="eyebrow">About</p>
            <h1 className="type-page-title mt-4">About Jesel Cura</h1>
            <div className="type-body-lg mt-6 grid gap-4 text-charcoal/74">
              <p>My work sits at the intersection of operations and customer experience. I help lean teams bring order to onboarding, support workflows, SOPs, CRM visibility, reporting, and recurring customer-facing processes.</p>
              <p>I have worked across business operations, client success, ecommerce support, remote team management, documentation, reporting, and real estate operations. That mix makes me useful when a team needs practical systems that work inside the tools and constraints they already have.</p>
              <p>I am most effective when growth is happening, complexity is increasing, and the business needs calmer operational clarity without adding unnecessary process.</p>
              <p>Explore my <Link href="/services" className="font-bold underline">customer success and operations services</Link>, review <Link href="/case-studies" className="font-bold underline">case studies</Link>, or <Link href="/contact" className="font-bold underline">book a discovery call</Link>.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container-shell">
          <p className="eyebrow">Who I typically help</p>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {audiences.map((item) => (
              <article key={item.title} className="surface p-6">
                <h2 className="type-card-title-sm">{item.title}</h2>
                <p className="type-card-body mt-3 text-charcoal/72">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container-shell">
          <p className="eyebrow">Calm Systems for Recurring Work</p>
          <h2 className="type-section-title mt-3 max-w-3xl">A practical framework for customer operations that keep repeating</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {calmSystemsFramework.map((item) => (
              <article key={item.title} className="surface p-6">
                <h2 className="type-card-title-sm">{item.title}</h2>
                <p className="type-card-body mt-3 text-charcoal/72">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CTA title="Looking for a stronger operational backbone?" />
    </>
  );
}
