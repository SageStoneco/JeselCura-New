import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EpisodePlayer } from "@/components/EpisodePlayer";
import { EpisodeCard } from "@/components/EpisodeCard";
import { JsonLd } from "@/components/JsonLd";
import { MarkdownBody } from "@/components/MarkdownBody";
import { podcast, site } from "@/content/site";
import { createMetadata } from "@/lib/metadata";
import { excerpt, getEpisode, getEpisodes } from "@/lib/podcast-feed";

type PageProps = { params: Promise<{ slug: string }> };

/* Episodes published after the last deploy still get a page: unknown slugs are
   rendered on first request and cached, and every page refreshes hourly. */
export const revalidate = 3600;
export const dynamicParams = true;

export async function generateStaticParams() {
  const episodes = await getEpisodes();
  return episodes.map((ep) => ({ slug: ep.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const found = await getEpisode(slug);
  if (!found) return {};
  const { episode } = found;
  return createMetadata({
    title: `${episode.title} | Young & Adulting Podcast`,
    description: excerpt(episode.notesText) || podcast.tagline,
    path: `/podcast/episodes/${episode.slug}`,
    type: "article",
  });
}

function label(type: string, n: number | null) {
  if (type === "trailer") return "Trailer";
  if (type === "bonus") return "Bonus episode";
  return n ? `Episode ${n}` : "Episode";
}

export default async function EpisodePage({ params }: PageProps) {
  const { slug } = await params;
  const found = await getEpisode(slug);
  if (!found) notFound();
  const { episode, newer, older } = found;
  const url = `${site.url}/podcast/episodes/${episode.slug}`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "PodcastEpisode",
    "@id": `${url}#episode`,
    name: episode.title,
    url,
    datePublished: episode.date,
    description: episode.notesText,
    ...(episode.episodeNumber ? { episodeNumber: episode.episodeNumber } : {}),
    ...(episode.durationSeconds ? { timeRequired: `PT${Math.round(episode.durationSeconds / 60)}M` } : {}),
    ...(episode.image ? { image: episode.image } : {}),
    ...(episode.audioUrl ? { associatedMedia: { "@type": "MediaObject", contentUrl: episode.audioUrl, encodingFormat: episode.audioType } } : {}),
    partOfSeries: { "@type": "PodcastSeries", "@id": `${site.url}/podcast#podcast`, name: podcast.name, url: `${site.url}/podcast` },
    author: { "@id": `${site.url}/#person` },
  };

  return (
    <div className="pod bg-pod-pearl text-pod-sea">
      <JsonLd
        variant="breadcrumb"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Podcast", path: "/podcast" },
          { name: "Episodes", path: "/podcast/episodes" },
          { name: episode.title, path: `/podcast/episodes/${episode.slug}` },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="relative overflow-hidden bg-pod-sea text-pod-pearl">
        <span aria-hidden="true" className="pointer-events-none absolute -right-28 -top-28 size-[22rem] rounded-full bg-pod-coral/90" />
        <div className="container-shell relative grid gap-10 py-12 sm:py-16 lg:grid-cols-[1.35fr_0.65fr] lg:items-center">
          <div className="min-w-0">
            <Link href="/podcast/episodes" className="arrow-link-back inline-flex font-mono text-xs font-semibold uppercase tracking-[0.14em] text-pod-foam hover:text-pod-mango">
              All episodes
            </Link>
            <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-pod-foam">
              <span className="rounded-full bg-pod-mango px-3 py-1 text-pod-sea">{label(episode.type, episode.episodeNumber)}</span>
              <time dateTime={episode.date}>{episode.dateLabel}</time>
              {episode.durationLabel ? <span>· {episode.durationLabel}</span> : null}
            </p>
            <h1 className="mt-5 max-w-[22ch] font-sans text-[clamp(2rem,1.5rem+2.4vw,3.5rem)] font-extrabold leading-[1.04] tracking-tight text-pod-pearl text-balance">
              {episode.title}
            </h1>
            <p className="mt-4 text-pod-pearl/80">
              {podcast.shortName} with Jess · <span className="pod-serif text-pod-mango">{podcast.tagline}</span>
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-[300px] lg:mx-0 lg:justify-self-end">
            <Image
              src={episode.image ?? podcast.cover.src}
              alt={`${episode.title} episode artwork`}
              width={600}
              height={600}
              priority
              sizes="300px"
              className="aspect-square w-full rounded-[22px] border-[5px] border-pod-pearl object-cover"
            />
          </div>
        </div>
      </section>

      <article className="py-12 sm:py-16">
        <div className="container-shell grid max-w-3xl gap-10">
          {episode.audioUrl ? (
            <EpisodePlayer
              src={episode.audioUrl}
              type={episode.audioType}
              title={episode.title}
              artwork={episode.image}
              durationSeconds={episode.durationSeconds}
              slug={episode.slug}
            />
          ) : null}

          <div className="flex flex-wrap gap-3">
            <a href="/spotify" target="_blank" rel="noopener" className="pod-button bg-pod-mango text-pod-sea">Follow on Spotify</a>
            <a href="/youtube" target="_blank" rel="noopener" className="pod-button bg-pod-foam text-pod-sea">YouTube</a>
            <a href="/apple" target="_blank" rel="noopener" className="pod-button bg-pod-foam text-pod-sea">Apple Podcasts</a>
          </div>

          <section aria-labelledby="notes-title">
            <h2 id="notes-title" className="pod-display text-[clamp(1.75rem,1.4rem+1.2vw,2.5rem)]">
              Show <span className="pod-serif text-coral-deep">notes</span>
            </h2>
            <div className="episode-notes mt-5 text-pod-sea/90" dangerouslySetInnerHTML={{ __html: episode.notesHtml }} />
          </section>

          {episode.article ? (
            <section aria-label="Episode write-up" className="border-t border-pod-sea/12 pt-10">
              <MarkdownBody blocks={episode.article} />
            </section>
          ) : null}

          <aside className="rounded-[22px] border border-pod-sea/12 bg-white p-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-pod-sea/70">Your host</p>
            <p className="mt-2 text-pod-sea">
              Jess (Jesel Cura) hosts Young &amp; Adulting on personal life and career. By day, Jesel runs{" "}
              <Link href="/services" className="font-bold underline decoration-pod-coral decoration-2 underline-offset-4 hover:text-coral-deep">
                fractional customer success and operations
              </Link>{" "}
              for growing teams.
            </p>
          </aside>
        </div>
      </article>

      {newer || older ? (
        <nav aria-label="More episodes" className="bg-white/60 py-14">
          <div className="container-shell">
            <h2 className="pod-display text-[clamp(1.75rem,1.4rem+1.2vw,2.5rem)]">
              Keep <span className="pod-serif text-coral-deep">listening</span>
            </h2>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2">
              {[older, newer].filter((ep) => ep !== null).map((ep) => (
                <li key={ep.slug}>
                  <EpisodeCard episode={ep} />
                </li>
              ))}
            </ul>
          </div>
        </nav>
      ) : null}
    </div>
  );
}
