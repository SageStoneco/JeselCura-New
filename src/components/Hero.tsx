import Image from "next/image";
import Link from "next/link";
import { Eyebrow } from "@/components/Eyebrow";
import { brand, trustPoints } from "@/content/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--border)] bg-cloud">
      <div className="hero-shell grid items-center gap-8 py-9 sm:py-10 lg:min-h-[calc(100dvh-64px)] lg:grid-cols-[minmax(0,1.18fr)_minmax(340px,0.82fr)] lg:gap-10 lg:py-10 xl:grid-cols-[minmax(0,1.36fr)_minmax(360px,0.64fr)] xl:gap-12">
        <div className="hero-reveal min-w-0">
          <Eyebrow className="max-w-full sm:max-w-2xl">
            Fractional Customer Success &amp; Operations
          </Eyebrow>
          <h1 className="type-hero mt-5 max-w-[12.5em] break-words pb-1 text-plum">
            Turning customer signal into <span className="text-coral">systems that scale</span>.
          </h1>
          <p className="type-hero-copy mt-5 max-w-full break-words text-plum/78">
            Fractional customer success &amp; operations for SaaS and Shopify teams — calmer onboarding, clearer ownership, and repeatable systems without hiring another full-time leader.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link href="/contact" className="button button-primary">
              Book a call
            </Link>
            <Link href="/services" className="button button-secondary">
              Explore services
            </Link>
          </div>
          <p className="type-fine mt-4 max-w-[58ch] font-medium text-muted">
            A 30–45 minute call to map what&apos;s happening in your customer operations and the clearest next step. No pressure, no long-term commitment.
          </p>
          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {trustPoints.map((point) => (
              <li key={point} className="type-fine flex items-start gap-2.5 rounded-[12px] border border-[var(--border)] bg-lavender/50 px-3.5 py-2.5 font-medium text-plum">
                <span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
                {point}
              </li>
            ))}
          </ul>
        </div>
        <div className="hero-reveal hero-reveal-delay-2 relative mx-auto w-full max-w-[470px] lg:max-w-[430px] xl:max-w-[470px]">
          <div className="relative rounded-[26px] bg-plum p-3 shadow-[0_34px_100px_rgba(31,16,51,0.22)] sm:p-4">
            {/* Signal Ring accent echoing the JC monogram */}
            <svg aria-hidden viewBox="0 0 200 200" className="absolute -right-5 -top-5 h-20 w-20 rotate-[-20deg]">
              <circle cx="100" cy="100" r="76" fill="none" stroke="#FF5D73" strokeWidth="16" strokeDasharray="134 1000" strokeDashoffset="0" />
              <circle cx="100" cy="100" r="76" fill="none" stroke="#FFB627" strokeWidth="16" strokeDasharray="134 1000" strokeDashoffset="-158" />
              <circle cx="100" cy="100" r="76" fill="none" stroke="#00B8A9" strokeWidth="16" strokeDasharray="134 1000" strokeDashoffset="-316" />
            </svg>
            <div className="overflow-hidden rounded-[18px]">
              <Image
                src={brand.portrait}
                alt="Jesel Cura professional portrait"
                width={900}
                height={1125}
                priority
                quality={75}
                sizes="(min-width: 1024px) 38vw, 92vw"
                className="aspect-[4/5] w-full object-cover object-[50%_33%]"
              />
            </div>
            <div className="type-fine absolute bottom-6 left-6 max-w-[260px] rounded-[16px] bg-cloud p-4 font-semibold text-plum shadow-[0_18px_50px_rgba(31,16,51,0.28)] sm:bottom-7 sm:left-7">
              Practical customer success &amp; operations for lean SaaS and Shopify teams.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
