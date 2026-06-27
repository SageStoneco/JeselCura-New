import { faqs, seo } from "../data/site";
import { useSeo } from "../lib/seo";
import { Container, Section } from "../components/common/container";
import { PageHero } from "../components/common/page-hero";
import { FaqList } from "../components/common/faq";
import { CtaBanner } from "../components/common/cta-banner";

export function FaqPage() {
  useSeo(seo.faq);

  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Frequently Asked Questions"
        description="Answers about working with Jesel Cura for virtual assistant support, customer support, customer success, operations support, SOPs, workflow improvement, and ongoing business support."
      />

      <Section>
        <Container className="max-w-4xl">
          <FaqList items={faqs} />
        </Container>
      </Section>

      <CtaBanner />
    </>
  );
}
