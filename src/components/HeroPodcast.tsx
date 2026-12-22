import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { podcast } from "@/content/site";
import { getEpisodes } from "@/lib/podcast-feed";

/**
 * Podcast card inside the homepage hero. Shows the newest episode from the
 * RSS feed, so each Saturday release appears here on its own (hourly refresh).
 * If the feed is unreachable it falls back to the show itself.
 */
export async function HeroPodcast() {
  const [latest] = await getEpisodes();
  const href = latest ? `/podcast/episodes/${latest.slug}` : "/podcast";
  const title = latest?.title ?? podcast.name;

  return (
    <div className="pod pod-float rounded-[18px] border border-pearl/20 bg-tide p-3 sm:p-4">
      <p className="flex items-center gap-2 px-1 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-foam">
        <Icon name="mic" className="size-4" />
        <span aria-hidden="true" className="pod-eq">
          <i />
          <i />
          <i />
        </span>
        {latest ? "Latest on the podcast" : "The podcast"}
      </p>
      <div className="mt-3 flex items-center gap-4">
        <Image
          src={latest?.image ?? podcast.cover.src}
          alt=""
          width={112}
          height={112}
          sizes="88px"
          className="size-[72px] shrink-0 rounded-[12px] border-2 border-pearl object-cover sm:size-[88px]"
        />
        <div className="min-w-0">
          <p className="font-sans text-base font-bold leading-snug text-pearl text-balance sm:text-lg">{title}</p>
          <p className="mt-1 text-sm text-pearl/75">
            Young &amp; Adulting with Jess · <span className="pod-serif text-mango">{podcast.tagline}</span>
          </p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2.5">
        <Link href={href} className="pod-button bg-pod-mango text-pod-sea">
          {latest ? "Read & listen" : "Explore the show"}
        </Link>
        <a href="/spotify" target="_blank" rel="noopener" className="pod-button border border-pearl/40 text-pearl hover:bg-white/10">
          Spotify
        </a>
        <a href="/youtube" target="_blank" rel="noopener" className="pod-button border border-pearl/40 text-pearl hover:bg-white/10">
          YouTube
        </a>
        <a href="/apple" target="_blank" rel="noopener" className="pod-button border border-pearl/40 text-pearl hover:bg-white/10">
          Apple Podcasts
        </a>
      </div>
    </div>
  );
}
