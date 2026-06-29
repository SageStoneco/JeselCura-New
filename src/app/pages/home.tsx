import { Link } from "react-router";
import { ArrowRight, CheckCircle2, ClipboardList, HeartHandshake, SearchCheck, Workflow } from "lucide-react";
import { faqs, outcomes, process, seo, trustStrip } from "../data/site";
import { useSeo } from "../lib/seo";
import { Button } from "../components/ui/button";
import { Container, Section } from "../components/common/container";
import { Reveal } from "../components/common/reveal";
import { SectionHeader } from "../components/common/section-header";
import { CtaBanner } from "../components/common/cta-banner";
import { JsonLd } from "../components/common/json-ld";
import { FaqList } from "../components/common/faq";

const whoIHelp = [
  "SaaS founders and operators",
  "Customer success and support teams",
  "Shopify and e-commerce brands",
  "Lean teams that need operational support but are not ready for a full-time hire",
];

const problems = [
  "Inconsistent customer onboarding",
  "Repetitive support questions",
  "Missing or outdated SOPs",
  "Messy handoffs between sales, support, and operations",
  "Slow response times",
  "No clear retention or customer health workflow",
];

const serviceCards = [
  {
    title: "Operations Audit",
    href: "/operations-audit",
    icon: SearchCheck,
    body: "Find the onboarding, support, SOP, and handoff bottlenecks that are slowing the team down, then leave with a prioritized action plan.",
  },
  {
    title: "Shopify Ecommerce Operations Support",
    href: "/shopify-ecommerce-operations-support",
    icon: Workflow,
    body: "Clean up ecommerce support workflows, order issue processes, Shopify SOPs, and post-purchase customer communication.",
  },
  {
    title: "Fractional CS & Operations Partner",
    href: "/fractional-customer-success-consultant",
    icon: HeartHandshake,
    body: "Get ongoing customer success and operations support without hiring full-time, with weekly execution and practical follow-through.",
  },
  {
    title: "Customer Success Operations Consulting",
    href: "/customer-success-operations-consultant",
    icon: ClipboardList,
    body: "Improve CS workflows, documentation, lifecycle touchpoints, reporting visibility, and customer handoffs so recurring work is easier to run.",
  },
];

const fitItems = [
  "Your onboarding process feels inconsistent",
  "Your support team repeats the same answers manually",
  "Your SOPs are outdated, scattered, or missing",
  "Customer handoffs depend too much on memory",
  "You need operational support but are not ready for a full-time hire",
];

