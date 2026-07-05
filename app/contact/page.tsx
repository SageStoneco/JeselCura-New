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
          <h1 className="mt-4 text-5xl md:text-6xl">Contact Jesel Cura</h1>
          <p className="mt-5 text-lg leading-8 text-charcoal/70">
            Tell me what is happening with your onboarding, support workflows, SOPs, CRM processes, or retention operations. I will reply with the clearest next step.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <aside className="surface p-6">
            <h2 className="text-3xl">A few ways to reach me</h2>
            <div className="mt-6 grid gap-4 text-charcoal/72">
              <p><strong>Email:</strong> <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a></p>
              <p><strong>Book a call:</strong> <a href={contactInfo.calendar}>Schedule a 30-minute intro</a></p>
              <p><strong>LinkedIn:</strong> <a href={contactInfo.linkedin}>Connect with me</a></p>
              <p><strong>Location:</strong> {contactInfo.location}</p>
            </div>
          </aside>
          <form className="surface grid gap-5 p-6" action={`mailto:${contactInfo.email}`} method="post" encType="text/plain">
            <input type="text" name="company_hp" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 opacity-0" />
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 font-semibold">Full name<input name="name" required className="rounded-lg border border-[var(--border)] bg-cream px-4 py-3" placeholder="Your name" /></label>
              <label className="grid gap-2 font-semibold">Email address<input name="email" type="email" required className="rounded-lg border border-[var(--border)] bg-cream px-4 py-3" placeholder="you@company.com" /></label>
              <label className="grid gap-2 font-semibold">Company / business<input name="company" className="rounded-lg border border-[var(--border)] bg-cream px-4 py-3" placeholder="Company name" /></label>
              <label className="grid gap-2 font-semibold">Website<input name="website" className="rounded-lg border border-[var(--border)] bg-cream px-4 py-3" placeholder="https://" /></label>
              <label className="grid gap-2 font-semibold">What do you need help with?<select name="topic" required className="rounded-lg border border-[var(--border)] bg-cream px-4 py-3"><option value="">Select a focus area</option><option>Operations Management</option><option>Customer Success & Client Experience</option><option>Process Improvement & SOPs</option><option>CRM, Reporting & Workflows</option><option>E-commerce Operations</option><option>Fractional / Ongoing Partnership</option></select></label>
              <label className="grid gap-2 font-semibold">Engagement type<select name="budget" className="rounded-lg border border-[var(--border)] bg-cream px-4 py-3"><option value="">Select engagement type</option><option>Not sure yet</option><option>Project-based</option><option>Monthly retainer</option><option>Fractional partnership</option></select></label>
            </div>
            <label className="grid gap-2 font-semibold">Message<textarea name="message" required rows={6} className="rounded-lg border border-[var(--border)] bg-cream px-4 py-3" placeholder="Tell me a little about your business and where the friction is..." /></label>
            <button type="submit" className="button button-primary w-full">Send Inquiry</button>
            <p className="text-center text-xs text-charcoal/58">Your details are only used to respond to your inquiry.</p>
          </form>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container-shell max-w-4xl">
          <h2 className="text-3xl">Before you write</h2>
          <p className="mt-4 text-charcoal/70">You can also compare <Link href="/services" className="font-bold underline">services</Link> or read the <Link href="/faq" className="font-bold underline">FAQ</Link> before reaching out.</p>
        </div>
      </section>
    </>
  );
}
