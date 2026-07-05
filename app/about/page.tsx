import Image from "next/image";
import Link from "next/link";
import { CTA } from "@/components/CTA";
import { brand, pageMetadata, workStarts } from "@/content/site";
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
            <h1 className="mt-4 text-5xl md:text-6xl">About Jesel Cura</h1>
            <div className="mt-6 grid gap-4 text-lg leading-8 text-charcoal/72">
              <p>My work sits at the intersection of operations and customer experience. I help businesses bring order to onboarding, internal coordination, documentation, recurring workflows, reporting, and customer-facing processes.</p>
              <p>I am most effective when growth is happening, complexity is increasing, and the business needs more operational clarity without adding unnecessary process.</p>
              <p>Explore my <Link href="/services" className="font-bold underline">customer success and operations services</Link>, review <Link href="/case-studies" className="font-bold underline">case studies</Link>, or <Link href="/contact" className="font-bold underline">book a discovery call</Link>.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container-shell">
          <p className="eyebrow">How I work</p>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {workStarts.map((item) => (
              <article key={item.title} className="surface p-6">
                <h2 className="text-2xl">{item.title}</h2>
                <p className="mt-3 text-sm leading-7 text-charcoal/68">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CTA title="Looking for a stronger operational backbone?" />
    </>
  );
}
