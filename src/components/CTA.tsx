import Link from "next/link";
import { BookCall } from "@/components/BookCall";
import { Eyebrow } from "@/components/Eyebrow";
import { SignalRing } from "@/components/SignalRing";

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
      <div className="container-shell grid gap-8 lg:grid-cols-[1fr_auto_auto] lg:items-center lg:gap-12">
        <div>
          <Eyebrow className="text-gold">Next step</Eyebrow>
          <h2 className="type-section-title-compact mt-3 max-w-3xl">{title}</h2>
          <p className="type-body-lg mt-5 max-w-2xl text-lavender">{description}</p>
          {/* A lower-commitment path for visitors not ready to talk yet. */}
          <p className="type-card-body mt-4 text-lavender">
            Not ready for a call?{" "}
            <Link href="/health-check" className="font-semibold text-cloud underline decoration-coral decoration-2 underline-offset-4 hover:text-gold">
              Take the 3-minute Ops Health Check
            </Link>
          </p>
        </div>
        <BookCall location={location} variant="invert" className="justify-self-start px-7 lg:justify-self-end" />
        {/* The Signal Ring draws itself, arc by arc, as the closing band scrolls in. */}
        <SignalRing className="ring-on-view hidden h-44 w-44 rotate-[-20deg] lg:block xl:h-52 xl:w-52" />
      </div>
    </section>
  );
}
