import { Link } from "react-router";
import { ArrowRight, Compass, Layers, MessageSquare, Target } from "lucide-react";
import { brand } from "../data/assets";
import { industries, process, seo } from "../data/site";
import { useSeo } from "../lib/seo";
import { JsonLd } from "../components/common/json-ld";
import { Button } from "../components/ui/button";
import { Container, Section } from "../components/common/container";
import { PageHero } from "../components/common/page-hero";
import { SectionHeader } from "../components/common/section-header";
import { Reveal } from "../components/common/reveal";
import { CtaBanner } from "../components/common/cta-banner";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const philosophy = [
  {
    icon: Compass,
    title: "Operations is a service, not overhead",
    body: "Good operations exist to make everyone else's work easier — the team, the founder, and the customer.",
  },
  {
    icon: Layers,
    title: "Systems over heroics",
    body: "A business shouldn't depend on any one person remembering to do the right thing. Structure should carry that weight.",
  },
  {
    icon: MessageSquare,
    title: "Clarity is kindness",
    body: "Clear ownership, clear process, and clear communication remove the low hum of anxiety that slows teams down.",
  },
  {
    icon: Target,
    title: "Outcomes over activity",
    body: "The measure of operations isn't how busy it looks — it's the difference your team and customers actually feel.",
  },
];

export function About() {
  useSeo(seo.about);
  return (
    <>
      <JsonLd variant="about" breadcrumbs={[{ name: "About", path: "/about" }]} />
      <PageHero
        eyebrow="About"
        title="About Jesel Cura"
        description="I've spent the past 8+ years supporting businesses across operations, customer success, e-commerce, and real estate — helping teams improve workflows, strengthen communication, build better systems, and create more structure behind the scenes."
      >
        <Button asChild size="lg" className="rounded-full px-7">
          <Link to="/contact">Let's Work Together</Link>
        </Button>
      </PageHero>

      {/* Bio */}
      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <Reveal>
              <div className="overflow-hidden rounded-[2rem] border border-border bg-secondary shadow-[0_40px_90px_-45px_rgba(45,45,45,0.5)]">
                <ImageWithFallback
                  src={brand.portraitProfessional}
                  alt="Jesel Cura professional portrait"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <SectionHeader
                eyebrow="Executive bio"
                title="Operations and customer experience, together"
              />
              <div className="mt-6 space-y-4 text-[1.0625rem] leading-relaxed text-muted-foreground">
                <p>
                  My work sits at the intersection of operations and customer
                  experience. I enjoy helping businesses bring order to the moving
                  parts that often create friction: onboarding, internal coordination,
                  documentation, recurring workflows, reporting, and the day-to-day
                  processes that influence both team efficiency and client experience.
                </p>
                <p>
                  I'm most effective in environments where growth is happening,
                  complexity is increasing, and the business needs more operational
                  clarity. That may look like documenting processes, improving support
                  workflows, coordinating operational follow-through, building reporting
                  visibility, or helping a team create better systems for communication
                  and accountability.
                </p>
                <p>
                  Over the years, I've worked with SaaS companies, e-commerce brands,
                  real estate businesses, remote support teams, and service-based
                  organizations. That range has given me a practical understanding of
                  what operations looks like across different business models — and how
                  to adapt systems, processes, and support structures to fit the needs
                  of the business.
                </p>
                <p>
                  If you need practical help now, explore my <Link to="/services" className="font-medium text-foreground underline underline-offset-4">customer success and operations services</Link>, review <Link to="/case-studies" className="font-medium text-foreground underline underline-offset-4">case studies</Link>, or <Link to="/contact" className="font-medium text-foreground underline underline-offset-4">book a discovery call</Link>.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>


      {/* Credentials */}
      <Section>
        <Container>
          <Reveal>
            <SectionHeader
              align="center"
              eyebrow="Credentials"
              title="Recognitions and practical customer operations experience"
              description="Jesel brings hands-on experience across customer success, ecommerce operations, support workflows, SOP development, CRM processes, and remote team coordination for clients based across the U.S. and remote-first teams."
            />
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-border bg-card p-6">
              <h3>Top 100 Customer Success Strategist</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Recognition to feature alongside approved badge or profile links when available.</p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6">
              <h3>8+ years in operations and support</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Experience spanning customer success, ecommerce operations, real estate operations, and service delivery systems.</p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6">
              <h3>Remote and lean-team operating systems</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Calm, practical workflow support for SaaS, Shopify, ecommerce, service, and remote teams that need clearer ownership.</p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Philosophy */}
      <Section className="bg-[#efeadf]">
        <Container>
          <Reveal>
            <SectionHeader
              align="center"
              eyebrow="Operations philosophy"
              title="How I think about the work"
            />
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {philosophy.map((p, i) => (
              <Reveal key={p.title} delay={(i % 2) * 0.08}>
                <div className="flex h-full gap-5 rounded-2xl border border-border bg-card p-7">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[var(--secondary)] text-[var(--accent)]">
                    <p.icon className="size-6" />
                  </span>
                  <div>
                    <h3 className="text-foreground">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Career highlights + human moment */}
      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <Reveal>
              <SectionHeader eyebrow="How I work" title="A steady process behind the calm" />
              <ol className="mt-8 space-y-6">
                {process.map((step) => (
                  <li key={step.number} className="flex gap-5">
                    <span className="font-serif text-3xl text-[var(--accent)]">{step.number}</span>
                    <div>
                      <h3 className="text-foreground">{step.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="overflow-hidden rounded-[2rem] border border-border bg-secondary shadow-[0_40px_90px_-45px_rgba(45,45,45,0.5)]">
                <ImageWithFallback
                  src={brand.portraitCasual}
                  alt="Jesel Cura outdoor portrait"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Industries */}
      <Section className="bg-[#efeadf]">
        <Container>
          <Reveal>
            <SectionHeader align="center" eyebrow="Industries served" title="Who I work with" />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {industries.map((ind, i) => (
              <Reveal key={ind.title} delay={i * 0.06}>
                <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-6">
                  <h3 className="text-pretty text-foreground">{ind.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{ind.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button asChild variant="outline" className="rounded-full border-foreground/20 bg-transparent hover:bg-foreground/5">
              <Link to="/experience">
                Explore my experience
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </Container>
      </Section>

      <CtaBanner
        title="Looking for a stronger operational backbone?"
        description="If your business needs a more reliable way to keep things moving behind the scenes, I'd be happy to talk."
      />
    </>
  );
}
