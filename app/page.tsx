import Link from "next/link";
import { CTA } from "@/components/CTA";
import { Eyebrow } from "@/components/Eyebrow";
import { FAQAccordion } from "@/components/FAQAccordion";
import { Hero } from "@/components/Hero";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { KuhaCard } from "@/components/KuhaCard";
import { SectionReveal } from "@/components/SectionReveal";
import { ServiceCard } from "@/components/ServiceCard";
import { Testimonials } from "@/components/Testimonials";
import { TrackRecord } from "@/components/TrackRecord";
import { TrustStrip } from "@/components/TrustStrip";
import { caseStudies } from "@/content/case-studies";
import { blogPosts } from "@/content/blog";
import { audiences, faqItems, homepageAnswer, pageMetadata, proofPoints, workStarts } from "@/content/site";
import { primaryServices } from "@/content/services";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(pageMetadata.home);

export default function HomePage() {
  return (
    <>
      <JsonLd />
      <Hero />
      <TrustStrip />

      {/* One section covers what changes. The page previously ran this argument
          twice - six "why" cards and then seven "proof of fit" cards saying the
          same thing before any evidence appeared. */}
      <section className="section">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
          <SectionReveal>
            <Eyebrow>Why this matters</Eyebrow>
            <h2 className="type-section-title mt-3">The recurring work gets easier to see, own, and improve</h2>
            <p className="type-body-lg mt-6 max-w-2xl text-muted">{homepageAnswer}</p>
          </SectionReveal>
          <div className="stagger grid gap-5 md:grid-cols-3">
            {proofPoints.map((item) => (
              <article key={item.title} className="surface lift group p-6">
                <Icon name={item.icon} className="size-6 text-teal-deep" />
                <h3 className="type-card-title-sm mt-4">{item.title}</h3>
                <p className="type-card-body mt-3 text-muted">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <TrackRecord />

      <section className="section section-soft">
        <div className="container-shell">
          <SectionReveal>
            <Eyebrow>Services</Eyebrow>
            <h2 className="type-section-title mt-3 max-w-3xl">Choose the support path that fits the operational bottleneck</h2>
            <p className="type-body-lg mt-6 max-w-3xl text-muted">
              Four focused ways to clean up customer-facing systems without overbuilding process or hiring before the team is ready.
            </p>
          </SectionReveal>
          <div className="stagger mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {primaryServices.map((service) => (
              <SectionReveal key={service.slug} className="h-full">
                <ServiceCard service={service} />
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="on-plum section bg-plum text-cloud">
        <div className="container-shell">
          <Eyebrow className="text-gold">How it works</Eyebrow>
          <h2 className="type-section-title mt-3 max-w-3xl text-cloud">Simple, practical, and tied to the workflow your team already runs</h2>
          <ol className="stagger mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {workStarts.map((step, index) => (
              <li key={step.title} className="rounded-[16px] border border-white/12 bg-white/[0.04] p-7">
                <p className="flex items-center justify-between font-mono text-sm font-semibold tracking-[0.14em] text-gold tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                  <Icon name={step.icon} className="size-6 text-gold" />
                </p>
                <h3 className="type-card-title-sm mt-4 text-cloud">{step.title}</h3>
                <p className="type-card-body mt-3 text-lavender">{step.body}</p>
              </li>
            ))}
          </ol>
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
          <div className="stagger mt-10 grid gap-5 md:grid-cols-2">
            <KuhaCard />
            {caseStudies.map((study) => (
              <article key={study.slug} className="surface lift group p-7">
                <p className="eyebrow">{study.category}</p>
                <h3 className="type-case-title mt-3">{study.title}</h3>
                <p className="type-card-body mt-4 text-muted"><strong className="text-plum">Problem:</strong> {study.problem}</p>
                <p className="type-card-body mt-3 text-muted"><strong className="text-plum">Outcome:</strong> {study.outcome}</p>
                <Link href={`/case-studies/${study.slug}`} className="arrow-link mt-6 inline-flex font-extrabold text-plum underline decoration-coral/55 decoration-2 underline-offset-4 hover:text-coral-deep">
                  Read case study
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />

      <section className="section section-soft">
        <div className="container-shell">
          <Eyebrow>Who this is for</Eyebrow>
          <h2 className="type-section-title mt-3 max-w-3xl">Built for lean teams that need calmer customer operations</h2>
          <div className="stagger mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {audiences.map((item) => (
              <article key={item.title} className="surface p-6">
                <h3 className="type-card-title-sm flex items-start gap-2.5">
                  <Icon name={item.icon} className="mt-px text-teal-deep" />
                  {item.title}
                </h3>
                <p className="type-card-body mt-3 text-muted">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* One resources block, not two. The topic-cluster grid that used to sit
          above this repeated the same links into the same blog. */}
      <section className="section">
        <div className="container-shell">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Eyebrow>Resources</Eyebrow>
              <h2 className="type-section-title mt-3">Read by the system you need to improve</h2>
            </div>
            <Link href="/blog" className="button button-secondary">
              All resources
            </Link>
          </div>
          <div className="stagger mt-10 grid gap-5 md:grid-cols-3">
            {blogPosts.slice(0, 3).map((post) => (
              <article key={post.slug} className="surface lift group p-7">
                <p className="eyebrow">{post.category}</p>
                <h3 className="type-blog-title mt-3">{post.title}</h3>
                <p className="type-card-body mt-3 text-muted">{post.excerpt}</p>
                <Link href={`/blog/${post.slug}`} className="arrow-link mt-6 inline-flex font-extrabold text-plum underline decoration-coral/55 decoration-2 underline-offset-4 hover:text-coral-deep">
                  Read post
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="type-section-title mt-3">Questions before you book a call</h2>
            <p className="type-body-lg mt-5 text-muted">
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
