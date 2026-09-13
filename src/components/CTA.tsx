import { BookCall } from "@/components/BookCall";
import { Eyebrow } from "@/components/Eyebrow";

export function CTA({
  title = "Ready to make your customer operations easier to run?",
  description = "Book a call to discuss your onboarding, support workflows, SOPs, CRM visibility, and customer handoffs.",
  location = "closing-band",
}: {
  title?: string;
  description?: string;
  location?: string;
}) {
  return (
    <section className="on-plum section bg-plum text-cloud">
      <div className="container-shell grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <Eyebrow className="text-gold">Next step</Eyebrow>
          <h2 className="type-section-title-compact mt-3 max-w-3xl">{title}</h2>
          <p className="type-body-lg mt-5 max-w-2xl text-lavender">{description}</p>
        </div>
        <BookCall location={location} variant="invert" className="justify-self-start px-7 lg:justify-self-end" />
      </div>
    </section>
  );
}
