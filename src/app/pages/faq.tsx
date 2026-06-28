import { faqs, seo } from "../data/site";
import { useSeo } from "../lib/seo";
import { Container, Section } from "../components/common/container";
import { PageHero } from "../components/common/page-hero";
import { FaqList } from "../components/common/faq";
import { CtaBanner } from "../components/common/cta-banner";
import { JsonLd } from "../components/common/json-ld";

export function FaqPage() {
  useSeo(seo.faq);

  return (
    <>
      <JsonLd variant="faq" />
      <PageHero
        eyebrow="FAQ"
        title="Frequently Asked Questions"
        description="Answers about working with Jesel Cura for customer success consulting, onboarding workflows, support operations, Shopify operations, SOPs, and fractional support."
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
