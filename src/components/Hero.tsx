import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { BookCall } from "@/components/BookCall";
import { HeroPodcast } from "@/components/HeroPodcast";
import { Icon } from "@/components/Icon";
import { bookingCta, brand, trustPoints } from "@/content/site";

const delay = (ms: number) => ({ "--d": ms }) as CSSProperties;

/** Short promises for the ticker band. Each one is already stated elsewhere on the site. */
/** Twinkles around the portrait: Mango and Seafoam, never on the face. */
const sparkles = [
  { className: "-left-6 top-10 text-3xl text-mango", delay: "0s" },
  { className: "right-2 -top-4 text-2xl text-foam", delay: "1.1s" },
  { className: "-right-6 top-1/3 text-xl text-mango", delay: "2s" },
  { className: "left-1/4 -top-8 text-lg text-pearl", delay: "0.6s" },
];

const tickerItems = ["Calmer onboarding", "Support that scales", "SOPs people use", "Clear ownership", "Fewer fires"];

/**
 * Homepage hero in the Moonlit Tide kit: Deep Sea ground, condensed-caps
 * headline with one serif-italic word, the portrait in an arch with the
 * Sunset Coral moon behind it, and a Mango ticker band underneath.
 */
export async function Hero() {
  return (
    <>
      <section className="on-plum relative overflow-hidden bg-sea text-pearl">
        <div className="container-shell relative grid items-center gap-12 py-12 sm:py-16 lg:min-h-[calc(100dvh-64px-4.5rem)] lg:grid-cols-[minmax(0,1.2fr)_minmax(340px,0.8fr)] lg:gap-14 lg:py-16">
          <div className="min-w-0">
            {/* The eyebrow sits inside the H1 so the heading carries the search phrase
                ("fractional customer success & operations") as well as the line. */}
            <h1 className="min-w-0">
              <span className="hero-reveal flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-foam">
                <span aria-hidden="true" className="size-2 rounded-full bg-coral" />
                Fractional Customer Success &amp; Operations
                <span className="sr-only">:</span>
              </span>
              <span className="hero-reveal type-hero mt-5 block max-w-[11em] break-words text-pearl" style={delay(90)}>
                Turning customer signal into <span className="serif-accent accent-swing text-mango">systems</span> that scale.
              </span>
            </h1>
            <p className="hero-reveal type-hero-copy mt-6 max-w-[34em] text-pearl/85" style={delay(200)}>
              Fractional customer success &amp; operations for SaaS and Shopify teams: calmer onboarding, clearer ownership, and repeatable systems without hiring another full-time leader.
            </p>
            <div className="hero-reveal mt-8 flex flex-col gap-3 sm:flex-row sm:items-center" style={delay(300)}>
              <BookCall location="hero" />
              <Link href="/services" className="button border border-pearl/40 text-pearl hover:bg-white/10">
                Explore services
              </Link>
            </div>
            <p className="hero-reveal type-fine mt-4 max-w-[58ch] font-medium text-pearl/75" style={delay(360)}>{bookingCta.note}</p>
            <ul className="mt-7 grid gap-2 sm:grid-cols-2">
              {trustPoints.map((point, index) => (
                <li key={point} style={delay(440 + index * 70)} className="hero-reveal type-fine flex items-start gap-2.5 rounded-[12px] border border-pearl/15 bg-white/[0.05] px-3.5 py-2.5 font-medium text-pearl">
                  <Icon name="check" className="mt-px size-4 text-foam" />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="mx-auto w-full max-w-[440px] lg:max-w-[420px] xl:max-w-[460px]">
          <div style={delay(160)} className="hero-reveal relative">
            <span aria-hidden="true" className="hero-moon absolute -bottom-8 -right-10 size-[22rem] rounded-full bg-coral sm:size-[24rem]" />
            {sparkles.map((s, i) => (
              <span key={i} aria-hidden="true" className={`sparkle z-10 ${s.className}`} style={{ "--tw": s.delay } as CSSProperties}>
                &#10022;
              </span>
            ))}
            <div className="hero-photo relative overflow-hidden rounded-t-[999px] rounded-b-[24px] border-[6px] border-pearl bg-tide">
              <Image
                src={brand.portraits.window.src}
                alt={brand.portraits.window.alt}
                width={brand.portraits.window.width}
                height={brand.portraits.window.height}
                priority
                quality={75}
                sizes="(min-width: 1024px) 36vw, 92vw"
                className="aspect-[4/5] w-full object-cover object-[50%_22%]"
              />
            </div>
            <span className="hero-sticker pod-sticker absolute z-10 -left-3 bottom-8 -rotate-6 bg-foam text-[1.9rem] text-sea shadow-lg sm:-left-8">Hi, I&rsquo;m Jess</span>
          </div>
          <div className="hero-reveal relative z-10 mt-14 sm:mt-16" style={delay(820)}>
            <HeroPodcast />
          </div>
          </div>
        </div>
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[0, 1].map((copy) => (
            <div key={copy} className={copy ? "ticker-set ticker-copy" : "ticker-set"}>
              {tickerItems.map((item) => (
                <span key={item} className="flex items-center gap-6">
                  <span className="ticker-item">{item}</span>
                  <span className="serif-accent text-2xl leading-none">&#10022;</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
