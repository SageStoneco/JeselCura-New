import { notFound } from "next/navigation";
import Link from "next/link";
import { CTA } from "@/components/CTA";
import { JsonLd } from "@/components/JsonLd";
import { site, contactInfo } from "@/content/site";
import { blogPosts, getPost } from "@/content/blog";
import { createMetadata } from "@/lib/metadata";

type PageProps = { params: Promise<{ slug: string }> };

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

  const publishedDate = new Date(post.date).toISOString().slice(0, 10);
  const articleSchema = { "@context": "https://schema.org", "@type": "BlogPosting", headline: post.title, description: post.excerpt, author: { "@type": "Person", name: contactInfo.name, url: `${site.url}/about` }, datePublished: publishedDate, dateModified: publishedDate, image: `${site.url}/assets/og-image.svg`, mainEntityOfPage: `${site.url}/blog/${post.slug}` };

  return (
    <>
      <JsonLd variant="breadcrumb" breadcrumbs={[{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }, { name: post.title, path: `/blog/${post.slug}` }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <section className="section section-soft">
        <div className="container-shell max-w-3xl">
          <Link href="/blog" className="type-fine font-bold text-charcoal/70 hover:text-charcoal">All resources</Link>
          <p className="eyebrow mt-8">{post.category}</p>
          <h1 className="type-page-title mt-4">{post.title}</h1>
          <p className="type-body-lg mt-5 text-charcoal/72">{post.excerpt}</p>
          <p className="type-fine mt-5 text-charcoal/60">{post.date} · {post.readTime}</p>
        </div>
      </section>
      <article className="section">
        <div className="container-shell max-w-3xl">
          {post.body.map((block, index) => (
            <section key={index} className="mb-10">
              {block.heading && <h2 className="type-subsection-title">{block.heading}</h2>}
              <div className="type-body-lg mt-4 grid gap-4 text-charcoal/76">
                {block.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              {block.callout && <blockquote className="surface type-subsection-title mt-6 border-l-4 border-l-gold p-5 font-semibold">{block.callout}</blockquote>}
            </section>
          ))}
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
                  <aside className="surface type-card-body mt-8 p-6 text-charcoal/72">
            <p><strong>Written by <Link href="/about" className="underline">Jesel Cura</Link></strong></p>
            <p>Fractional Customer Success &amp; Operations Consultant</p>
            <p className="mt-3">Articles are based on hands-on experience supporting customer success, ecommerce operations, SOP documentation, CRM organization, and remote team workflows. Examples may be anonymized to protect client confidentiality.</p>
          </aside>
        </div>
      </article>
      <CTA title="Get Your Workflow Reviewed" description="Discuss how this article applies to your onboarding, support, SOP, CRM, or customer retention workflow." />
    </>
  );
}
