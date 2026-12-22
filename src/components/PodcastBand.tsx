import Image from "next/image";
import Link from "next/link";
import { Eyebrow } from "@/components/Eyebrow";
import { Icon } from "@/components/Icon";
import { podcast } from "@/content/site";

/**
 * Homepage "Beyond the work" band. The section heading stays in the consulting
 * system (it is still Jesel's site); the card inside switches to the podcast
 * sub-brand, the same way Kuha's colours stay inside its screenshots.
 */
export function PodcastBand() {
  return (
    <section className="section" aria-labelledby="podcast-band-title">
      <div className="container-shell">
        <div className="max-w-3xl">
          <Eyebrow>Beyond the work</Eyebrow>
          <h2 id="podcast-band-title" className="type-section-title mt-3">
            The same energy I bring to clients, I bring to the mic
          </h2>
          <p className="type-body-lg mt-6 text-muted">
            Off the clock I host a podcast about personal life and career: the lessons from building one, while figuring out the other.
          </p>
        </div>

        <div className="pod relative mt-10 grid gap-10 overflow-hidden rounded-[24px] bg-pod-sea p-7 text-pod-pearl md:p-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:p-12">
          <div className="relative min-w-0">
            <p className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-pod-foam">
              <Icon name="mic" className="size-4" />
              The podcast is back
            </p>
            <p className="pod-display mt-5 text-[clamp(2.75rem,2rem+3vw,4.5rem)]">
              Young <span className="pod-serif text-pod-coral">&amp;</span> <span className="text-pod-mango">Adulting</span>
            </p>
            <p className="pod-serif mt-4 text-[1.6rem] leading-tight text-pod-foam">{podcast.tagline}</p>
            <div className="mt-7 max-w-sm">
              <p className="font-mono text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-pod-pearl/85">Adulting in progress&hellip;</p>
              <div className="mt-2 flex items-center gap-3">
                <span className="pod-progress flex-1 text-pod-pearl" role="presentation"><span style={{ width: "63%" }} /></span>
                <span className="pod-display text-xl">63%</span>
              </div>
            </div>
            <div className="mt-8 flex flex-col flex-wrap gap-3 sm:flex-row">
              <Link href="/podcast" className="pod-button bg-pod-mango text-pod-sea">
                Explore the show
              </Link>
              <a href="/spotify" target="_blank" rel="noopener" className="pod-button border border-pod-pearl/40 text-pod-pearl hover:bg-white/10">
                Listen on Spotify
              </a>
              <a href="/youtube" target="_blank" rel="noopener" className="pod-button border border-pod-pearl/40 text-pod-pearl hover:bg-white/10">
                YouTube
              </a>
              <a href="/apple" target="_blank" rel="noopener" className="pod-button border border-pod-pearl/40 text-pod-pearl hover:bg-white/10">
                Apple Podcasts
              </a>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[400px]">
            <span aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 size-56 rounded-full bg-pod-coral" />
            <Image
              src={podcast.cover.src}
              alt={podcast.cover.alt}
              width={podcast.cover.width}
              height={podcast.cover.height}
              sizes="(min-width: 1024px) 400px, 86vw"
              className="relative aspect-square w-full rounded-[20px] border-4 border-pod-pearl object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
