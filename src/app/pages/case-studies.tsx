import { caseStudies, seo } from "../data/site";
import { useSeo } from "../lib/seo";
import { Container, Section } from "../components/common/container";
import { PageHero } from "../components/common/page-hero";
import { SectionHeader } from "../components/common/section-header";
import { Reveal } from "../components/common/reveal";
import { CaseStudyCard } from "../components/cards/case-study-card";
import { CtaBanner } from "../components/common/cta-banner";

export function CaseStudies() {
  useSeo(seo.caseStudies);

  return (
    <>
      <PageHero
        eyebrow="Case studies"
        title="Operational Support and Customer Success Impact Stories"
        description="Explore examples of how structured operations, customer support workflows, SOPs, and follow-through help growing businesses reduce friction and create better customer experiences."
      />

      <Section>
        <Container>
          <Reveal>
            <SectionHeader
              eyebrow="Portfolio"
              title="Case studies"
              description="A closer look at the operational challenges Jesel Cura helps businesses work through."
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

      <CtaBanner />
    </>
  );
}
