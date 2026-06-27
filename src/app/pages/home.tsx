import { Link } from "react-router";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Workflow,
  HeartHandshake,
  ClipboardList,
  Database,
  Building2,
  ShoppingCart,
  Sparkles,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";
import { brand } from "../data/assets";
import {
  services,
  valueProps,
  outcomes,
  experience,
  process,
  industries,
  caseStudies,
  testimonials,
  faqs,
  blogPosts,
  trustStrip,
  seo,
} from "../data/site";
import { useSeo } from "../lib/seo";
import { Button } from "../components/ui/button";
import { Container, Section } from "../components/common/container";
import { Reveal } from "../components/common/reveal";
import { SectionHeader } from "../components/common/section-header";
import { ServiceCard } from "../components/cards/service-card";
import { CaseStudyCard } from "../components/cards/case-study-card";
import { BlogCard } from "../components/cards/blog-card";
import { TestimonialCarousel } from "../components/cards/testimonial-carousel";
import { ExperienceTimeline } from "../components/common/experience-timeline";
import { FaqList } from "../components/common/faq";
import { CtaBanner } from "../components/common/cta-banner";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const serviceIcons: Record<string, LucideIcon> = {
  "operations-management": Workflow,
  "customer-success": HeartHandshake,
  "process-improvement": ClipboardList,
  "crm-workflow-systems": Database,
  "real-estate-operations": Building2,
  "ecommerce-operations": ShoppingCart,
};

export function Home() {
  useSeo(seo.home);
  return (
    <>
      <Hero />
      <ValueSection />
      <ExpertiseSection />
      <ImpactSection />
      <ExperienceSection />
      <ProcessSection />
      <IndustriesSection />
      <CaseStudiesSection />
      <TestimonialsSection />
      <BlogSection />
      <FaqSection />
      <CtaBanner
        title="Need an operations partner who can bring clarity, structure, and follow-through to your business?"
        description="If you're looking for support across operations, customer experience, workflows, or process improvement, I'd love to learn more about your business and where I can help."
      />
    </>
  );
}

