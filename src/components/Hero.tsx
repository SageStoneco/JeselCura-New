import Image from "next/image";
import Link from "next/link";
import { brand } from "@/content/site";

export function Hero() {
  return (
    <section className="overflow-hidden border-b border-[var(--border)] bg-[linear-gradient(135deg,#f7f2e8_0%,#fffaf0_46%,#dfe5d8_100%)]">
      <div className="container-shell grid min-h-[calc(100vh-80px)] items-center gap-10 py-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="eyebrow">Fractional customer success consultant for SaaS and ecommerce operations</p>
          <h1 className="mt-5 max-w-4xl text-4xl leading-none text-charcoal sm:text-5xl md:text-7xl">
            Calmer customer operations for lean SaaS, Shopify, and ecommerce teams
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-charcoal/72">
            Jesel Cura helps teams untangle messy onboarding and support workflows, document practical SOPs, improve CRM visibility, and create customer success routines that make growth easier to manage.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="button button-primary">
              Book a Call
            </Link>
            <Link href="/services" className="button button-secondary">
              Compare Services
            </Link>
          </div>
          <div className="mt-7 flex flex-wrap gap-2 text-sm font-semibold text-charcoal/72">
            {["SOPs", "Support workflows", "CRM visibility", "Customer handoffs"].map((chip) => (
              <span key={chip} className="rounded-[999px] border border-[var(--border)] bg-cream/70 px-3 py-1.5">
                {chip}
              </span>
            ))}
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[520px]">
          <div className="surface overflow-hidden p-3">
            <Image
              src={brand.portrait}
              alt="Jesel Cura professional portrait"
              width={900}
              height={1125}
              priority
              className="aspect-[4/5] w-full rounded-lg object-cover object-center"
            />
          </div>
          <div className="surface absolute -bottom-5 left-4 max-w-[260px] p-4 text-sm font-semibold text-charcoal/76 sm:left-8">
            Practical, founder-aware customer success and operations support.
          </div>
        </div>
      </div>
    </section>
  );
}
