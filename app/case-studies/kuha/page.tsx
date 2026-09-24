import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import { CTA } from "@/components/CTA";
import { JsonLd } from "@/components/JsonLd";
import { ReadProgress } from "@/components/ReadProgress";
import { kuha, type KuhaScreenshot } from "@/content/kuha";
import { createMetadata } from "@/lib/metadata";

/* This static segment takes precedence over case-studies/[slug]. Kuha is a
   founder project rather than an anonymized client engagement, so it has its
   own layout instead of the CaseStudy template. */

export const metadata = createMetadata({
  title: kuha.metadataTitle,
  description: kuha.metadataDescription,
  path: kuha.path,
  type: "article",
});

/* Plain, followed external link. No nofollow/sponsored/ugc on purpose: this is
   Jesel's own product. noopener only, so the referrer still reaches Kuha. */
const external = { target: "_blank", rel: "noopener" } as const;

/* Evaluated at build time (the page is static). Drop a WebP at the screenshot's
   src under public/ and the next build swaps the placeholder for the image. */
function screenshotExists(shot: KuhaScreenshot) {
  return fs.existsSync(path.join(process.cwd(), "public", shot.src));
}

function Screenshot({ shot }: { shot: KuhaScreenshot }) {
  const portrait = shot.height > shot.width;
  return (
    <figure className={portrait ? "" : "sm:col-span-2 lg:col-span-3"}>
      {screenshotExists(shot) ? (
        <Image
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          loading="lazy"
          sizes={portrait ? "(min-width: 1024px) 320px, (min-width: 640px) 45vw, 100vw" : "(min-width: 1024px) 1024px, 100vw"}
          className="surface h-auto w-full bg-cloud"
        />
      ) : (
        // TODO(jesel): add this screenshot as a WebP at public{shot.src}.
        <div
          className="grid place-items-center rounded-[14px] border-2 border-dashed border-plum/25 bg-lavender/50 p-6 text-center"
          style={{ aspectRatio: `${shot.width} / ${shot.height}`, maxHeight: portrait ? "34rem" : undefined }}
          aria-hidden="true"
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted">Screenshot coming soon</p>
        </div>
      )}
      <figcaption className="type-fine mt-3 font-mono text-muted">{shot.caption}</figcaption>
    </figure>
  );
}

