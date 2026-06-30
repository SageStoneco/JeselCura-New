import { useMemo, useState } from "react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { blogPosts, blogCategories, seo } from "../data/site";
import { brand } from "../data/assets";
import { useSeo } from "../lib/seo";
import { Container, Section } from "../components/common/container";
import { PageHero } from "../components/common/page-hero";
import { Reveal } from "../components/common/reveal";
import { BlogCard } from "../components/cards/blog-card";
import { cn } from "../components/ui/utils";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function Blog() {
  useSeo(seo.blog);
  const [category, setCategory] = useState("All");
  const featured = blogPosts.find((p) => p.featured) ?? blogPosts[0];

  const filtered = useMemo(() => {
    const rest = blogPosts.filter((p) => p.slug !== featured.slug);
    if (category === "All") return rest;
    return rest.filter((p) => p.category === category);
  }, [category, featured.slug]);

  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Insights on Operations, Customer Success & Scalable Systems"
        description="I share practical insights on business operations, customer experience, workflow optimization, SOPs, and the systems that help growing teams operate more effectively."
      />

      {/* Featured */}
      <Section className="pb-0">
        <Container>
          <Reveal>
            <Link
              to={`/blog/${featured.slug}`}
              className="group grid gap-8 overflow-hidden rounded-3xl border border-border bg-card lg:grid-cols-2"
            >
              <div className="aspect-[16/11] overflow-hidden bg-secondary lg:aspect-auto">
                <ImageWithFallback
                  src={featured.image}
                  alt={`Featured blog image for ${featured.title}`}
                  className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col justify-center p-8 md:p-12">
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="rounded-full bg-[var(--secondary)] px-3 py-1 font-medium text-foreground/80">
                    Featured · {featured.category}
                  </span>
                  <span>{featured.readTime}</span>
                </div>
                <h2 className="mt-5 text-pretty transition-colors group-hover:text-[var(--accent)]">
                  {featured.title}
                </h2>
                <p className="mt-4 text-[1.0625rem] leading-relaxed text-muted-foreground">
                  {featured.excerpt}
                </p>
                <span className="mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-foreground">
                  Read article
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </Reveal>
        </Container>
      </Section>

      {/* Filters + grid */}
      <Section>
        <Container>
          <div className="mb-10 flex flex-wrap gap-2">
            {blogCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm transition-colors",
                  category === cat
                    ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-foreground)]"
                    : "border-border bg-card text-foreground/70 hover:border-[var(--accent)]/40 hover:text-foreground",
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {filtered.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((post, i) => (
                <Reveal key={post.slug} delay={(i % 3) * 0.08}>
                  <BlogCard post={post} />
                </Reveal>
              ))}
            </div>
          ) : (
            <p className="py-16 text-center text-muted-foreground">
              No articles in this category yet — check back soon.
            </p>
          )}

          {/* Pagination concept */}
          <div className="mt-14 flex items-center justify-center gap-2">
            <button className="flex size-9 items-center justify-center rounded-full border border-[var(--accent)] bg-[var(--accent)] text-sm text-[var(--accent-foreground)]">
              1
            </button>
            <button className="flex size-9 items-center justify-center rounded-full border border-border bg-card text-sm text-foreground/70 transition-colors hover:border-[var(--accent)]/40">
              2
            </button>
            <button className="flex size-9 items-center justify-center rounded-full border border-border bg-card text-foreground/70 transition-colors hover:border-[var(--accent)]/40">
              <ArrowRight className="size-4" />
            </button>
          </div>
        </Container>
      </Section>

      {/* Author intro */}
      <Section className="bg-[#efeadf]">
        <Container>
          <Reveal>
            <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center md:flex-row md:text-left">
              <img
                src={brand.portraitCasual}
                alt="Jesel Cura — Fractional Customer Success Consultant"
                width={96}
                height={96}
                loading="lazy"
                decoding="async"
                className="size-24 shrink-0 rounded-full border border-border object-cover"
              />
              <div>
                <p className="eyebrow text-[var(--gold)]">Written by Jesel Cura</p>
                <p className="mt-3 text-[1.0625rem] leading-relaxed text-muted-foreground">
                  I write about the unglamorous work that makes businesses run well —
                  operations, customer success, and the systems that let teams grow
                  without burning out.
                </p>
                <Link
                  to="/about"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-[var(--accent)]"
                >
                  More about me
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
