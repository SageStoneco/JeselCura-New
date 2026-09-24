import Image from "next/image";
import Link from "next/link";
import { BookCall } from "@/components/BookCall";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { TestimonialPair } from "@/components/Testimonials";
import { bookingCta, brand, contactInfo, pageMetadata } from "@/content/site";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(pageMetadata.contact);

export default function ContactPage() {
  return (
    <>
      <JsonLd variant="contact" path="/contact" />
      <section className="section section-soft">
        <div className="container-shell grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
          <p className="eyebrow">Contact</p>
          <h1 className="type-page-title mt-4">Book a call with Jesel Cura</h1>
          <p className="type-body-lg mt-5 text-muted">
            This call is for lean SaaS, Shopify, ecommerce, service, and operations teams that need clearer customer onboarding, support workflows, SOPs, CRM visibility, or recurring work systems.
          </p>
          <div className="mt-8 flex">
            <BookCall location="contact-hero" />
          </div>
          <p className="type-fine mt-4 max-w-2xl font-semibold text-muted">{bookingCta.note}</p>
          </div>
          <div className="surface mx-auto w-full max-w-[400px] overflow-hidden p-3">
            <Image
              src={brand.portraits.whiteboard.src}
              alt={brand.portraits.whiteboard.alt}
              width={brand.portraits.whiteboard.width}
              height={brand.portraits.whiteboard.height}
              priority
              sizes="(min-width: 1024px) 400px, 92vw"
              className="hero-photo aspect-[4/5] w-full rounded-[10px] object-cover object-[50%_30%]"
            />
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container-shell grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <aside className="surface h-fit min-w-0 p-6">
            <h2 className="type-subsection-title">What happens next</h2>
            <div className="type-card-body mt-6 grid gap-4 text-muted">
              <p><strong className="text-plum">Who it is for:</strong> Teams with customer-facing workflows that feel reactive, unclear, or too founder-dependent.</p>
              <p><strong className="text-plum">What we cover:</strong> Current tools, team capacity, recurring friction, missed handoffs, and the practical next step.</p>
              <p><strong className="text-plum">Response time:</strong> If you use the form, I usually reply within 1 to 2 business days.</p>
              <p><strong className="text-plum">Privacy:</strong> Share only what is safe to include. Client and workflow details can stay anonymized until we agree on scope.</p>
              <p><strong className="text-plum">Email:</strong> <a href={`mailto:${contactInfo.email}`} className="prose-link">{contactInfo.email}</a></p>
              <p><strong className="text-plum">LinkedIn:</strong> <a href={contactInfo.linkedin} className="prose-link">Connect with me</a></p>
              <p><strong className="text-plum">Location:</strong> {contactInfo.location}</p>
            </div>
            <h2 className="type-card-title mt-8">What clients say</h2>
            <div className="mt-4">
              <TestimonialPair />
            </div>
          </aside>
          <div className="grid min-w-0 grid-cols-1 content-start gap-4">
            <h2 className="type-subsection-title">Or send a message</h2>
            <ContactForm email={contactInfo.email} />
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container-shell max-w-4xl">
          <h2 className="type-subsection-title">Before you write</h2>
          <p className="type-card-body mt-4 text-muted">
            You can also compare <Link href="/services" className="prose-link">services</Link> or read the <Link href="/faq" className="prose-link">FAQ</Link> before reaching out.
          </p>
        </div>
      </section>
    </>
  );
}
