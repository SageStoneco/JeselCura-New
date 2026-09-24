import { notFound } from "next/navigation";
import Link from "next/link";
import { CTA } from "@/components/CTA";
import { JsonLd } from "@/components/JsonLd";
import { ReadProgress } from "@/components/ReadProgress";
import { MarkdownBody } from "@/components/MarkdownBody";
import { site, contactInfo } from "@/content/site";
import { blogPosts, getPost } from "@/content/blog";
import { createMetadata } from "@/lib/metadata";

type PageProps = { params: Promise<{ slug: string }> };

// Posts are read from content/blog at build time; unknown slugs 404 rather than render on demand.
export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return createMetadata({
    title: post.metadataTitle ?? `${post.title} | Jesel Cura`,
    description: post.metadataDescription ?? post.excerpt,
    path: `/blog/${post.slug}`,
    type: "article",
  });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const postUrl = `${site.url}/blog/${post.slug}`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${postUrl}#article`,
    headline: post.title,
    description: post.metadataDescription ?? post.excerpt,
    articleSection: post.category,
    keywords: post.tags.join(", ") || undefined,
    author: { "@type": "Person", "@id": `${site.url}/#person`, name: contactInfo.name, url: `${site.url}/about` },
    publisher: { "@id": `${site.url}/#organization` },
    datePublished: post.datePublished,
    dateModified: post.dateModified,
    image: `${site.url}${site.defaultImage}`,
    mainEntityOfPage: postUrl,
  };

  return (
    <>
      <ReadProgress />
      <JsonLd variant="breadcrumb" breadcrumbs={[{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }, { name: post.title, path: `/blog/${post.slug}` }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <section className="section section-soft">
        <div className="container-shell max-w-3xl">
          <Link href="/blog" className="type-fine font-bold text-muted hover:text-plum">All resources</Link>
          <p className="eyebrow mt-8">{post.category}</p>
          <h1 className="type-page-title mt-4">{post.title}</h1>
          <p className="type-body-lg mt-5 text-muted">{post.excerpt}</p>
          <p className="type-fine mt-5 text-muted">
            <time dateTime={post.datePublished}>{post.date}</time> · {post.readTime}
          </p>
          {post.tags.length > 0 ? (
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tags">
              {post.tags.map((tag) => (
                <li key={tag} className="rounded-full border border-[var(--border)] bg-cloud px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-muted">{tag}</li>
              ))}
            </ul>
          ) : null}
        </div>
      </section>
      <article className="section">
        <div className="container-shell max-w-3xl">
          <MarkdownBody blocks={post.body} />
          <aside className="surface mt-12 p-6">
            <h2 className="type-card-title">Related next steps</h2>
            <div className="mt-5 flex flex-wrap gap-3">
              {post.relatedLinks.map((link) => (
                <Link key={link.href} href={link.href} className="button button-secondary">
                  {link.label}
                </Link>
              ))}
            </div>
          </aside>
          <aside className="surface type-card-body mt-8 p-6 text-muted">
            <p><strong>Written by <Link href="/about" className="prose-link">Jesel Cura</Link></strong></p>
            <p>Fractional Customer Success &amp; Operations Consultant</p>
            <p className="mt-3">Articles are based on hands-on experience supporting customer success, ecommerce operations, SOP documentation, CRM organization, and remote team workflows. Examples may be anonymized to protect client confidentiality.</p>
          </aside>
        </div>
      </article>
      <CTA title="Get Your Workflow Reviewed" description="Discuss how this article applies to your onboarding, support, SOP, CRM, or customer retention workflow." />
    </>
  );
}
