import Link from "next/link";
import { Icon } from "@/components/Icon";
import { podcast } from "@/content/site";

/**
 * Jesel's podcast on About and Resources, in the podcast sub-brand
 * ("Moonlit Tide"): the pitch on the left, Spotify's own show player on the
 * right. Spotify's colours appear only inside that player.
 */
export function Podcast() {
  return (
    <section className="section" aria-labelledby="podcast-title">
      <div className="container-shell">
        <div className="pod relative grid gap-10 overflow-hidden rounded-[24px] bg-pod-sea p-7 text-pod-pearl md:p-10 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:p-12">
          <span aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-pod-coral/90" />
          <div className="relative min-w-0">
            <p className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-pod-foam">
              <Icon name="mic" className="size-4" />
              The podcast
            </p>
            <h2 id="podcast-title" className="pod-display mt-4 text-[clamp(2.25rem,1.75rem+2vw,3.25rem)]">
              Young <span className="pod-serif text-pod-coral">&amp;</span> <span className="text-pod-mango">Adulting</span>
            </h2>
            <p className="pod-serif mt-3 text-2xl text-pod-foam">{podcast.tagline}</p>
            <p className="type-body-lg mt-5 text-pod-pearl/90">{podcast.description}</p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Topics">
              {podcast.topics.map((topic) => (
                <li key={topic.title} className="rounded-full border border-pod-foam/60 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-pod-pearl">
                  {topic.title}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href="/podcast" className="pod-button bg-pod-mango text-pod-sea">
                Explore the show
              </Link>
              <a
                href="/spotify"
                target="_blank"
                rel="noopener"
                className="arrow-link inline-flex font-bold text-pod-pearl underline decoration-pod-coral decoration-2 underline-offset-4 transition-colors hover:text-pod-mango"
              >
                Listen on Spotify
              </a>
              <a
                href="/youtube"
                target="_blank"
                rel="noopener"
                className="arrow-link inline-flex font-bold text-pod-pearl underline decoration-pod-coral decoration-2 underline-offset-4 transition-colors hover:text-pod-mango"
              >
                YouTube
              </a>
              <a
                href="/apple"
                target="_blank"
                rel="noopener"
                className="arrow-link inline-flex font-bold text-pod-pearl underline decoration-pod-coral decoration-2 underline-offset-4 transition-colors hover:text-pod-mango"
              >
                Apple Podcasts
              </a>
            </div>
          </div>
          <div className="relative min-w-0">
            <iframe
              src={podcast.embedUrl}
              title={`${podcast.name} on Spotify`}
              loading="lazy"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              className="block h-[352px] w-full rounded-[14px] border-0 bg-white/5"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
