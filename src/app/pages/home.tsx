import { Link } from "react-router";
import { ArrowRight, CheckCircle2, ClipboardList, HeartHandshake, SearchCheck, ShieldCheck, Sparkles, Workflow } from "lucide-react";
import { blogPosts, faqs, outcomes, process, seo, trustStrip } from "../data/site";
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
  "Messy onboarding and support workflows make customers repeat themselves and slow the team down.",
  "Support answers, SOPs, and CRM updates vary by person, channel, or urgency level.",
  "Customer handoffs between sales, onboarding, support, and operations lose context.",
  "Founders and lean teams stay trapped in follow-up work that should be documented and delegated.",
  "Shopify order issues, post-purchase questions, and escalations are handled reactively.",
  "Retention touchpoints happen only when someone remembers instead of through a clear operating rhythm.",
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

const seoPlan = [
  { label: "Primary keyword", value: "fractional customer success consultant" },
  { label: "Secondary keywords", value: "customer success operations consultant, Shopify operations support, SaaS and ecommerce operations" },
  { label: "Search intent", value: "Hire practical customer success and operations help for onboarding, support, SOPs, CRM workflows, and retention." },
  { label: "CTA goal", value: "Move qualified visitors to a discovery call while offering service and resource paths for lower-intent readers." },
];

const featuredResources = blogPosts.slice(0, 3);

