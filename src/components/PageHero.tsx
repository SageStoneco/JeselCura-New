import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Eyebrow } from "@/components/Eyebrow";
import { SignalRing } from "@/components/SignalRing";
import { cn } from "@/lib/utils";

const delay = (ms: number) => ({ "--d": ms }) as CSSProperties;

/**
 * The emphasized phrase in a page title: Signal Coral (deep, for contrast on
 * Cloud White) with the Golden Pulse underline, the same treatment as the
 * homepage hero. One per title.
 */
export function Emph({ children }: { children: ReactNode }) {
  return <span className="serif-accent text-coral-deep">{children}</span>;
}

type PageHeroProps = {
  eyebrow: ReactNode;
  title: ReactNode;
  lede?: ReactNode;
  actions?: ReactNode;
  note?: ReactNode;
  /** Right-hand column: a PortraitPanel, GlancePanel, or nothing. */
  aside?: ReactNode;
  /** "Back to" link shown above the eyebrow on detail pages. */
  back?: { href: string; label: string };
  /** Extra content under the lede (meta rows, tags, facts). */
  children?: ReactNode;
};

/**
 * One hero for every inner page, so the site reads as one system instead of a
 * different template per page. Cloud White ground, the Signal Ring as a quiet
 * accent, and a coral -> gold -> teal rule along the bottom edge (the same
 * signal the nav underline uses). Entrance reuses the homepage hero-reveal.
 */
export function PageHero({ eyebrow, title, lede, actions, note, aside, back, children }: PageHeroProps) {
  return (
    <section className="page-hero">
      {!aside ? (
        <SignalRing className="ring-draw ring-spin pointer-events-none absolute -right-16 top-1/2 hidden size-[22rem] -translate-y-1/2 rotate-[-20deg] opacity-[0.16] lg:block" />
      ) : null}
      <div
        className={cn(
          "container-shell relative grid items-center gap-10 py-12 sm:py-16 lg:py-20",
          aside ? "lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)] lg:gap-14" : "",
        )}
      >
        <div className={cn("min-w-0", aside ? "" : "max-w-4xl")}>
          {back ? (
            <div className="hero-reveal mb-7">
              <Link href={back.href} className="arrow-link arrow-link-back type-fine inline-flex font-bold text-muted hover:text-plum">
                {back.label}
              </Link>
            </div>
          ) : null}
          <Eyebrow className="hero-reveal">{eyebrow}</Eyebrow>
          <h1 className="hero-reveal type-page-title mt-4 break-words text-plum" style={delay(90)}>
            {title}
          </h1>
          {lede ? (
            <div className="hero-reveal type-body-lg mt-5 max-w-[62ch] text-muted" style={delay(180)}>
              {lede}
            </div>
          ) : null}
          {children ? <div className="hero-reveal mt-6" style={delay(240)}>{children}</div> : null}
          {actions ? (
            <div className="hero-reveal mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center" style={delay(300)}>
              {actions}
            </div>
          ) : null}
          {note ? (
            <p className="hero-reveal type-fine mt-4 max-w-[58ch] font-medium text-muted" style={delay(360)}>
              {note}
            </p>
          ) : null}
        </div>
        {aside ? (
          <div className="hero-reveal relative min-w-0" style={delay(160)}>
            {aside}
          </div>
        ) : null}
      </div>
    </section>
  );
}

/** Portrait in the Deep Sea frame used by the homepage hero, with the ring on its corner. */
export function PortraitPanel({
  image,
  caption,
  objectPosition = "50% 28%",
  priority = true,
}: {
  image: { src: string; alt: string; width: number; height: number };
  caption?: ReactNode;
  objectPosition?: string;
  priority?: boolean;
}) {
  return (
    <div className="relative mx-auto w-full max-w-[420px]">
      <div className="relative rounded-[26px] bg-plum p-3 shadow-[0_34px_100px_rgba(15,44,76,0.22)] sm:p-4">
        <SignalRing className="ring-draw absolute -right-5 -top-5 h-20 w-20" />
        <div className="hero-photo overflow-hidden rounded-[18px]">
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            priority={priority}
            quality={75}
            sizes="(min-width: 1024px) 420px, 92vw"
            className="aspect-[4/5] w-full object-cover"
            style={{ objectPosition }}
          />
        </div>
        {caption ? (
          <div className="type-fine absolute bottom-6 left-6 max-w-[260px] rounded-[16px] bg-cloud p-4 font-semibold text-plum shadow-[0_18px_50px_rgba(15,44,76,0.28)] sm:bottom-7 sm:left-7">
            {caption}
          </div>
        ) : null}
      </div>
    </div>
  );
}

/**
 * Deep Sea "at a glance" card for pages without a portrait: a mono label and a
 * short list of facts that already exist in the page's content. Never invent
 * numbers for it (see "pair a number with a story" in PRODUCT.md).
 */
export function GlancePanel({
  label,
  items,
  footer,
  numbered = true,
}: {
  label: ReactNode;
  items: { title: ReactNode; body?: ReactNode; href?: string }[];
  footer?: ReactNode;
  /** Numbers only mean something for a sequence; facts get a plain marker. */
  numbered?: boolean;
}) {
  return (
    <div className="on-plum relative overflow-hidden rounded-[26px] bg-plum p-7 text-cloud shadow-[0_34px_100px_rgba(15,44,76,0.22)] sm:p-8">
      <SignalRing className="ring-draw pointer-events-none absolute -right-8 -top-8 size-28 rotate-[-20deg]" />
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-gold">{label}</p>
      <ol className="relative mt-6 grid gap-4">
        {items.map((item, index) => {
          const inner = (
            <>
              {numbered ? (
                <span className="font-mono text-sm font-semibold tabular-nums text-gold">{String(index + 1).padStart(2, "0")}</span>
              ) : (
                <span aria-hidden className="mt-2 block size-2 rounded-full bg-gold" />
              )}
              <span className="min-w-0">
                <span className="block font-heading text-lg font-semibold leading-snug text-cloud">{item.title}</span>
                {item.body ? <span className="type-fine mt-1 block text-lavender">{item.body}</span> : null}
              </span>
            </>
          );
          return (
            <li key={index} className="border-t border-white/12 pt-4 first:border-t-0 first:pt-0">
              {item.href ? (
                <Link href={item.href} className="grid grid-cols-[2.25rem_1fr] gap-3 rounded-[10px] transition-colors hover:text-gold [&:hover_span.font-heading]:text-gold">
                  {inner}
                </Link>
              ) : (
                <div className="grid grid-cols-[2.25rem_1fr] gap-3">{inner}</div>
              )}
            </li>
          );
        })}
      </ol>
      {footer ? <div className="relative mt-7 border-t border-white/12 pt-5">{footer}</div> : null}
    </div>
  );
}
