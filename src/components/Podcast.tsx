import { Icon } from "@/components/Icon";
import { SignalRing } from "@/components/SignalRing";
import { podcast } from "@/content/site";

/**
 * Jesel's podcast on an Ink Plum card: the pitch on the left, Spotify's own
 * show player on the right. The player is the only place Spotify's colors
 * appear, the same way Kuha's colors stay inside its screenshots.
 */
export function Podcast() {
  return (
    <section className="section" aria-labelledby="podcast-title">
      <div className="container-shell">
        <div className="on-plum relative grid gap-10 overflow-hidden rounded-[24px] bg-plum p-7 text-cloud md:p-10 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:p-12">
          <SignalRing className="ring-draw pointer-events-none absolute -right-10 -top-10 size-40 rotate-[-20deg] [--ring-delay:120]" />
          <div className="relative min-w-0">
            <p className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-gold">
              <Icon name="mic" className="size-4" />
              The podcast
            </p>
            <h2 id="podcast-title" className="type-section-title-compact mt-4 text-cloud">
              {podcast.name}
            </h2>
            <p className="type-body-lg mt-5 text-lavender">{podcast.description}</p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Topics">
              {podcast.topics.map((topic) => (
                <li key={topic} className="rounded-full border border-teal/50 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-cloud">
                  {topic}
                </li>
              ))}
            </ul>
            <a
              href={podcast.url}
              target="_blank"
              rel="noopener"
              className="arrow-link mt-8 inline-flex font-bold text-cloud underline decoration-coral decoration-2 underline-offset-4 transition-colors hover:text-gold"
            >
              Listen on Spotify
            </a>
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
