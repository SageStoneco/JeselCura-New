import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { brand, contactInfo, pageMetadata, podcast, site } from "@/content/site";
import { createMetadata } from "@/lib/metadata";
import { EpisodeCard } from "@/components/EpisodeCard";
import { EpisodePlayer } from "@/components/EpisodePlayer";
import { getEpisodes } from "@/lib/podcast-feed";

export const metadata = createMetadata(pageMetadata.podcast);
/* New episodes come from the RSS feed; refresh the page hourly to pick them up. */
export const revalidate = 3600;

const podcastSchema = {
  "@context": "https://schema.org",
  "@type": "PodcastSeries",
  "@id": `${site.url}/podcast#podcast`,
  name: podcast.name,
  description: podcast.description,
  url: `${site.url}/podcast`,
  image: `${site.url}${podcast.cover.src}`,
  webFeed: podcast.url,
  author: { "@id": `${site.url}/#person` },
  sameAs: [podcast.url, podcast.appleUrl, podcast.youtubeUrl, podcast.tiktok.url],
};

const topicTones = [
  "bg-pod-coral text-pod-sea",
  "bg-pod-mango text-pod-sea",
  "bg-pod-foam text-pod-sea",
  "bg-pod-tide text-pod-pearl",
];

/**
 * The podcast's own page. Unlike the rest of the site, the whole page is in
 * the podcast sub-brand ("Moonlit Tide"); the header and footer stay in the
 * consulting system so it still reads as part of jeselcura.me.
 */
