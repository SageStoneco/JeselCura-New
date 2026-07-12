import Link from "next/link";
import { CTA } from "@/components/CTA";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { SectionReveal } from "@/components/SectionReveal";
import { ServiceCard } from "@/components/ServiceCard";
import { caseStudies } from "@/content/case-studies";
import { blogPosts } from "@/content/blog";
import { audiences, homepageAnswer, pageMetadata, whyItWorks, workStarts } from "@/content/site";
import { services } from "@/content/services";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(pageMetadata.home);

export default function HomePage() {
  return (
    <>
      <JsonLd />
      <Hero />

      <section className="section">
        <div className="container-shell">
          <SectionReveal>
            <p className="eyebrow">Service discovery</p>
            <h2 className="mt-3 max-w-3xl text-[clamp(2rem,4vw,4rem)] leading-none tracking-[-0.04em]">Choose the support path that fits the bottleneck</h2>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-charcoal/72">{homepageAnswer}</p>
          </SectionReveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {services.slice(0, 4).map((service) => (
              <SectionReveal key={service.slug}>
                <ServiceCard service={service} />
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container-shell">
          <p className="eyebrow">Who this is for</p>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {audiences.map((item) => (
              <article key={item.title} className="surface p-7">
                <h3 className="text-[1.6rem] leading-[1.04] tracking-[-0.025em]">{item.title}</h3>
                <p className="mt-3 text-[0.98rem] leading-7 text-charcoal/70">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionReveal>
            <p className="eyebrow">Why this works</p>
            <h2 className="mt-3 text-[clamp(2rem,4vw,4rem)] leading-none tracking-[-0.04em]">The recurring work gets easier to see, own, and improve</h2>
          </SectionReveal>
          <div className="grid gap-3 sm:grid-cols-2">
            {whyItWorks.map((item) => (
              <div key={item} className="surface p-5 text-[0.98rem] font-bold leading-7 text-charcoal/78">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container-shell">
          <p className="eyebrow">How the work starts</p>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {workStarts.map((step, index) => (
              <article key={step.title} className="surface p-7">
                <p className="text-sm font-bold text-gold">Step {index + 1}</p>
                <h3 className="mt-4 text-[1.6rem] leading-[1.04] tracking-[-0.025em]">{step.title}</h3>
                <p className="mt-3 text-[0.98rem] leading-7 text-charcoal/70">{step.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-shell">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">Case study previews</p>
              <h2 className="mt-3 text-[clamp(2rem,4vw,4rem)] leading-none tracking-[-0.04em]">Practical workflow examples for clearer customer operations</h2>
            </div>
            <Link href="/case-studies" className="button button-secondary">
              View case studies
            </Link>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {caseStudies.map((study) => (
              <article key={study.slug} className="surface p-7">
                <p className="eyebrow">{study.category}</p>
                <h3 className="mt-3 text-[1.78rem] leading-[1.04] tracking-[-0.025em]">{study.title}</h3>
                <p className="mt-4 text-[0.98rem] leading-7 text-charcoal/70"><strong>Problem:</strong> {study.problem}</p>
                <p className="mt-3 text-[0.98rem] leading-7 text-charcoal/70"><strong>Outcome:</strong> {study.outcome}</p>
                <Link href={`/case-studies/${study.slug}`} className="mt-6 inline-flex font-extrabold text-charcoal underline decoration-sage/45 decoration-2 underline-offset-4 hover:text-sage">
                  Read case study
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container-shell">
          <p className="eyebrow">Latest resources</p>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {blogPosts.slice(0, 3).map((post) => (
              <article key={post.slug} className="surface p-7">
                <p className="eyebrow">{post.category}</p>
                <h3 className="mt-3 text-[1.6rem] leading-[1.04] tracking-[-0.025em]">{post.title}</h3>
                <p className="mt-3 text-[0.98rem] leading-7 text-charcoal/70">{post.excerpt}</p>
                <Link href={`/blog/${post.slug}`} className="mt-6 inline-flex font-extrabold text-charcoal underline decoration-sage/45 decoration-2 underline-offset-4 hover:text-sage">
                  Read post
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
