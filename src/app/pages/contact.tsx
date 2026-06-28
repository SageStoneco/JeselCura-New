import { Link } from "react-router";
import { Mail, MapPin, CalendarClock, Linkedin, ArrowRight } from "lucide-react";
import { contactInfo } from "../data/assets";
import { faqs, seo } from "../data/site";
import { useSeo } from "../lib/seo";
import { JsonLd } from "../components/common/json-ld";
import { Container, Section } from "../components/common/container";
import { PageHero } from "../components/common/page-hero";
import { Reveal } from "../components/common/reveal";
import { ContactForm } from "../components/common/contact-form";
import { FaqList } from "../components/common/faq";

export function Contact() {
  useSeo(seo.contact);
  return (
    <>
      <JsonLd variant="contact" />
      <PageHero
        eyebrow="Contact"
        title="Contact Jesel Cura About Customer Success & Operations Support"
        description="If you're looking for support across operations, customer success, workflow improvement, SOPs, reporting, or day-to-day execution, I'd love to hear more about your business and where things stand today. Whether you need a strategic operational partner, hands-on support, or help improving the systems behind the scenes, feel free to reach out."
      />

      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
            {/* details */}
            <div>
              <Reveal>
                <h2 className="text-[1.75rem]">A few ways to reach me</h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  Prefer to talk it through live? Book a call. Prefer to write it
                  out? Use the form — it comes straight to me.
                </p>
              </Reveal>

              <div className="mt-8 space-y-4">
                <ContactRow icon={Mail} label="Email" value={contactInfo.email} href={`mailto:${contactInfo.email}`} />
                <ContactRow icon={CalendarClock} label="Book a call" value="Schedule a 30-minute intro" href={contactInfo.calendar} />
                <ContactRow icon={Linkedin} label="LinkedIn" value="Connect with me" href={contactInfo.linkedin} />
                <ContactRow icon={MapPin} label="Location" value={contactInfo.location} />
              </div>

              <div className="mt-10 rounded-2xl border border-border bg-[#efeadf] p-6">
                <p className="eyebrow text-[var(--gold)]">What happens next</p>
                <ol className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
                  <li className="flex gap-3">
                    <span className="font-serif text-[var(--accent)]">1.</span>
                    I read your message and reply within one to two business days.
                  </li>
                  <li className="flex gap-3">
                    <span className="font-serif text-[var(--accent)]">2.</span>
                    We hop on a short call to talk through your operations.
                  </li>
                  <li className="flex gap-3">
                    <span className="font-serif text-[var(--accent)]">3.</span>
                    I suggest the engagement that actually fits your needs.
                  </li>
                </ol>
              </div>
            </div>

            {/* form */}
            <Reveal delay={0.1}>
              <ContactForm />
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section className="bg-[#efeadf] pt-0">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal>
              <h2>Before you write</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                A few common questions — you might find your answer here.
              </p>
              <Link
                to="/services"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-[var(--accent)]"
              >
                See all services
                <ArrowRight className="size-4" />
              </Link>
              <Link
                to="/faq"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-[var(--accent)]"
              >
                Read the FAQ
                <ArrowRight className="size-4" />
              </Link>
            </Reveal>
            <Reveal delay={0.1}>
              <FaqList items={faqs.slice(0, 5)} />
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-[var(--accent)]/40">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[var(--secondary)] text-[var(--accent)]">
        <Icon className="size-5" />
      </span>
      <div>
        <div className="text-xs uppercase tracking-wide text-muted-foreground">{label}</div>
        <div className="text-foreground">{value}</div>
      </div>
    </div>
  );
  return href ? (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
      {inner}
    </a>
  ) : (
    inner
  );
}