export function Home() {
  useSeo(seo.home);
  return (
    <>
      <JsonLd variant="home" />
      <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <p className="eyebrow text-[var(--gold)]">Fractional customer success · Support operations · SOPs</p>
            <h1 className="mt-5 text-balance">Fractional Customer Success & Operations for SaaS & Ecommerce Teams</h1>
            <p className="mx-auto mt-6 max-w-3xl text-pretty text-lg leading-relaxed text-muted-foreground">
              Jesel helps lean SaaS and e-commerce teams clean up onboarding, support workflows, SOPs, customer handoffs, and retention operations so founders and teams can scale with less chaos.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" className="rounded-full px-7"><Link to="/contact">book a discovery call</Link></Button>
              <Button asChild size="lg" variant="outline" className="rounded-full border-foreground/20 bg-transparent px-7"><Link to="/services">customer success and operations services<ArrowRight className="size-4" /></Link></Button>
            </div>
            <div className="mt-12 grid gap-3 border-t border-border pt-7 text-left text-sm text-foreground/75 sm:grid-cols-2 lg:grid-cols-3">
              {trustStrip.map((item) => <span key={item} className="flex gap-2"><CheckCircle2 className="mt-0.5 size-4 text-[var(--accent)]" />{item}</span>)}
            </div>
          </div>
        </Container>
      </section>

      <Section className="bg-[#efeadf]"><Container><Reveal><SectionHeader align="center" eyebrow="Who I help" title="Built for lean teams that need clearer customer operations" /></Reveal><div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{whoIHelp.map((item)=><div key={item} className="rounded-2xl border border-border bg-card p-6"><h3 className="text-lg">{item}</h3></div>)}</div></Container></Section>

      <Section><Container><Reveal><SectionHeader eyebrow="Problems I solve" title="Operational friction that affects customers and teams" description="Most customer experience problems are process problems underneath. I help make the recurring work clearer, easier to hand off, and easier to improve." /></Reveal><div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{problems.map((item)=><div key={item} className="flex gap-3 rounded-2xl border border-border bg-card p-5"><ClipboardList className="mt-1 size-5 shrink-0 text-[var(--accent)]"/><span>{item}</span></div>)}</div></Container></Section>

      <Section className="bg-[#efeadf]"><Container><Reveal><SectionHeader align="center" eyebrow="How I help" title="Focused services for onboarding, support workflows, SOPs, and retention operations" /></Reveal><div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">{serviceCards.map(({title,href,icon:Icon,body})=><Reveal key={title}><Link to={href} className="block h-full rounded-2xl border border-border bg-card p-7 transition hover:-translate-y-1 hover:border-[var(--accent)]/40"><Icon className="size-8 text-[var(--accent)]"/><h3 className="mt-5">{title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{body}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-medium">Explore {title.toLowerCase()} <ArrowRight className="size-4" /></span></Link></Reveal>)}</div><p className="mt-8 text-center text-sm text-muted-foreground">Need a diagnostic first? Start with a <Link to="/operations-audit" className="font-medium text-foreground underline underline-offset-4">customer success operations audit</Link>, compare <Link to="/services" className="font-medium text-foreground underline underline-offset-4">SOP and CRM workflow support services</Link>, explore <Link to="/fractional-customer-success-consultant" className="font-medium text-foreground underline underline-offset-4">fractional customer success consulting</Link>, review <Link to="/customer-success-operations-consultant" className="font-medium text-foreground underline underline-offset-4">customer success operations consulting</Link>, get <Link to="/shopify-ecommerce-operations-support" className="font-medium text-foreground underline underline-offset-4">Shopify ecommerce operations support</Link>, or read <Link to="/case-studies" className="font-medium text-foreground underline underline-offset-4">customer success and operations case studies</Link>.</p></Container></Section>

      <Section><Container><div className="rounded-3xl border border-border bg-card p-8 md:p-10"><SectionHeader eyebrow="You may be a fit if" title="You need practical customer operations support, not another vague strategy deck" /><div className="mt-8 grid gap-3 md:grid-cols-2">{fitItems.map((item)=><p key={item} className="flex gap-2 text-sm text-muted-foreground"><CheckCircle2 className="mt-0.5 size-4 text-[var(--accent)]" />{item}</p>)}</div><p className="mt-6 text-sm text-muted-foreground">Want examples before reaching out? View the <Link to="/case-studies" className="font-medium text-foreground underline underline-offset-4">customer success and operations case studies</Link>.</p></div></Container></Section>


      <Section><Container><Reveal><SectionHeader eyebrow="Outcomes" title="Cleaner customer operations that founders and lean teams can maintain" description="The work is designed to reduce recurring friction while making onboarding, support, CRM follow-up, and retention operations easier to see and improve." /></Reveal><div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{outcomes.slice(0, 6).map((outcome)=><article key={outcome.title} className="rounded-2xl border border-border bg-card p-6"><h3 className="text-lg">{outcome.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{outcome.body}</p></article>)}</div></Container></Section>

      <Section className="bg-[#efeadf]"><Container><Reveal><SectionHeader align="center" eyebrow="Engagement model" title="A practical process for audits, optimization sprints, and fractional support" /></Reveal><div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{process.map((step)=><article key={step.number} className="rounded-2xl border border-border bg-card p-6"><p className="font-serif text-3xl text-[var(--accent)]">{step.number}</p><h3 className="mt-4 text-lg">{step.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.body}</p></article>)}</div></Container></Section>

      <Section><Container className="max-w-4xl"><Reveal><SectionHeader eyebrow="FAQ" title="Questions about fractional customer success and operations support" description="Short answers for SaaS founders, Shopify teams, ecommerce operators, and customer success teams considering outside operations support." /></Reveal><div className="mt-8"><FaqList items={faqs.slice(0, 6)} /></div><p className="mt-8 text-sm text-muted-foreground">Have a more specific workflow question? Visit the <Link to="/faq" className="font-medium text-foreground underline underline-offset-4">customer success consulting FAQ</Link> or <Link to="/contact" className="font-medium text-foreground underline underline-offset-4">book a discovery call</Link>.</p></Container></Section>

      <CtaBanner title="Ready to make your customer operations easier to run?" description="Book a discovery call to discuss your onboarding, support workflows, SOPs, and operations needs." />
    </>
  );
}
