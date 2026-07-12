import Image from "next/image";
import Link from "next/link";
import { brand } from "@/content/site";

const trustPoints = [
  "Customer success operations",
  "Shopify and ecommerce workflows",
  "SOPs and handoffs",
  "Support team consistency",
  "Founder-led operations relief",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--border)] bg-[linear-gradient(135deg,#f7f2e8_0%,#fffaf0_46%,#dfe5d8_100%)]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-[linear-gradient(180deg,rgba(255,250,240,0.88),rgba(255,250,240,0))]" />
      <div className="container-shell grid items-center gap-8 py-9 sm:py-10 lg:min-h-[calc(100dvh-64px)] lg:grid-cols-[1.02fr_0.98fr] lg:py-10">
        <div className="hero-reveal min-w-0">
          <p className="eyebrow max-w-full break-words leading-6 sm:max-w-2xl">
            Fractional customer success consultant for SaaS and ecommerce operations
          </p>
          <h1 className="mt-5 max-w-full break-words pb-1 text-[clamp(2.2rem,5.2vw,4.65rem)] leading-[1.05] tracking-normal text-charcoal sm:max-w-4xl lg:leading-[1.02]">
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
          <div className="hero-reveal-delay-1 mt-7 rounded-[18px] border border-white/70 bg-cream/58 p-3 shadow-[0_22px_70px_rgba(41,43,37,0.08)] backdrop-blur-md">
            <div className="flex flex-wrap gap-2">
              {trustPoints.map((point) => (
                <span key={point} className="rounded-full border border-[var(--border)] bg-white/46 px-3 py-2 text-sm font-semibold leading-none text-charcoal/76">
                  {point}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="hero-reveal hero-reveal-delay-2 relative mx-auto w-full max-w-[470px] lg:max-w-[520px]">
          <div className="absolute -left-4 top-8 h-36 w-36 rounded-full bg-sage-soft/70 blur-3xl" />
          <div className="absolute -right-6 bottom-10 h-40 w-40 rounded-full bg-gold/16 blur-3xl" />
          <div className="relative rounded-[26px] border border-white/70 bg-cream/62 p-3 shadow-[0_34px_100px_rgba(41,43,37,0.14)] backdrop-blur-md sm:p-4">
            <div className="rounded-[20px] border border-[var(--border)] bg-white/42 p-2">
              <Image
                src={brand.portrait}
                alt="Jesel Cura professional portrait"
                width={900}
                height={1125}
                priority
                quality={72}
                sizes="(min-width: 1024px) 38vw, 92vw"
                className="aspect-[4/5] w-full rounded-[16px] object-cover object-[50%_33%]"
              />
            </div>
            <div className="absolute bottom-5 left-5 max-w-[270px] rounded-[16px] border border-white/68 bg-cream/78 p-4 text-sm font-bold leading-6 text-charcoal/78 shadow-[0_18px_50px_rgba(41,43,37,0.12)] backdrop-blur-md sm:bottom-7 sm:left-7">
              Practical customer success and operations support for founder-led teams.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