export function Home() {
  useSeo(seo.home);
  return (
    <>
      <JsonLd variant="home" />
      <section className="relative overflow-hidden border-b border-border bg-[radial-gradient(circle_at_top_left,rgba(176,141,87,0.16),transparent_34%),linear-gradient(135deg,#f8f4ec_0%,#efe7da_55%,#dde2d6_100%)] pt-10 pb-16 md:pt-16 md:pb-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p className="eyebrow text-[var(--gold)]">Fractional customer success consultant for SaaS and ecommerce operations</p>
              <h1 className="mt-5 max-w-4xl text-balance">Calmer customer operations for lean SaaS, Shopify, and ecommerce teams</h1>
              <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
                Jesel Cura helps teams untangle messy onboarding and support workflows, document practical SOPs, improve CRM visibility, and create customer success routines that make growth easier to manage.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="rounded-full px-7"><Link to="/contact">Book a discovery call</Link></Button>
                <Button asChild size="lg" variant="outline" className="rounded-full border-foreground/20 bg-white/25 px-7"><Link to="/services">Explore services<ArrowRight className="size-4" /></Link></Button>
              </div>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-foreground/70">
                Best fit for founders, operators, CS leaders, and Shopify teams that need senior operational support without another generic strategy deck.
              </p>
            </div>
            <aside className="rounded-[2rem] border border-white/60 bg-card/85 p-6 shadow-2xl shadow-foreground/10 backdrop-blur md:p-8" aria-label="Homepage SEO and engagement strategy">
              <div className="flex items-center gap-3 border-b border-border pb-5">
                <div className="flex size-11 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-foreground)]"><Sparkles className="size-5" /></div>
                <div><p className="eyebrow text-[var(--gold)]">Positioning</p><h2 className="text-2xl">Premium operations partner</h2></div>
              </div>
              <dl className="mt-6 space-y-5">
                {seoPlan.map((item) => <div key={item.label}><dt className="text-xs font-semibold uppercase tracking-[0.16em] text-foreground/55">{item.label}</dt><dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.value}</dd></div>)}
              </dl>
            </aside>
          </div>
          <div className="mt-12 grid gap-3 border-t border-border pt-7 text-sm text-foreground/75 sm:grid-cols-2 lg:grid-cols-5">
            {trustStrip.map((item) => <span key={item} className="flex gap-2"><ShieldCheck className="mt-0.5 size-4 shrink-0 text-[var(--accent)]" />{item}</span>)}
          </div>
        </Container>
      </section>
      <Section className="bg-[#efeadf]"><Container><Reveal><SectionHeader align="center" eyebrow="Who I help" title="Who I Help" /></Reveal><div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{whoIHelp.map((item)=><div key={item} className="rounded-2xl border border-border bg-card p-6"><h3 className="text-lg">{item}</h3></div>)}</div></Container></Section>

      <Section><Container><Reveal><SectionHeader eyebrow="Problems I solve" title="Customer Success Consulting for SaaS Founders" description="Most customer experience problems are process problems underneath. I help make the recurring work clearer, easier to hand off, and easier to improve." /></Reveal><div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{problems.map((item)=><div key={item} className="flex gap-3 rounded-2xl border border-border bg-card p-5"><ClipboardList className="mt-1 size-5 shrink-0 text-[var(--accent)]"/><span>{item}</span></div>)}</div></Container></Section>

      <Section className="bg-[#efeadf]"><Container><Reveal><SectionHeader align="center" eyebrow="How I help" title="Shopify & Ecommerce Operations Support" /></Reveal><div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">{serviceCards.map(({title,href,icon:Icon,body})=><Reveal key={title}><Link to={href} className="block h-full rounded-2xl border border-border bg-card p-7 transition hover:-translate-y-1 hover:border-[var(--accent)]/40"><Icon className="size-8 text-[var(--accent)]"/><h3 className="mt-5">{title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{body}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-medium">Explore {title.toLowerCase()} <ArrowRight className="size-4" /></span></Link></Reveal>)}</div><p className="mt-8 text-center text-sm text-muted-foreground">Need a diagnostic first? Start with a <Link to="/operations-audit" className="font-medium text-foreground underline underline-offset-4">customer success operations audit</Link>, compare <Link to="/services" className="font-medium text-foreground underline underline-offset-4">SOP and CRM workflow support services</Link>, explore <Link to="/fractional-customer-success-consultant" className="font-medium text-foreground underline underline-offset-4">fractional customer success consulting</Link>, review <Link to="/customer-success-operations-consultant" className="font-medium text-foreground underline underline-offset-4">customer success operations consulting</Link>, get <Link to="/shopify-ecommerce-operations-support" className="font-medium text-foreground underline underline-offset-4">Shopify ecommerce operations support</Link>, or read <Link to="/case-studies" className="font-medium text-foreground underline underline-offset-4">customer success and operations case studies</Link>.</p></Container></Section>

      <Section><Container><div className="rounded-3xl border border-border bg-card p-8 md:p-10"><SectionHeader eyebrow="You may be a fit if" title="You need practical customer operations support, not another vague strategy deck" /><div className="mt-8 grid gap-3 md:grid-cols-2">{fitItems.map((item)=><p key={item} className="flex gap-2 text-sm text-muted-foreground"><CheckCircle2 className="mt-0.5 size-4 text-[var(--accent)]" />{item}</p>)}</div><p className="mt-6 text-sm text-muted-foreground">Want examples before reaching out? View the <Link to="/case-studies" className="font-medium text-foreground underline underline-offset-4">customer success and operations case studies</Link>.</p></div></Container></Section>


      <Section><Container><Reveal><SectionHeader eyebrow="Outcomes" title="Results & Case Studies" description="The work is designed to reduce recurring friction while making onboarding, support, CRM follow-up, and retention operations easier to see and improve." /></Reveal><div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{outcomes.slice(0, 6).map((outcome)=><article key={outcome.title} className="rounded-2xl border border-border bg-card p-6"><h3 className="text-lg">{outcome.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{outcome.body}</p></article>)}</div></Container></Section>

      <Section className="bg-[#efeadf]"><Container><Reveal><SectionHeader align="center" eyebrow="Engagement model" title="How We Work Together" /></Reveal><div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{process.map((step)=><article key={step.number} className="rounded-2xl border border-border bg-card p-6"><p className="font-serif text-3xl text-[var(--accent)]">{step.number}</p><h3 className="mt-4 text-lg">{step.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.body}</p></article>)}</div></Container></Section>

      <Section className="bg-[#efeadf]"><Container><Reveal><SectionHeader align="center" eyebrow="Resources" title="Featured customer success and operations resources" description="Internal content supports SEO depth while giving lower-intent visitors useful next steps before they book a call." /></Reveal><div className="mt-10 grid gap-6 md:grid-cols-3">{featuredResources.map((post)=><Link key={post.slug} to={`/blog/${post.slug}`} className="group rounded-2xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:border-[var(--accent)]/40"><p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--gold)]">{post.category}</p><h3 className="mt-3 text-xl group-hover:text-[var(--accent)]">{post.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-medium">Read resource <ArrowRight className="size-4" /></span></Link>)}</div></Container></Section>

      <Section><Container className="max-w-4xl"><Reveal><SectionHeader eyebrow="FAQ" title="Questions about fractional customer success and operations support" description="Short answers for SaaS founders, Shopify teams, ecommerce operators, and customer success teams considering outside operations support." /></Reveal><div className="mt-8"><FaqList items={faqs.slice(0, 6)} /></div><p className="mt-8 text-sm text-muted-foreground">Have a more specific workflow question? Visit the <Link to="/faq" className="font-medium text-foreground underline underline-offset-4">customer success consulting FAQ</Link> or <Link to="/contact" className="font-medium text-foreground underline underline-offset-4">book a discovery call</Link>.</p></Container></Section>

      <CtaBanner title="Ready to make your customer operations easier to run?" description="Book a discovery call to discuss your onboarding, support workflows, SOPs, and operations needs." />
    </>
  );
}
