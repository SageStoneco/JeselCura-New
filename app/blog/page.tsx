import { EpisodeCard } from "@/components/EpisodeCard";
import { getEpisodes } from "@/lib/podcast-feed";
import Link from "next/link";
import { CTA } from "@/components/CTA";
import { JsonLd } from "@/components/JsonLd";
import { blogPosts } from "@/content/blog";
import { pageMetadata, resourceClusters } from "@/content/site";
import { createMetadata } from "@/lib/metadata";
import { Emph, PageHero } from "@/components/PageHero";

export const metadata = createMetadata(pageMetadata.blog);
/* The podcast strip reads the episode feed; refresh hourly for new episodes. */
export const revalidate = 3600;

export default async function BlogPage() {
  const episodes = (await getEpisodes()).slice(0, 3);
  return (
    <>
      <JsonLd variant="blog" path="/blog" title={pageMetadata.blog.title} />
      <PageHero
        eyebrow="Resources"
        title={<>Operations, Customer Success &amp; <Emph>Workflow Insights</Emph></>}
        lede={<p>Practical resources for onboarding, support operations, SOPs, Shopify workflows, CRM cleanup, and retention routines.</p>}
        note={<>Follow new posts with the <a href="/rss.xml" className="prose-link">RSS feed</a>.</>}
      />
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
      {episodes.length ? (
        <section className="pod section bg-pod-pearl text-pod-sea" aria-labelledby="podcast-roll-title">
          <div className="container-shell">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">From the podcast</p>
                <h2 id="podcast-roll-title" className="type-section-title mt-3">New on Young &amp; Adulting</h2>
              </div>
              <Link href="/podcast/episodes" className="button button-secondary">All episodes</Link>
            </div>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {episodes.map((ep) => (
                <li key={ep.slug}>
                  <EpisodeCard episode={ep} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
      <CTA />
    </>
  );
}
