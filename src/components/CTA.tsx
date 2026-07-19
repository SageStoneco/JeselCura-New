import Link from "next/link";
import { Eyebrow } from "@/components/Eyebrow";

export function CTA({
  title = "Ready to make your customer operations easier to run?",
  description = "Book a call to discuss your onboarding, support workflows, SOPs, CRM visibility, and customer handoffs.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="section bg-charcoal text-ivory">
      <div className="container-shell grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <Eyebrow className="text-sand">Next step</Eyebrow>
          <h2 className="type-section-title-compact mt-3 max-w-3xl">{title}</h2>
          <p className="type-body-lg mt-5 max-w-2xl text-ivory/76">{description}</p>
        </div>
        <Link href="/contact" className="button justify-self-start bg-ivory px-7 text-charcoal shadow-[0_18px_48px_rgba(0,0,0,0.24)] hover:bg-cream lg:justify-self-end">
          Book a Call
        </Link>
      </div>
    </section>
  );
}
