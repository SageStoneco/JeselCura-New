import { Eyebrow } from "@/components/Eyebrow";
import { Stars } from "@/components/Icon";
import { endorsements, featuredTestimonial, operatorTestimonials, shortPraise, testimonials, testimonialsSource, upworkProfile, type Testimonial } from "@/content/testimonials";

function Caption({ item }: { item: Testimonial }) {
  return (
    <figcaption className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-lavender">
      <Stars rating={item.rating} className="text-cloud" />
      <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em]">
        {item.project} · {item.period}
      </span>
      {item.hours ? <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-gold">{item.hours}</span> : null}
    </figcaption>
  );
}

/**
 * Client feedback on an Deep Sea band: one featured review, three supporting
 * quotes, and a slow ribbon of short praise and client endorsements.
 */
export function Testimonials() {
  const ribbon = [
    ...shortPraise.map((item) => ({ key: item.quote, text: `“${item.quote}”`, kind: "quote" as const })),
    ...endorsements.map((tag) => ({ key: tag, text: tag, kind: "tag" as const })),
  ];

  return (
    <section className="on-plum section overflow-hidden bg-plum text-cloud" aria-labelledby="testimonials-title">
      <div className="container-shell">
        <div className="max-w-3xl">
          <Eyebrow className="text-gold">Client feedback</Eyebrow>
          <h2 id="testimonials-title" className="type-section-title mt-3 text-cloud">
            In clients&rsquo; words
          </h2>
          <p className="type-body-lg mt-5 text-lavender">
            {testimonialsSource}{" "}
            <a href={upworkProfile} target="_blank" rel="noopener" className="font-semibold text-cloud underline decoration-coral decoration-2 underline-offset-4 transition-colors hover:text-gold">
              See the full profile on Upwork
            </a>
          </p>
        </div>

        {operatorTestimonials.length ? (
          <div className="stagger mt-12 grid gap-6 md:grid-cols-2">
            {operatorTestimonials.map((item) => (
              <figure key={item.name} className="rounded-[18px] border border-white/12 bg-white/[0.06] p-7 md:p-9">
                <blockquote>
                  <p className="font-heading text-[clamp(1.15rem,1rem+0.6vw,1.5rem)] leading-snug text-cloud">&ldquo;{item.quote}&rdquo;</p>
                </blockquote>
                {item.outcome ? <p className="mt-4 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-gold">{item.outcome}</p> : null}
                <figcaption className="mt-5 text-lavender">
                  <span className="font-semibold text-cloud">{item.name}</span>
                  <span className="block text-sm">{item.title}, {item.company}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : null}

        {operatorTestimonials.length ? (
          <h3 className="mt-14 font-mono text-sm font-semibold uppercase tracking-[0.14em] text-gold">Earlier freelance reviews</h3>
        ) : null}

        <div className={operatorTestimonials.length ? "mt-6 grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-start" : "mt-12 grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-start"}>
          <figure className="relative rounded-[18px] border border-white/12 bg-white/[0.04] p-7 md:p-10">
            <span aria-hidden className="block font-heading text-7xl leading-[0.6] text-gold">&ldquo;</span>
            <blockquote className="mt-4">
              <p className="font-heading text-[clamp(1.25rem,1rem+0.9vw,1.75rem)] leading-snug text-cloud">{featuredTestimonial.quote}</p>
            </blockquote>
            <Caption item={featuredTestimonial} />
            {featuredTestimonial.endorsements ? (
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Endorsed by client">
                {featuredTestimonial.endorsements.map((tag) => (
                  <li key={tag} className="rounded-full border border-teal/50 px-3 py-1 text-sm font-semibold text-cloud">
                    {tag}
                  </li>
                ))}
              </ul>
            ) : null}
          </figure>

          <div className="stagger grid gap-4">
            {testimonials.map((item) => (
              <figure key={item.quote} className="rounded-[16px] border border-white/12 bg-white/[0.04] p-6 transition-colors duration-300 hover:border-gold/50">
                <blockquote>
                  <p className="type-card-body text-cloud">&ldquo;{item.quote}&rdquo;</p>
                </blockquote>
                <Caption item={item} />
              </figure>
            ))}
          </div>
        </div>
      </div>

      {/* Ribbon: the list is rendered twice so the loop is seamless; the copy is hidden from assistive tech. */}
      <div className="praise-ribbon mt-14 border-y border-white/12 py-5">
        <div className="praise-track">
          {[0, 1].map((copy) => (
            <ul key={copy} className="praise-list" aria-hidden={copy === 1 ? true : undefined}>
              {ribbon.map((item) => (
                <li
                  key={item.key}
                  className={item.kind === "quote" ? "font-heading text-xl text-cloud" : "font-mono text-sm font-semibold uppercase tracking-[0.14em] text-gold"}
                >
                  {item.text}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Two short reviews for pages that sit right before a booking decision. */
export function TestimonialPair() {
  const picks = [featuredTestimonial, testimonials[0]];
  return (
    <div className="stagger grid gap-4">
      {picks.map((item) => (
        <figure key={item.project} className="rounded-[12px] bg-lavender/55 p-5">
          <blockquote>
            <p className="type-card-body text-plum">&ldquo;{item.quote}&rdquo;</p>
          </blockquote>
          <figcaption className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-muted">
            <Stars rating={item.rating} className="text-plum" />
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em]">{item.project}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
