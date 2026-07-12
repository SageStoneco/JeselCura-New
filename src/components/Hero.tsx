import Image from "next/image";
import Link from "next/link";
import { brand, trustPoints } from "@/content/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--border)] bg-[linear-gradient(135deg,#f7f2e8_0%,#fffaf0_46%,#dfe5d8_100%)]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-[linear-gradient(180deg,rgba(255,250,240,0.88),rgba(255,250,240,0))]" />
      <div className="hero-shell grid items-center gap-8 py-9 sm:py-10 lg:min-h-[calc(100dvh-64px)] lg:grid-cols-[minmax(0,1.18fr)_minmax(340px,0.82fr)] lg:gap-10 lg:py-10 xl:grid-cols-[minmax(0,1.36fr)_minmax(360px,0.64fr)] xl:gap-12">
        <div className="hero-reveal min-w-0">
          <p className="eyebrow max-w-full break-words sm:max-w-2xl">
            Fractional customer success & operations consultant
          </p>
          <h1 className="type-hero mt-5 max-w-[12.5em] break-words pb-1 text-charcoal">
            Fractional customer success & operations for SaaS and Shopify teams.
          </h1>
          <p className="type-hero-copy mt-5 max-w-full break-words text-charcoal/76">
            Build calmer customer operations, clearer ownership, and repeatable systems without hiring another full-time leader.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link href="/contact" className="button button-primary">
              Book a call
            </Link>
            <Link href="/services" className="button button-secondary">
              Explore services
            </Link>
          </div>
          <p className="type-fine mt-4 max-w-[58ch] font-semibold text-charcoal/62">
            We will spend 30 to 45 minutes mapping what is happening in your customer operations and the clearest next step. No pressure and no long-term commitment.
          </p>
          <div className="hero-reveal-delay-1 mt-6 rounded-[18px] border border-white/70 bg-cream/58 p-4 shadow-[0_22px_70px_rgba(41,43,37,0.08)] backdrop-blur-md">
            <ul className="grid gap-2 sm:grid-cols-2">
              {trustPoints.map((point) => (
                <li key={point} className="type-fine rounded-[12px] border border-[var(--border)] bg-white/46 px-3 py-2 font-semibold text-charcoal/76">
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="hero-reveal hero-reveal-delay-2 relative mx-auto w-full max-w-[470px] lg:max-w-[430px] xl:max-w-[470px]">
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
            <div className="type-fine absolute bottom-5 left-5 max-w-[270px] rounded-[16px] border border-white/68 bg-cream/78 p-4 font-bold text-charcoal/78 shadow-[0_18px_50px_rgba(41,43,37,0.12)] backdrop-blur-md sm:bottom-7 sm:left-7">
              Practical customer success and operations support for lean SaaS and Shopify teams.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
