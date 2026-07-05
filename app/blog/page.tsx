import Link from "next/link";
import { CTA } from "@/components/CTA";
import { blogPosts } from "@/content/blog";
import { pageMetadata } from "@/content/site";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(pageMetadata.blog);

export default function BlogPage() {
  return (
    <>
      <section className="section section-soft">
        <div className="container-shell max-w-4xl text-center">
          <p className="eyebrow">Resources</p>
          <h1 className="mt-4 text-5xl md:text-6xl">Operations, Customer Success &amp; Workflow Insights</h1>
          <p className="mt-5 text-lg leading-8 text-charcoal/70">
            Practical resources for onboarding, support operations, SOPs, Shopify workflows, CRM cleanup, and retention routines.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container-shell grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <article key={post.slug} className="surface flex h-full flex-col p-6">
              <p className="eyebrow">{post.category}</p>
              <h2 className="mt-3 text-2xl">{post.title}</h2>
              <p className="mt-3 flex-1 text-sm leading-7 text-charcoal/68">{post.excerpt}</p>
              <p className="mt-5 text-sm text-charcoal/58">{post.date} · {post.readTime}</p>
              <Link href={`/blog/${post.slug}`} className="mt-5 inline-flex font-bold text-charcoal hover:text-sage">
                Read post
              </Link>
            </article>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
