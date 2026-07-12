import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { contactInfo, pageMetadata } from "@/content/site";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(pageMetadata.contact);

export default function ContactPage() {
  return (
    <>
      <JsonLd variant="contact" path="/contact" />
      <section className="section section-soft">
        <div className="container-shell max-w-4xl text-center">
          <p className="eyebrow">Contact</p>
          <h1 className="type-page-title mt-4">Book a call with Jesel Cura</h1>
          <p className="type-body-lg mt-5 text-charcoal/72">
            This call is for lean SaaS, Shopify, ecommerce, service, and operations teams that need clearer customer onboarding, support workflows, SOPs, CRM visibility, or recurring work systems.
          </p>
          <Link href={contactInfo.calendar} className="button button-primary mt-8">
            Book a call
          </Link>
          <p className="type-fine mx-auto mt-4 max-w-2xl font-semibold text-charcoal/62">
            We will spend 30 to 45 minutes mapping what is happening, where customer work is slipping, and the clearest next step. No pressure and no long-term commitment.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <aside className="surface p-6">
            <h2 className="type-subsection-title">What happens next</h2>
            <div className="type-card-body mt-6 grid gap-4 text-charcoal/72">
              <p><strong>Who it is for:</strong> Teams with customer-facing workflows that feel reactive, unclear, or too founder-dependent.</p>
              <p><strong>What we cover:</strong> Current tools, team capacity, recurring friction, missed handoffs, and the practical next step.</p>
              <p><strong>Response time:</strong> If you use the form, I usually reply within 1 to 2 business days.</p>
              <p><strong>Privacy:</strong> Share only what is safe to include. Client and workflow details can stay anonymized until we agree on scope.</p>
              <p><strong>Email:</strong> <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a></p>
              <p><strong>Book a call:</strong> <a href={contactInfo.calendar}>Schedule a 30-minute intro</a></p>
              <p><strong>LinkedIn:</strong> <a href={contactInfo.linkedin}>Connect with me</a></p>
              <p><strong>Location:</strong> {contactInfo.location}</p>
            </div>
          </aside>
          <form className="surface grid gap-5 p-6" action={`mailto:${contactInfo.email}`} method="post" encType="text/plain">
            <input type="text" name="company_hp" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 opacity-0" />
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="type-card-body grid gap-2 font-semibold">Full name<input name="name" required className="rounded-lg border border-[var(--border)] bg-cream px-4 py-3" /></label>
              <label className="type-card-body grid gap-2 font-semibold">Email address<input name="email" type="email" required className="rounded-lg border border-[var(--border)] bg-cream px-4 py-3" /></label>
              <label className="type-card-body grid gap-2 font-semibold">Company / business<input name="company" className="rounded-lg border border-[var(--border)] bg-cream px-4 py-3" /></label>
              <label className="type-card-body grid gap-2 font-semibold">Website<input name="website" className="rounded-lg border border-[var(--border)] bg-cream px-4 py-3" /></label>
              <label className="type-card-body grid gap-2 font-semibold">What do you need help with?<select name="topic" required className="rounded-lg border border-[var(--border)] bg-cream px-4 py-3"><option value="">Select a focus area</option><option>Operations Management</option><option>Customer Success & Client Experience</option><option>Process Improvement & SOPs</option><option>CRM, Reporting & Workflows</option><option>E-commerce Operations</option><option>Fractional / Ongoing Partnership</option></select></label>
              <label className="type-card-body grid gap-2 font-semibold">Engagement type<select name="budget" className="rounded-lg border border-[var(--border)] bg-cream px-4 py-3"><option value="">Select engagement type</option><option>Not sure yet</option><option>Project-based</option><option>Monthly retainer</option><option>Fractional partnership</option></select></label>
            </div>
            <label className="type-card-body grid gap-2 font-semibold">Message<span className="type-fine font-medium text-charcoal/64">Share the workflow, customer experience, or support issue you want to clean up.</span><textarea name="message" required rows={6} className="rounded-lg border border-[var(--border)] bg-cream px-4 py-3" /></label>
            <button type="submit" className="button button-primary w-full">Send Inquiry</button>
            <p className="type-fine text-center text-charcoal/60">Your details are only used to respond to your inquiry.</p>
          </form>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container-shell max-w-4xl">
          <h2 className="type-subsection-title">Before you write</h2>
          <p className="type-card-body mt-4 text-charcoal/72">You can also compare <Link href="/services" className="font-bold underline">services</Link> or read the <Link href="/faq" className="font-bold underline">FAQ</Link> before reaching out.</p>
        </div>
      </section>
    </>
  );
}
