import Link from "next/link";
import { BookCall } from "@/components/BookCall";
import { CTA } from "@/components/CTA";
import { Emph, PageHero, PortraitPanel } from "@/components/PageHero";
import { Eyebrow } from "@/components/Eyebrow";
import { JsonLd } from "@/components/JsonLd";
import { Podcast } from "@/components/Podcast";
import { audiences, brand, calmSystemsFramework, experience, pageMetadata, ventures } from "@/content/site";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(pageMetadata.about);

export default function AboutPage() {
  const years = new Date().getFullYear() - 2020;

  return (
    <>
      <JsonLd variant="about" path="/about" title={pageMetadata.about.title} />
      <PageHero
        eyebrow="About"
        title={<>About <Emph>Jesel Cura</Emph></>}
        lede={
          <p>
            My work sits at the intersection of operations and customer experience. I help lean teams bring order to
            onboarding, support workflows, SOPs, CRM visibility, reporting, and recurring customer-facing processes.
          </p>
        }
        actions={
          <>
            <BookCall location="about-hero" />
            <Link href="/experience" className="button button-secondary">See the full experience</Link>
          </>
        }
        aside={<PortraitPanel image={brand.portraits.desk} objectPosition="50% 25%" caption="Inside the work, not advising from outside it." />}
      />

      <section className="section">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
          <div>
            <Eyebrow>How I work</Eyebrow>
            <h2 className="type-section-title mt-3">I have run the onboarding, sat in the queue, and written the SOPs</h2>
          </div>
          <div className="type-body-lg grid gap-4 text-muted">
            <p>
              I have spent {years}+ years inside the work rather than advising from outside it: currently as founder and
              Director of Operations at{" "}
              <a href={ventures.sagestone.url} target="_blank" rel="noopener" className="prose-link">
                {ventures.sagestone.anchor}
              </a>
              , and before that leading business development and property operations at Seeto
              Realty, running ecommerce and payment operations at MintAds, and leading a remote support team at Ethos Support.
            </p>
            <p>
              That mix is the useful part. The systems I build fit the tools and constraints a team already has rather than
              the ones a framework assumes.
            </p>
            <p>
              I am most effective when growth is happening, complexity is increasing, and the business needs calmer operational
              clarity without adding unnecessary process.
            </p>
            <p>
              Explore my <Link href="/services" className="prose-link">services</Link>, review{" "}
              <Link href="/case-studies" className="prose-link">case studies</Link>, or read the{" "}
              <Link href="/experience" className="prose-link">full experience</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
          <div>
            <Eyebrow>Where this comes from</Eyebrow>
            <h2 className="type-section-title mt-3">Operating roles, not advisory seats</h2>
          </div>
          <ol className="rule-draw grid">
            {experience.map((role) => (
              <li
                key={`${role.company}-${role.period}`}
                className="grid gap-1 border-t border-[var(--border)] py-5 sm:grid-cols-[9.5rem_1fr] sm:gap-6"
              >
                <p className="font-mono text-[0.78rem] font-medium uppercase tracking-[0.1em] text-teal-deep tabular-nums">{role.period}</p>
                <div>
                  <h3 className="type-card-title-sm">
                    {role.role}
                    <span className="text-muted"> · {role.company}</span>
                  </h3>
                  <p className="type-card-body mt-2 text-muted">{role.scope}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container-shell">
          <Eyebrow>Who I typically help</Eyebrow>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {audiences.map((item) => (
              <article key={item.title} className="surface p-6">
                <h2 className="type-card-title-sm">{item.title}</h2>
                <p className="type-card-body mt-3 text-muted">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container-shell">
          <Eyebrow>Calm Systems for Recurring Work</Eyebrow>
          <h2 className="type-section-title mt-3 max-w-3xl">A practical framework for customer operations that keep repeating</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {calmSystemsFramework.map((item) => (
              <article key={item.title} className="surface p-6">
                <h3 className="type-card-title-sm">{item.title}</h3>
                <p className="type-card-body mt-3 text-muted">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Podcast />

      <CTA title="Looking for a stronger operational backbone?" location="about" />
    </>
  );
}
