import Link from "next/link";
import { CTA } from "@/components/CTA";
import { JsonLd } from "@/components/JsonLd";
import { Podcast } from "@/components/Podcast";
import { blogPosts } from "@/content/blog";
import { pageMetadata, resourceClusters } from "@/content/site";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(pageMetadata.blog);

export default function BlogPage() {
  return (
    <>
      <JsonLd variant="blog" path="/blog" title={pageMetadata.blog.title} />
      <section className="section section-soft">
        <div className="container-shell max-w-4xl text-center">
          <p className="eyebrow justify-center">Resources</p>
          <h1 className="type-page-title mt-4">Operations, Customer Success &amp; Workflow Insights</h1>
          <p className="type-body-lg mt-5 text-muted">
            Practical resources for onboarding, support operations, SOPs, Shopify workflows, CRM cleanup, and retention routines.
          </p>
          <p className="type-fine mt-4 text-muted">
            Follow new posts with the <a href="/rss.xml" className="prose-link">RSS feed</a>.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container-shell">
          <p className="eyebrow">Content clusters</p>
          <h2 className="type-section-title mt-3 max-w-3xl">Find the resources closest to the workflow you need to fix</h2>
          <div className="stagger mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {resourceClusters.map((cluster) => (
              <article key={cluster.title} className="surface p-6">
                <h2 className="type-card-title-sm">{cluster.title}</h2>
                <p className="type-card-body mt-3 text-muted">{cluster.description}</p>
                <div className="mt-5 grid gap-2">
                  {cluster.links.map((link) => (
                    <Link key={link.href} href={link.href} className="type-fine tap-target font-bold text-plum underline decoration-coral/55 decoration-2 underline-offset-4 hover:text-coral-deep">
                      {link.label}
                    </Link>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="stagger container-shell grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <article key={post.slug} className="surface lift group flex h-full flex-col p-6">
              <p className="eyebrow">{post.category}</p>
              <h2 className="type-blog-title mt-3">{post.title}</h2>
              <p className="type-card-body mt-3 flex-1 text-muted">{post.excerpt}</p>
              <p className="type-fine mt-5 text-muted"><time dateTime={post.datePublished}>{post.date}</time> · {post.readTime}</p>
              <Link href={`/blog/${post.slug}`} className="arrow-link mt-5 inline-flex font-bold text-plum hover:text-coral-deep">
                Read post
              </Link>
            </article>
          ))}
        </div>
      </section>
      <Podcast />
      <CTA />
    </>
  );
}
