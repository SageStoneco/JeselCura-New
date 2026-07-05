import Image from "next/image";
import Link from "next/link";
import { brand } from "@/content/site";

export function Hero() {
  return (
    <section className="overflow-hidden border-b border-[var(--border)] bg-[linear-gradient(135deg,#f7f2e8_0%,#fffaf0_48%,#dfe5d8_100%)]">
      <div className="container-shell grid min-h-[calc(100dvh-64px)] items-center gap-9 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:py-12">
        <div className="min-w-0">
          <p className="eyebrow max-w-full break-words leading-6 sm:max-w-2xl">
            Fractional customer success consultant for SaaS and ecommerce operations
          </p>
          <h1 className="mt-5 max-w-full break-words text-[clamp(2.35rem,10vw,5rem)] leading-[1.02] text-charcoal sm:max-w-4xl">
            Calmer customer operations for lean SaaS, Shopify, and ecommerce teams
          </h1>
          <p className="mt-6 max-w-full break-words text-base leading-7 text-charcoal/74 md:max-w-2xl md:text-lg md:leading-8">
            Clean up onboarding, support workflows, SOPs, CRM visibility, and customer handoffs before growth gets harder to manage.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link href="/contact" className="button button-primary">
              Book a Call
            </Link>
            <Link href="/services" className="button button-secondary">
              Compare Services
            </Link>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[500px]">
          <div className="surface overflow-hidden p-3 shadow-[0_34px_100px_rgba(41,43,37,0.16)]">
            <Image
              src={brand.portrait}
              alt="Jesel Cura professional portrait"
              width={900}
              height={1125}
              priority
              className="aspect-[4/5] w-full rounded-[12px] object-cover object-[50%_34%]"
            />
          </div>
          <div className="surface absolute -bottom-5 left-4 max-w-[280px] border-gold/40 p-4 text-sm font-bold leading-6 text-charcoal/78 sm:left-8">
            Practical customer success and operations support for founder-led teams.
          </div>
        </div>
      </div>
    </section>
  );
}
