import { Link, useParams } from "react-router";
import { motion, useScroll, useSpring } from "motion/react";
import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";
import { blogPosts } from "../data/site";
import { brand, contactInfo } from "../data/assets";
import { Container, Section } from "../components/common/container";
import { Reveal } from "../components/common/reveal";
import { BlogCard } from "../components/cards/blog-card";
import { CtaBanner } from "../components/common/cta-banner";
import { NotFound } from "./not-found";
import { SITE_URL, useSeo } from "../lib/seo";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { JsonLd } from "../components/common/json-ld";

export function BlogPostPage() {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  useSeo({
    title: post ? (post.slug === "improve-saas-customer-onboarding" ? "Improve SaaS Customer Onboarding Without More Tools" : post.slug === "shopify-customer-support-workflow-checklist" ? "Shopify Customer Support Workflow Checklist" : `${post.title} | Jesel Cura`) : "Article not found | Jesel Cura",
    description: post?.excerpt ?? "Read insights on operations, customer success, and scalable systems from Jesel Cura.",
    path: post ? `/blog/${post.slug}` : undefined,
    image: post?.image,
    type: "article",
    noindex: !post,
  });

  if (!post) return <NotFound />;

  const headings = post.body.filter((b) => b.heading);
  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <JsonLd variant="article" article={{ headline: post.title, description: post.excerpt, url: `${SITE_URL}/blog/${post.slug}`, image: post.image, datePublished: post.date }} breadcrumbs={[{ name: "Blog", path: "/blog" }, { name: post.title, path: `/blog/${post.slug}` }]} />
      {/* reading progress */}
      <motion.div
        style={{ scaleX: progress }}
        className="fixed left-0 top-0 z-[60] h-1 w-full origin-left bg-[var(--accent)]"
      />

      {/* hero */}
      <section className="border-b border-border bg-[#efeadf] pt-12 pb-10 md:pt-16">
        <Container className="max-w-3xl">
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            All articles
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <span className="rounded-full bg-[var(--secondary)] px-3 py-1 font-medium text-foreground/80">
              {post.category}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="size-4" /> {post.date}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="size-4" /> {post.readTime}
            </span>
          </div>
          <h1 className="mt-5 text-balance">{post.title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{post.excerpt}</p>
        </Container>
      </section>

      <Container className="max-w-3xl py-12 md:py-16">
        <div className="overflow-hidden rounded-2xl border border-border bg-secondary">
          <ImageWithFallback
            src={post.image}
            alt={`Blog image for ${post.title}`}
            className="aspect-[16/9] w-full object-cover"
            width={1400}
            height={900}
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_220px]">
          {/* article body */}
          <article className="max-w-none">
            {post.body.map((block, i) => (
              <div key={i} className="mb-8">
                {block.heading && (
                  <h2
                    id={`section-${i}`}
                    className="mb-4 scroll-mt-24 text-[1.625rem]"
                  >
                    {block.heading}
                  </h2>
                )}
                {block.paragraphs.map((p, j) => (
                  <p key={j} className="mb-4 text-[1.0625rem] leading-[1.8] text-foreground/85">
                    {p}
                  </p>
                ))}
                {block.callout && (
                  <blockquote className="my-6 rounded-2xl border-l-2 border-[var(--gold)] bg-[#efeadf] px-6 py-5">
                    <p className="font-serif text-xl leading-snug text-foreground">{block.callout}</p>
                  </blockquote>
                )}
              </div>
            ))}
          </article>

          {/* sticky TOC */}
          {headings.length > 0 && (
            <aside className="hidden lg:block">
              <div className="sticky top-28">
                <p className="eyebrow mb-4 text-muted-foreground">On this page</p>
                <ul className="space-y-3 border-l border-border">
                  {post.body.map((block, i) =>
                    block.heading ? (
                      <li key={i}>
                        <a
                          href={`#section-${i}`}
                          className="-ml-px block border-l border-transparent pl-4 text-sm text-muted-foreground transition-colors hover:border-[var(--accent)] hover:text-foreground"
                        >
                          {block.heading}
                        </a>
                      </li>
                    ) : null,
                  )}
                </ul>
              </div>
            </aside>
          )}
        </div>

        {/* author bio */}
        <div className="mt-14 flex flex-col items-center gap-5 rounded-2xl border border-border bg-card p-7 text-center sm:flex-row sm:text-left">
          <img
            src={brand.portraitCasual}
            alt="Jesel Cura — Fractional Customer Success Consultant"
            width={80}
            height={80}
            loading="lazy"
            decoding="async"
            className="size-20 shrink-0 rounded-full border border-border object-cover"
          />
          <div>
            <h4 className="text-foreground">{contactInfo.name}</h4>
            <p className="text-sm text-[var(--accent)]">{contactInfo.role}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Operations leader and customer success strategist helping founders build
              businesses that run on systems, not heroics.
            </p>
          </div>
        </div>
      </Container>

      {/* related */}
      <section className="bg-[#efeadf] py-16 md:py-20">
        <Container>
          <div className="mb-10 flex items-end justify-between">
            <h2>Related reading</h2>
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-[var(--accent)]"
            >
              View all
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {related.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.08}>
                <BlogCard post={p} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <Section className="bg-[#efeadf]"><Container><div className="rounded-3xl border border-border bg-card p-8"><h2>Related next steps</h2>{post.slug === "improve-saas-customer-onboarding" ? (<div className="mt-5 flex flex-wrap gap-3 text-sm"><Link to="/fractional-customer-success-consultant" className="rounded-full border border-border px-4 py-2 font-medium">fractional customer success consultant</Link><Link to="/operations-audit" className="rounded-full border border-border px-4 py-2 font-medium">customer success operations audit</Link><Link to="/case-studies/saas-onboarding-workflow-case-study" className="rounded-full border border-border px-4 py-2 font-medium">SaaS onboarding workflow case study</Link><Link to="/contact" className="rounded-full border border-border px-4 py-2 font-medium">book a discovery call</Link></div>) : post.slug === "shopify-customer-support-workflow-checklist" ? (<div className="mt-5 flex flex-wrap gap-3 text-sm"><Link to="/shopify-ecommerce-operations-support" className="rounded-full border border-border px-4 py-2 font-medium">Shopify ecommerce operations support</Link><Link to="/operations-audit" className="rounded-full border border-border px-4 py-2 font-medium">operations audit</Link><Link to="/case-studies/shopify-support-operations-case-study" className="rounded-full border border-border px-4 py-2 font-medium">Shopify ecommerce operations support case study</Link><Link to="/contact" className="rounded-full border border-border px-4 py-2 font-medium">get help with support operations</Link></div>) : (<div className="mt-5 flex flex-wrap gap-3 text-sm"><Link to="/fractional-customer-success-consultant" className="rounded-full border border-border px-4 py-2 font-medium">Fractional customer success consultant</Link><Link to="/shopify-ecommerce-operations-support" className="rounded-full border border-border px-4 py-2 font-medium">Shopify ecommerce operations support</Link><Link to="/operations-audit" className="rounded-full border border-border px-4 py-2 font-medium">Operations audit</Link><Link to="/case-studies" className="rounded-full border border-border px-4 py-2 font-medium">Case studies</Link><Link to="/contact" className="rounded-full border border-border px-4 py-2 font-medium">Contact Jesel</Link></div>)}</div></Container></Section>
      <CtaBanner title="Enjoyed the read? Let's talk about your operations." />
    </>
  );
}
