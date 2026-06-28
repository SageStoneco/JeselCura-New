import { Link } from "react-router";
import { faqs, seo } from "../data/site";
import { useSeo } from "../lib/seo";
import { Container, Section } from "../components/common/container";
import { PageHero } from "../components/common/page-hero";
import { FaqList } from "../components/common/faq";
import { CtaBanner } from "../components/common/cta-banner";
import { JsonLd } from "../components/common/json-ld";

const linkedFaqs = faqs.map((faq) => {
  if (faq.q === "What does a fractional customer success consultant do?") {
    return {
      ...faq,
      a: <>{faq.a} Learn more about <Link to="/fractional-customer-success-consultant" className="font-medium text-foreground underline underline-offset-4">fractional customer success consulting</Link>.</>,
    };
  }
  if (faq.q === "How do I know which service I need?") {
    return {
      ...faq,
      a: <>{faq.a} You can also compare the <Link to="/services" className="font-medium text-foreground underline underline-offset-4">customer success and operations consulting services</Link>.</>,
    };
  }
  return faq;
});

export function FaqPage() {
  useSeo(seo.faq);

  return (
    <>
      <JsonLd variant="faq" />
      <PageHero
        eyebrow="FAQ"
        title="Customer Success & Operations Consulting FAQ"
        description="Answers about working with Jesel Cura for customer success consulting, onboarding workflows, support operations, Shopify operations, SOPs, and fractional support."
      />

      <Section>
        <Container className="max-w-4xl">
          <FaqList items={linkedFaqs} />
        </Container>
      </Section>

      <CtaBanner buttonLabel="Book a Discovery Call" buttonTo="/contact" />
    </>
  );
}