function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28">
      {/* soft background flourishes */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-[var(--sage-mist)] opacity-60 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[var(--stone)] opacity-40 blur-3xl"
      />
      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <motion.div {...fade(0)} className="mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-[var(--gold)]" />
              <span className="eyebrow text-[var(--gold)]">
                Shopify · Frontend Development · Customer Success
              </span>
            </motion.div>

            <motion.h1 {...fade(0.08)} className="text-balance">
              Shopify Developer, Frontend Developer, and Customer Success Specialist
            </motion.h1>

            <motion.p
              {...fade(0.18)}
              className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground"
            >
              I help eCommerce businesses build, optimize, and scale Shopify stores
              with conversion-minded frontend development and exceptional customer
              experiences. My work blends React, Next.js, Liquid, Shopify operations,
              and customer success systems so online stores can grow with clarity.
            </motion.p>

            <motion.div {...fade(0.28)} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="rounded-full px-7 transition-transform hover:-translate-y-0.5">
                <Link to="/contact">Book a Call</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-foreground/20 bg-transparent px-7 hover:bg-foreground/5"
              >
                <Link to="/experience">
                  Explore My Experience
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </motion.div>

            <motion.div {...fade(0.4)} className="mt-12 border-t border-border pt-7">
              <div className="grid gap-x-6 gap-y-2.5 text-sm text-foreground/75 sm:grid-cols-2">
                {trustStrip.map((t) => (
                  <span key={t} className="flex items-start gap-2">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* portrait + floating cards */}
          <motion.div
            initial={{ opacity: 0, scale: reduce ? 1 : 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <div className="relative overflow-hidden rounded-[2rem] border border-border bg-secondary shadow-[0_40px_90px_-40px_rgba(45,45,45,0.5)]">
              <ImageWithFallback
                src={brand.portraitProfessional}
                alt="Jesel Cura, Shopify Developer and Customer Success Specialist"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>

            <FloatingCard
              className="-left-4 top-10 md:-left-10"
              icon={TrendingUp}
              label="Shopify optimization"
              sub="Better stores, clearer flows"
              delay={0.6}
              reduce={reduce}
            />
            <FloatingCard
              className="-right-3 bottom-24 md:-right-8"
              icon={HeartHandshake}
              label="Customer success"
              sub="Retention by design"
              delay={0.8}
              reduce={reduce}
            />
            <FloatingCard
              className="bottom-4 left-8 md:left-4"
              icon={Sparkles}
              label="Frontend systems"
              sub="React, Next.js & Liquid"
              delay={1}
              reduce={reduce}
            />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

function FloatingCard({
  className,
  icon: Icon,
  label,
  sub,
  delay,
  reduce,
}: {
  className?: string;
  icon: LucideIcon;
  label: string;
  sub: string;
  delay: number;
  reduce: boolean | null;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: reduce ? 0 : 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      className={`absolute flex items-center gap-3 rounded-2xl border border-border bg-[var(--background)]/90 px-4 py-3 shadow-lg backdrop-blur ${className}`}
    >
      <span className="flex size-9 items-center justify-center rounded-xl bg-[var(--secondary)] text-[var(--accent)]">
        <Icon className="size-4" />
      </span>
      <div>
        <div className="text-sm font-medium leading-tight text-foreground">{label}</div>
        <div className="text-xs text-muted-foreground">{sub}</div>
      </div>
    </motion.div>
  );
}

function ValueSection() {
  return (
    <Section className="bg-[#efeadf]">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <SectionHeader
              eyebrow="About"
              title="Helping eCommerce Businesses Improve Shopify Stores and Customer Experience"
              description="I bring together Shopify development, frontend implementation, eCommerce operations, and customer success experience to help growing stores improve usability, conversion paths, support workflows, and scalable systems without losing the personal customer experience that builds loyalty."
            />
            <Button asChild variant="outline" className="mt-8 rounded-full border-foreground/20 bg-transparent hover:bg-foreground/5">
              <Link to="/expertise">
                See how I can help
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2">
            {valueProps.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-border bg-card p-6">
                  <div className="mb-3 font-serif text-3xl text-[var(--accent)]">
                    0{i + 1}
                  </div>
                  <h3 className="text-foreground">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

function ExpertiseSection() {
  return (
    <Section>
      <Container>
        <Reveal>
          <SectionHeader
            align="center"
            eyebrow="Skills"
            title="Shopify, Frontend Development, and Customer Success Skills"
            description="Strategic thinking paired with hands-on execution across Shopify, Liquid, React, Next.js, eCommerce operations, and customer success workflows."
          />
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.slug} delay={(i % 3) * 0.08}>
              <ServiceCard service={service} icon={serviceIcons[service.slug]} />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

function ImpactSection() {
  return (
    <Section className="bg-[var(--primary)] text-[var(--primary-foreground)]">
      <Container>
        <Reveal>
          <SectionHeader
            align="center"
            eyebrow="Operational impact"
            title={<span className="text-[var(--primary-foreground)]">What Better Shopify and eCommerce Operations Can Make Possible</span>}
            description={
              <span className="text-[var(--primary-foreground)]/70">
                My work is centered on creating more clarity, consistency, and operational confidence. Every eCommerce business is different, but the outcomes I focus on are often the same: stronger Shopify workflows, clearer frontend experiences, smoother customer journeys, and systems that make growth easier to manage.
              </span>
            }
          />
        </Reveal>
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-[var(--primary-foreground)]/10 bg-[var(--primary-foreground)]/10 sm:grid-cols-2 lg:grid-cols-3">
          {outcomes.map((o, i) => (
            <Reveal key={o.title} delay={(i % 3) * 0.06}>
              <div className="h-full bg-[var(--primary)] p-8">
                <Users className="mb-4 size-5 text-[var(--accent)]" />
                <h3 className="text-[var(--primary-foreground)]">{o.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--primary-foreground)]/65">{o.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

function ExperienceSection() {
  return (
    <Section>
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <SectionHeader
                eyebrow="Experience"
                title="Experience Across Shopify, Frontend, eCommerce, and Customer Success"
                description="Over the past 8+ years, I've worked across eCommerce operations, customer support, service businesses, SaaS environments, and remote teams — combining Shopify-aware execution, frontend collaboration, systems thinking, and customer success leadership."
              />
              <Button asChild variant="outline" className="mt-8 rounded-full border-foreground/20 bg-transparent hover:bg-foreground/5">
                <Link to="/experience">
                  View full experience
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </Reveal>
          </div>
          <ExperienceTimeline items={experience.slice(0, 4)} />
        </div>
      </Container>
    </Section>
  );
}

function ProcessSection() {
  return (
    <Section className="bg-[#efeadf]">
      <Container>
        <Reveal>
          <SectionHeader
            align="center"
            eyebrow="How I work"
            title="A Practical Approach to Better Shopify and Customer Experiences"
            description="Enough structure to improve Shopify storefronts, support workflows, and customer journeys while staying flexible around how your eCommerce business actually runs."
          />
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {process.map((step, i) => (
            <Reveal key={step.number} delay={i * 0.1}>
              <div className="group relative h-full rounded-2xl border border-border bg-card p-7">
                <div className="font-serif text-5xl text-[var(--stone)] transition-colors duration-300 group-hover:text-[var(--accent)]">
                  {step.number}
                </div>
                <h3 className="mt-4 text-foreground">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

function IndustriesSection() {
  return (
    <Section>
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Industries"
            title="Built Across eCommerce, Frontend, and Service Environments"
            description="My experience spans Shopify and eCommerce operations, customer success, service teams, and frontend delivery environments, which lets me adapt quickly while bringing a structured approach to execution and improvement."
          />
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {industries.map((ind, i) => (
            <Reveal key={ind.title} delay={i * 0.06}>
              <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-[var(--accent)]/40">
                <h3 className="text-pretty text-foreground">{ind.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{ind.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

function CaseStudiesSection() {
  return (
    <Section className="bg-[#efeadf]">
      <Container>
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Projects"
              title="eCommerce Projects and Operational Improvements"
              description="A look at the kinds of Shopify, customer experience, and operational challenges I help businesses work through."
            />
            <Button asChild variant="outline" className="rounded-full border-foreground/20 bg-transparent hover:bg-foreground/5">
              <Link to="/experience">
                All case studies
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {caseStudies.slice(0, 4).map((study, i) => (
            <Reveal key={study.slug} delay={(i % 2) * 0.08}>
              <CaseStudyCard study={study} />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

function TestimonialsSection() {
  return (
    <Section>
      <Container>
        <Reveal>
          <SectionHeader align="center" eyebrow="Social proof" title="What working together feels like" />
        </Reveal>
        <div className="mt-14">
          <TestimonialCarousel items={testimonials} />
        </div>
      </Container>
    </Section>
  );
}

function BlogSection() {
  return (
    <Section className="bg-[#efeadf]">
      <Container>
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Insights"
              title="Insights on Shopify, eCommerce, Customer Success & Scalable Systems"
              description="I share practical insights on Shopify operations, eCommerce customer experience, frontend workflows, React and Next.js collaboration, SOPs, and the systems that help growing teams operate more effectively."
            />
            <Button asChild variant="outline" className="rounded-full border-foreground/20 bg-transparent hover:bg-foreground/5">
              <Link to="/blog">
                View All Articles
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {blogPosts.slice(0, 3).map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.08}>
              <BlogCard post={post} />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

function FaqSection() {
  return (
    <Section>
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <SectionHeader
              eyebrow="Contact"
              title="Frequently Asked Questions Before We Connect"
              description="A few of the things founders and teams ask before we start working together."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <FaqList items={faqs} />
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
