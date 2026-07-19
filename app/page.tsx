import Link from "next/link";
import { CTA } from "@/components/CTA";
import { Eyebrow } from "@/components/Eyebrow";
import { FAQAccordion } from "@/components/FAQAccordion";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { SectionReveal } from "@/components/SectionReveal";
import { ServiceCard } from "@/components/ServiceCard";
import { TrustStrip } from "@/components/TrustStrip";
import { caseStudies } from "@/content/case-studies";
import { blogPosts } from "@/content/blog";
import { audiences, faqItems, homepageAnswer, pageMetadata, proofPoints, resourceClusters, whyWorkWithMe, workStarts } from "@/content/site";
import { primaryServices } from "@/content/services";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(pageMetadata.home);

export default function HomePage() {
  return (
    <>
      <JsonLd />
      <Hero />
      <TrustStrip />

      <section className="section">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
          <SectionReveal>
            <Eyebrow>Why this matters</Eyebrow>
            <h2 className="type-section-title mt-3">The recurring work gets easier to see, own, and improve</h2>
            <p className="type-body-lg mt-6 max-w-2xl text-charcoal/74">{homepageAnswer}</p>
          </SectionReveal>
          <div className="grid gap-3 sm:grid-cols-2">
            {whyWorkWithMe.map((item) => (
              <div key={item.title} className="surface p-5">
                <h3 className="type-card-title-sm">{item.title}</h3>
                <p className="type-card-body mt-2 text-charcoal/72">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container-shell">
          <SectionReveal>
            <Eyebrow>Services</Eyebrow>
            <h2 className="type-section-title mt-3 max-w-3xl">Choose the support path that fits the operational bottleneck</h2>
            <p className="type-body-lg mt-6 max-w-3xl text-charcoal/74">
              Four focused ways to clean up customer-facing systems without overbuilding process or hiring before the team is ready.
            </p>
          </SectionReveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {primaryServices.map((service) => (
              <SectionReveal key={service.slug}>
                <ServiceCard service={service} />
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-shell">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
            <div>
              <Eyebrow>Proof of fit</Eyebrow>
              <h2 className="type-section-title mt-3">Built for lean teams that need calmer customer operations</h2>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {proofPoints.map((item) => (
                <article key={item.title} className="surface p-6">
                  <h3 className="type-card-title-sm">{item.title}</h3>
                  <p className="type-card-body mt-3 text-charcoal/72">{item.body}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {audiences.map((item) => (
              <article key={item.title} className="surface p-6">
                <h3 className="type-card-title-sm">{item.title}</h3>
                <p className="type-card-body mt-3 text-charcoal/72">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-plum text-cloud">
        <div className="container-shell">
          <Eyebrow className="text-gold">How it works</Eyebrow>
          <h2 className="type-section-title mt-3 max-w-3xl text-cloud">Simple, practical, and tied to the workflow your team already runs</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {workStarts.map((step, index) => (
              <article key={step.title} className="rounded-[16px] border border-white/12 bg-white/[0.04] p-7">
                <p className="font-mono text-sm font-semibold tracking-[0.14em] text-gold">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="type-card-title-sm mt-4 text-cloud">{step.title}</h3>
                <p className="type-card-body mt-3 text-lavender/80">{step.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-shell">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Eyebrow>Stories</Eyebrow>
              <h2 className="type-section-title mt-3">Practical workflow examples for clearer customer operations</h2>
            </div>
            <Link href="/case-studies" className="button button-secondary">
              View case studies
            </Link>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {caseStudies.map((study) => (
              <article key={study.slug} className="surface p-7">
                <p className="eyebrow">{study.category}</p>
                <h3 className="type-case-title mt-3">{study.title}</h3>
                <p className="type-card-body mt-4 text-charcoal/72"><strong>Problem:</strong> {study.problem}</p>
                <p className="type-card-body mt-3 text-charcoal/72"><strong>Outcome:</strong> {study.outcome}</p>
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
          <Eyebrow>Resources</Eyebrow>
          <h2 className="type-section-title mt-3 max-w-3xl">Read by the system you need to improve</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {resourceClusters.map((cluster) => (
              <article key={cluster.title} className="surface p-6">
                <h3 className="type-card-title-sm">{cluster.title}</h3>
                <p className="type-card-body mt-3 text-charcoal/72">{cluster.description}</p>
                <div className="mt-5 grid gap-2">
                  {cluster.links.map((link) => (
                    <Link key={link.href} href={link.href} className="type-fine font-bold text-charcoal underline decoration-sage/45 decoration-2 underline-offset-4 hover:text-sage">
                      {link.label}
                    </Link>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {blogPosts.slice(0, 3).map((post) => (
              <article key={post.slug} className="surface p-7">
                <p className="eyebrow">{post.category}</p>
                <h3 className="type-blog-title mt-3">{post.title}</h3>
                <p className="type-card-body mt-3 text-charcoal/72">{post.excerpt}</p>
                <Link href={`/blog/${post.slug}`} className="mt-6 inline-flex font-extrabold text-charcoal underline decoration-sage/45 decoration-2 underline-offset-4 hover:text-sage">
                  Read post
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="type-section-title mt-3">Questions before you book a call</h2>
            <p className="type-body-lg mt-5 text-charcoal/72">
              A few practical answers about scope, timing, tools, and what the first 90 days can improve.
            </p>
          </div>
          <FAQAccordion items={faqItems.slice(0, 5)} />
        </div>
      </section>

      <CTA />
    </>
  );
}
