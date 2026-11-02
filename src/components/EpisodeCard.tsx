import Image from "next/image";
import Link from "next/link";
import { podcast } from "@/content/site";
import { excerpt, type Episode } from "@/lib/podcast-feed";

function label(ep: Episode) {
  if (ep.type === "trailer") return "Trailer";
  if (ep.type === "bonus") return "Bonus";
  return ep.episodeNumber ? `Episode ${ep.episodeNumber}` : "Episode";
}

/** One episode in the roll: artwork, number, date and length, title, and a short excerpt. */
export function EpisodeCard({ episode, headingLevel = "h3" }: { episode: Episode; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-pod-sea/12 bg-white transition-shadow hover:shadow-[0_18px_50px_rgba(15,44,76,0.14)] has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-pod-coral">
      <div className="relative aspect-square w-full overflow-hidden bg-pod-sea">
        <Image
          src={episode.image ?? podcast.cover.src}
          alt=""
          fill
          sizes="(min-width: 1280px) 22rem, (min-width: 640px) 45vw, 92vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute left-4 top-4 rounded-full bg-pod-mango px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-pod-sea">
          {label(episode)}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-pod-sea/70">
          <time dateTime={episode.date}>{episode.dateLabel}</time>
          {episode.durationLabel ? ` · ${episode.durationLabel}` : null}
        </p>
        <Heading className="font-sans text-xl font-bold leading-snug tracking-tight text-pod-sea">
          <Link
            href={`/podcast/episodes/${episode.slug}`}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none group-focus-within:underline group-focus-within:decoration-pod-coral group-focus-within:decoration-2 group-focus-within:underline-offset-4"
          >
            {episode.title}
          </Link>
        </Heading>
        <p className="text-sm leading-relaxed text-muted">{excerpt(episode.notesText, 140)}</p>
        <span className="arrow-link mt-auto inline-flex pt-2 font-bold text-pod-sea underline decoration-pod-coral decoration-2 underline-offset-4 group-hover:text-coral-deep">
          Read &amp; listen
        </span>
      </div>
    </article>
  );
}
