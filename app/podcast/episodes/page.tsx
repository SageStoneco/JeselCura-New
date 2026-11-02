import Link from "next/link";
import { EpisodeCard } from "@/components/EpisodeCard";
import { EpisodePlayer } from "@/components/EpisodePlayer";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, podcast } from "@/content/site";
import { createMetadata } from "@/lib/metadata";
import { getEpisodes } from "@/lib/podcast-feed";

export const revalidate = 3600;
export const metadata = createMetadata(pageMetadata.podcastEpisodes);

/** Every episode as an article, newest first, with the latest one playable up top. */
export default async function EpisodesPage() {
  const episodes = await getEpisodes();
  const [latest] = episodes;

  return (
    <div className="pod bg-pod-pearl text-pod-sea">
      <JsonLd
        variant="breadcrumb"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Podcast", path: "/podcast" },
          { name: "Episodes", path: "/podcast/episodes" },
        ]}
      />
      <section className="bg-pod-sea text-pod-pearl">
        <div className="container-shell py-12 sm:py-16">
          <Link href="/podcast" className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-pod-foam hover:text-pod-mango">
            &larr; {podcast.shortName}
          </Link>
          <h1 className="pod-display mt-5 text-[clamp(2.75rem,2rem+3.5vw,5.5rem)]">
            Every <span className="pod-serif text-pod-mango">episode</span>
          </h1>
          <p className="type-body-lg mt-4 max-w-[56ch] text-pod-pearl/85">
            Show notes and a player for each episode of {podcast.shortName}. New episodes show up here on their own, usually within the hour.
          </p>
        </div>
      </section>

      {latest?.audioUrl ? (
        <section className="py-12" aria-labelledby="latest-title">
          <div className="container-shell max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-pod-sea/70">Latest episode</p>
            <h2 id="latest-title" className="mt-2 font-sans text-2xl font-bold tracking-tight">
              <Link href={`/podcast/episodes/${latest.slug}`} className="underline decoration-pod-coral decoration-2 underline-offset-4 hover:text-coral-deep">
                {latest.title}
              </Link>
            </h2>
            <div className="mt-5">
              <EpisodePlayer src={latest.audioUrl} type={latest.audioType} title={latest.title} artwork={latest.image} durationSeconds={latest.durationSeconds} slug={latest.slug} />
            </div>
          </div>
        </section>
      ) : null}

      <section className="pb-16 sm:pb-20" aria-label="All episodes">
        <div className="container-shell">
          {episodes.length ? (
            <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {episodes.map((ep) => (
                <li key={ep.slug}>
                  <EpisodeCard episode={ep} headingLevel="h2" />
                </li>
              ))}
            </ul>
          ) : (
            <p className="rounded-[22px] border border-pod-sea/12 bg-white p-8 text-center text-muted">
              Episodes are loading from the podcast feed. Meanwhile,{" "}
              <a href="/spotify" target="_blank" rel="noopener" className="font-bold text-pod-sea underline decoration-pod-coral decoration-2 underline-offset-4">
                listen on Spotify
              </a>
              .
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
