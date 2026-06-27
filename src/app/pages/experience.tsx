import { experience, caseStudies, industries, tools, additionalExperience, seo } from "../data/site";
import { useSeo } from "../lib/seo";
import { Container, Section } from "../components/common/container";
import { PageHero } from "../components/common/page-hero";
import { SectionHeader } from "../components/common/section-header";
import { Reveal } from "../components/common/reveal";
import { ExperienceTimeline } from "../components/common/experience-timeline";
import { CaseStudyCard } from "../components/cards/case-study-card";
import { CtaBanner } from "../components/common/cta-banner";

export function ExperiencePage() {
  useSeo(seo.experience);
  return (
    <>
      <PageHero
        eyebrow="Experience & portfolio"
        title="Experience Across Operations, Customer Success, E-commerce, and Real Estate"
        description="My background combines operations leadership, customer support and success, workflow improvement, documentation, team coordination, and business support across multiple industries — which lets me step into different operational environments quickly while bringing a structured, process-minded approach to execution."
      />

      {/* Timeline */}
      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <Reveal>
                <SectionHeader
                  eyebrow="Career timeline"
                  title="Roles & impact"
                  description="Each role added a different angle on how businesses really run."
                />
              </Reveal>
            </div>
            <ExperienceTimeline items={experience} />
          </div>
        </Container>
      </Section>

      {/* Case studies */}
      <Section className="bg-[#efeadf]">
        <Container>
          <Reveal>
            <SectionHeader
              eyebrow="Case studies"
              title="Impact stories"
              description="A closer look at the operational challenges I help businesses work through."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {caseStudies.map((study, i) => (
              <Reveal key={study.slug} delay={(i % 2) * 0.08}>
                <CaseStudyCard study={study} />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Industries + tools */}
      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <SectionHeader eyebrow="Industries" title="Businesses I've supported" />
              <div className="mt-8 space-y-4">
                {industries.map((ind) => (
                  <div key={ind.title} className="border-b border-border pb-4">
                    <h4 className="text-foreground">{ind.title}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{ind.body}</p>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <SectionHeader eyebrow="Tools & systems" title="What I work in" />
              <div className="mt-8 flex flex-wrap gap-3">
                {tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground/80"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Additional experience */}
      <Section className="bg-[#efeadf] pt-0">
        <Container>
          <Reveal>
            <SectionHeader
              eyebrow="Additional experience"
              title="Earlier roles & foundations"
              description="Depth built across customer support, administration, e-commerce, and team coordination."
            />
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {additionalExperience.map((item, i) => (
              <Reveal key={item} delay={(i % 2) * 0.06}>
                <div className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[var(--gold)]" />
                  <p className="text-sm leading-relaxed text-foreground/80">{item}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <CtaBanner />
    </>
  );
}