export default async function PodcastPage() {
  const episodes = await getEpisodes();
  const [latest] = episodes;
  return (
    <div className="pod bg-pod-pearl text-pod-sea">
      <JsonLd
        variant="breadcrumb"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Podcast", path: "/podcast" },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(podcastSchema) }} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-pod-sea text-pod-pearl">
        <span aria-hidden="true" className="pointer-events-none absolute -right-24 bottom-[-9rem] size-[26rem] rounded-full bg-pod-coral" />
        <div className="container-shell relative grid gap-12 py-14 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="min-w-0">
            <p className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-pod-foam">
              <Icon name="mic" className="size-4" />
              The podcast
            </p>
            <h1 className="pod-display mt-5 text-[clamp(3.5rem,2.25rem+5.5vw,7.5rem)]">
              Young <span className="pod-serif text-pod-coral">&amp;</span>
              <br />
              <span className="text-pod-mango">Adulting</span>
            </h1>
            <p className="pod-serif mt-5 text-[clamp(1.6rem,1.3rem+1vw,2.2rem)] leading-tight text-pod-foam">{podcast.tagline}</p>
            <p className="type-body-lg mt-5 max-w-[56ch] text-pod-pearl/90">{podcast.description}</p>
            <div className="mt-7 max-w-sm">
              <p className="font-mono text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-pod-pearl/85">Adulting in progress&hellip;</p>
              <div className="mt-2 flex items-center gap-3">
                <span className="pod-progress flex-1 text-pod-pearl" role="presentation"><span style={{ width: "63%" }} /></span>
                <span className="pod-display text-xl">63%</span>
              </div>
            </div>
            <p className="mt-8 font-bold text-pod-pearl">Full episodes on Spotify, YouTube, and Apple Podcasts.</p>
            <div className="mt-4 flex flex-col flex-wrap gap-3 sm:flex-row">
              <a href="/spotify" target="_blank" rel="noopener" className="pod-button bg-pod-mango text-pod-sea">
                Listen on Spotify
              </a>
              <a href="/youtube" target="_blank" rel="noopener" className="pod-button bg-pod-foam text-pod-sea">
                YouTube
              </a>
              <a href="/apple" target="_blank" rel="noopener" className="pod-button bg-pod-foam text-pod-sea">
                Apple Podcasts
              </a>
              <a href={podcast.tiktok.url} target="_blank" rel="noopener" className="pod-button border border-pod-pearl/40 text-pod-pearl hover:bg-white/10">
                Clips on TikTok
              </a>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[460px]">
            <Image
              src={podcast.cover.src}
              alt={podcast.cover.alt}
              width={podcast.cover.width}
              height={podcast.cover.height}
              priority
              sizes="(min-width: 1024px) 460px, 86vw"
              className="aspect-square w-full rounded-[24px] border-[5px] border-pod-pearl object-cover"
            />
          </div>
        </div>
      </section>

      {/* Latest episode, playable here, then the episode roll. Both come from the
          RSS feed, so a newly published episode appears without a deploy. */}
      <section className="py-14 sm:py-16" aria-labelledby="listen-title">
        <div className="container-shell">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="listen-title" className="pod-display text-[clamp(2rem,1.6rem+1.5vw,2.75rem)]">
              Press <span className="pod-serif text-coral-deep">play</span>
            </h2>
            <Link href="/podcast/episodes" className="arrow-link inline-flex font-bold text-pod-sea underline decoration-pod-coral decoration-2 underline-offset-4 hover:text-coral-deep">
              All episodes
            </Link>
          </div>

          {latest?.audioUrl ? (
            <div className="mt-8 grid gap-4 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-pod-sea/70">
                  Latest · <time dateTime={latest.date}>{latest.dateLabel}</time>
                  {latest.durationLabel ? ` · ${latest.durationLabel}` : null}
                </p>
                <h3 className="mt-2 font-sans text-2xl font-bold leading-snug tracking-tight">
                  <Link href={`/podcast/episodes/${latest.slug}`} className="underline decoration-pod-coral decoration-2 underline-offset-4 hover:text-coral-deep">
                    {latest.title}
                  </Link>
                </h3>
              </div>
              <EpisodePlayer src={latest.audioUrl} type={latest.audioType} title={latest.title} artwork={latest.image} durationSeconds={latest.durationSeconds} slug={latest.slug} />
            </div>
          ) : (
            <div className="mt-8 rounded-[24px] bg-pod-sea p-4 sm:p-6">
              <iframe
                src={podcast.embedUrl}
                title={`${podcast.name} on Spotify`}
                loading="lazy"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                className="block h-[352px] w-full rounded-[14px] border-0 bg-white/5"
              />
            </div>
          )}

          {episodes.length > 1 ? (
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {episodes.slice(0, 6).map((ep) => (
                <li key={ep.slug}>
                  <EpisodeCard episode={ep} />
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </section>

      {/* Personal x Career */}
      <section className="pb-16 sm:pb-20" aria-labelledby="topics-title">
        <div className="container-shell">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-pod-sea/80">Personal &times; Career</p>
          <h2 id="topics-title" className="pod-display mt-3 max-w-3xl text-[clamp(2.25rem,1.75rem+2.4vw,3.75rem)]">
            Your personal life and your career, <span className="pod-serif text-coral-deep">at the same time.</span>
          </h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {podcast.topics.map((topic, index) => (
              <li key={topic.title} className={`flex flex-col justify-between gap-10 rounded-[22px] p-7 ${topicTones[index % topicTones.length]}`}>
                <div className="flex items-start justify-between gap-3">
                  <span className="pod-display text-5xl">{String(index + 1).padStart(2, "0")}</span>
                  <span className="rounded-full bg-white/30 px-3 py-1 font-mono text-[0.75rem] font-semibold uppercase tracking-[0.14em]">{topic.pillar}</span>
                </div>
                <div>
                  <h3 className="font-sans text-xl font-bold tracking-tight">{topic.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed opacity-90">{topic.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Host */}
      <section className="overflow-hidden bg-white/60 py-16 sm:py-20" aria-labelledby="host-title">
        <div className="container-shell grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:items-center">
          <div className="relative mx-auto w-full max-w-[360px]">
            <span aria-hidden="true" className="absolute -bottom-5 -right-5 size-44 rounded-full bg-pod-foam" />
            <Image
              src={brand.portraits.window.src}
              alt={brand.portraits.window.alt}
              width={brand.portraits.window.width}
              height={brand.portraits.window.height}
              sizes="(min-width: 1024px) 360px, 80vw"
              className="relative aspect-[4/5] w-full rounded-t-full rounded-b-[22px] border-[5px] border-pod-sea object-cover object-[50%_25%] shadow-[12px_12px_0_var(--color-pod-coral)]"
            />
          </div>
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-pod-sea/80">Your host</p>
            <h2 id="host-title" className="mt-3 font-sans text-[clamp(2rem,1.6rem+1.6vw,3rem)] font-extrabold leading-[1.05] tracking-tight">
              By day I build calmer systems for growing teams. <span className="pod-serif font-normal text-coral-deep">By mic,</span> I figure out life out loud.
            </h2>
            <p className="type-body-lg mt-6 text-muted">
              I&rsquo;m Jesel, Jess to listeners. I&rsquo;m a Cancer, so I lead with heart; I&rsquo;m also the friend who plans the trip, cracks the joke, and still hits the goal. The show is where both halves of my life meet: the personal stuff we all go through, and the career lessons I&rsquo;m learning in real time.
            </p>
            <p className="type-body-lg mt-4 text-muted">
              Want the work side?{" "}
              <Link href="/about" className="font-bold text-pod-sea underline decoration-pod-coral decoration-2 underline-offset-4 hover:text-coral-deep">
                Read about my consulting
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Get involved */}
      <section className="py-16 sm:py-20" aria-labelledby="join-title">
        <div className="container-shell">
          <h2 id="join-title" className="pod-display text-[clamp(2.25rem,1.75rem+2.4vw,3.75rem)]">
            Pull up a <span className="pod-serif text-coral-deep">chair.</span>
          </h2>
          <ul className="mt-10 grid gap-5 lg:grid-cols-3">
            {[
              { icon: "mic" as const, title: "Be a guest", body: "Got a story about growing up, a career pivot, or a lesson learned the hard way? Pitch it.", cta: "Pitch your story", href: `mailto:${contactInfo.email}?subject=Podcast%20guest%20pitch` },
              { icon: "signal" as const, title: "Partner with the show", body: "Brands that genuinely help young adults with money, careers, or wellbeing can sponsor an episode or segment.", cta: "Talk sponsorships", href: `mailto:${contactInfo.email}?subject=Podcast%20sponsorship` },
              { icon: "phone" as const, title: "Hang out on TikTok", body: `Clips, behind-the-scenes, and bonus takes live on ${podcast.tiktok.handle}.`, cta: "Follow on TikTok", href: podcast.tiktok.url },
            ].map((item) => (
              <li key={item.title} className="flex flex-col gap-4 rounded-[22px] border border-pod-sea/12 bg-white p-7">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-pod-mango text-pod-sea">
                  <Icon name={item.icon} className="size-6" />
                </span>
                <h3 className="font-sans text-xl font-bold tracking-tight">{item.title}</h3>
                <p className="text-muted">{item.body}</p>
                <a
                  href={item.href}
                  {...(item.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
                  className="arrow-link mt-auto inline-flex font-bold text-pod-sea underline decoration-pod-coral decoration-2 underline-offset-4 hover:text-coral-deep"
                >
                  {item.cta}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
