import Link from "next/link";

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
          <p className="eyebrow text-gold">Next step</p>
          <h2 className="mt-3 max-w-3xl text-4xl md:text-5xl">{title}</h2>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-ivory/74">{description}</p>
        </div>
        <Link href="/contact" className="button justify-self-start bg-ivory text-charcoal hover:bg-cream lg:justify-self-end">
          Book a Call
        </Link>
      </div>
    </section>
  );
}