export default function KuhaCaseStudyPage() {
  const results = kuha.results.filter((item) => item.value !== null);

  return (
    <>
      <ReadProgress />
      <JsonLd
        variant="creativeWork"
        title={kuha.title}
        description={kuha.metadataDescription}
        breadcrumbs={[{ name: "Home", path: "/" }, { name: "Case Studies", path: "/case-studies" }, { name: kuha.name, path: kuha.path }]}
      />

      <section className="section section-soft">
        <div className="container-shell max-w-4xl">
          <Link href="/case-studies" className="type-fine font-bold text-muted hover:text-plum">All case studies</Link>
          <div className="mb-5 mt-8 flex items-center gap-4">
            <Image
              src={kuha.logo.src}
              alt={kuha.logo.alt}
              width={kuha.logo.width}
              height={kuha.logo.height}
              priority
              sizes="72px"
              className="size-[72px] rounded-[16px] shadow-[var(--shadow-soft)]"
            />
            <p className="eyebrow">{kuha.category}</p>
          </div>
          <h1 className="type-page-title mt-4">{kuha.title}</h1>
          <p className="type-body-lg mt-5 text-muted">{kuha.summary}</p>
          <p className="type-body-lg mt-4 text-muted">
            I founded and built{" "}
            <a href={kuha.url} {...external} className="prose-link">
              Kuha, QR code photo sharing for Philippine events
            </a>
            , to fix something every Filipino host knows: the best photos from the celebration never make it back to them.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={kuha.url} {...external} className="button button-primary px-7">
              Visit Kuha
            </a>
          </div>
          <dl className="mt-10 grid gap-4 sm:grid-cols-2">
            {kuha.facts.map((fact) => (
              <div key={fact.label} className="surface bg-cloud p-5">
                <dt className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted">{fact.label}</dt>
                <dd className="type-card-body mt-2 font-semibold text-plum">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2>
              <span className="eyebrow">The problem</span>
              <span className="sr-only">: </span>
              <span className="type-section-title-compact mt-3 block">Guest photos scatter across phones and group chats</span>
            </h2>
          </div>
          <div className="grid gap-4">
            {kuha.problem.map((paragraph) => (
              <p key={paragraph} className="type-body-lg text-muted">{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container-shell">
          <div className="max-w-3xl">
            <h2>
              <span className="eyebrow">The solution</span>
              <span className="sr-only">: </span>
              <span className="type-section-title-compact mt-3 block">One QR code per event, one private album</span>
            </h2>
            <p className="type-body-lg mt-5 text-muted">{kuha.solution.intro}</p>
          </div>
          <ul className="stagger mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {kuha.solution.features.map((feature) => (
              <li key={feature.title} className="surface p-6">
                <h3 className="type-card-title-sm">{feature.title}</h3>
                <p className="type-card-body mt-3 text-muted">{feature.body}</p>
              </li>
            ))}
          </ul>
          <div className="mx-auto mt-12 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {kuha.screenshots.map((shot) => (
              <Screenshot key={shot.src} shot={shot} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2>
              <span className="eyebrow">My role</span>
              <span className="sr-only">: </span>
              <span className="type-section-title-compact mt-3 block">Founder, product, engineering, and marketing</span>
            </h2>
          </div>
          <div className="grid gap-4">
            {kuha.role.map((paragraph) => (
              <p key={paragraph} className="type-body-lg text-muted">{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container-shell grid gap-5 lg:grid-cols-2">
          <article className="surface p-7">
            <h2>
              <span className="eyebrow">Build</span>
              <span className="sr-only">: </span>
              <span className="type-card-title mt-3 block">A web app, so guests never hit an app store</span>
            </h2>
            <p className="type-card-body mt-4 text-muted">{kuha.build.intro}</p>
            <ul className="marker-list type-card-body mt-4 grid gap-3 text-muted">
              {kuha.build.points.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>
          <article className="surface p-7">
            <h2>
              <span className="eyebrow">Growth</span>
              <span className="sr-only">: </span>
              <span className="type-card-title mt-3 block">Marketing built alongside the product</span>
            </h2>
            <p className="type-card-body mt-4 text-muted">{kuha.growth.intro}</p>
            <ul className="marker-list type-card-body mt-4 grid gap-3 text-muted">
              {kuha.growth.points.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="container-shell">
          <div className="max-w-3xl">
            <h2>
              <span className="eyebrow">Results</span>
              <span className="sr-only">: </span>
              <span className="type-section-title-compact mt-3 block">What Kuha has done so far</span>
            </h2>
          </div>
          {results.length > 0 ? (
            <ul className="mt-10 grid gap-5 md:grid-cols-3">
              {results.map((item) => (
                <li key={item.label} className="surface p-6">
                  <p className="font-mono text-3xl font-semibold text-plum tabular-nums">{item.value}</p>
                  <p className="font-mono mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted">{item.label}</p>
                  {item.story ? <p className="type-card-body mt-3 text-muted">{item.story}</p> : null}
                </li>
              ))}
            </ul>
          ) : (
            <p className="type-body-lg mt-5 max-w-3xl text-muted">
              I am compiling launch numbers now. When they go up here, they will be real counts, not estimates.
            </p>
          )}
          {results.length > 0 ? <p className="type-fine mt-5 text-muted">{kuha.resultsSource}</p> : null}
          <div className="mt-16"><h3 className="type-card-title">What hosts and guests say</h3></div>
          <figure className="surface mt-6 border-gold/50 bg-lavender/45 p-7 md:p-9">
            <blockquote lang={kuha.testimonials[0].lang}>
              <p className="font-heading text-xl leading-snug text-plum md:text-2xl">&ldquo;{kuha.testimonials[0].quote}&rdquo;</p>
            </blockquote>
            <figcaption className="mt-5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted">{kuha.testimonials[0].author}</figcaption>
          </figure>
          <div className="mt-5 gap-5 md:columns-2 lg:columns-3">
            {kuha.testimonials.slice(1).map((item) => (
              <figure key={item.quote} className="surface mb-5 break-inside-avoid p-6">
                <blockquote lang={item.lang}>
                  <p className="type-card-body text-plum">&ldquo;{item.quote}&rdquo;</p>
                </blockquote>
                <figcaption className="mt-4 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted">{item.author}</figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={kuha.url} {...external} className="button button-primary px-7">
              Visit Kuha
            </a>
            <Link href="/case-studies" className="button button-secondary">
              More case studies
            </Link>
          </div>
        </div>
      </section>

      <CTA
        title="Building a product and need the operations behind it?"
        description="I bring the same end-to-end thinking to onboarding, support workflows, SOPs, and customer handoffs for lean teams."
      />
    </>
  );
}
