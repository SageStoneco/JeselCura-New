import { Link } from "react-router";
import {
  ArrowRight,
  Check,
  Workflow,
  HeartHandshake,
  ClipboardList,
  Database,
  Building2,
  ShoppingCart,
  type LucideIcon,
} from "lucide-react";
import { services, faqs, tools, seo } from "../data/site";
import { useSeo } from "../lib/seo";
import { Button } from "../components/ui/button";
import { Container, Section } from "../components/common/container";
import { PageHero } from "../components/common/page-hero";
import { SectionHeader } from "../components/common/section-header";
import { Reveal } from "../components/common/reveal";
import { FaqList } from "../components/common/faq";
import { CtaBanner } from "../components/common/cta-banner";

const serviceIcons: Record<string, LucideIcon> = {
  "operations-management": Workflow,
  "customer-success": HeartHandshake,
  "process-improvement": ClipboardList,
  "crm-workflow-systems": Database,
  "real-estate-operations": Building2,
  "ecommerce-operations": ShoppingCart,
};

export function Expertise() {
  useSeo(seo.expertise);
  return (
    <>
      <PageHero
        eyebrow="Expertise & services"
        title="Operational Support Designed to Improve Clarity, Consistency, and Execution"
        description="I support founders and growing teams across the operational side of the business — from customer success workflows and SOP development to real estate operations, e-commerce support, reporting, and day-to-day execution. Whether the need is strategic process improvement, hands-on support, or a mix of both, my focus is on helping businesses work more effectively behind the scenes."
      >
        <Button asChild size="lg" className="rounded-full px-7">
          <Link to="/contact">Book a Call</Link>
        </Button>
      </PageHero>

      <Section>
        <Container>
          <div className="space-y-20 md:space-y-28">
            {services.map((service, i) => {
              const Icon = serviceIcons[service.slug];
              const reversed = i % 2 === 1;
              return (
                <Reveal key={service.slug}>
                  <div
                    id={service.slug}
                    className="grid scroll-mt-28 gap-10 lg:grid-cols-2 lg:gap-16"
                  >
                    <div className={reversed ? "lg:order-2" : ""}>
                      <span className="flex size-14 items-center justify-center rounded-2xl bg-[var(--secondary)] text-[var(--accent)]">
                        <Icon className="size-7" />
                      </span>
                      <div className="mt-5 flex items-center gap-3">
                        <span className="eyebrow text-[var(--gold)]">Pillar 0{i + 1}</span>
                      </div>
                      <h2 className="mt-2">{service.title}</h2>
                      <p className="mt-4 text-[1.0625rem] leading-relaxed text-muted-foreground">
                        {service.summary}
                      </p>
                      <p className="mt-5 text-sm font-medium text-foreground">Who it's for</p>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{service.forWho}</p>
                    </div>

                    <div className={reversed ? "lg:order-1" : ""}>
                      <div className="rounded-2xl border border-border bg-card p-7 md:p-8">
                        <p className="text-sm font-medium text-foreground">What I help with</p>
                        <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                          {service.bullets.map((b) => (
                            <li key={b} className="flex items-start gap-2 text-sm text-foreground/80">
                              <Check className="mt-0.5 size-4 shrink-0 text-[var(--accent)]" />
                              {b}
                            </li>
                          ))}
                        </ul>
                        <div className="mt-6 border-t border-border pt-6">
                          <p className="text-sm font-medium text-foreground">Typical deliverables</p>
                          <ul className="mt-3 space-y-2">
                            {service.deliverables.map((d) => (
                              <li key={d} className="flex items-start gap-2 text-sm text-muted-foreground">
                                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[var(--gold)]" />
                                {d}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Tools */}
      <Section className="bg-[#efeadf]">
        <Container>
          <Reveal>
            <SectionHeader
              align="center"
              eyebrow="Tools & systems"
              title="Comfortable in the tools your team already uses"
              description="And quick to learn whatever you don't see here."
            />
          </Reveal>
          <div className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-3">
            {tools.map((tool, i) => (
              <Reveal key={tool} delay={(i % 8) * 0.03}>
                <span className="rounded-full border border-border bg-card px-5 py-2.5 text-sm text-foreground/80">
                  {tool}
                </span>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* FAQ */}
      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal>
              <SectionHeader eyebrow="FAQ" title="Good things to know" />
              <Button asChild variant="outline" className="mt-8 rounded-full border-foreground/20 bg-transparent hover:bg-foreground/5">
                <Link to="/contact">
                  Still have a question?
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </Reveal>
            <Reveal delay={0.1}>
              <FaqList items={faqs} />
            </Reveal>
          </div>
        </Container>
      </Section>

      <CtaBanner
        title="Systems thinking with practical execution."
        description="If you're looking for support that blends systems thinking with hands-on execution, I'd love to learn more about your business and the kind of operational support you need."
      />
    </>
  );
}
