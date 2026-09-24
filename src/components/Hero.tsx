import Image from "next/image";
import Link from "next/link";
import { BookCall } from "@/components/BookCall";
import { Eyebrow } from "@/components/Eyebrow";
import { Icon } from "@/components/Icon";
import { SignalRing } from "@/components/SignalRing";
import type { CSSProperties } from "react";
import { bookingCta, brand, trustPoints } from "@/content/site";

const delay = (ms: number) => ({ "--d": ms }) as CSSProperties;

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--border)] bg-cloud">
      <div className="hero-shell grid items-center gap-8 py-9 sm:py-10 lg:min-h-[calc(100dvh-64px)] lg:grid-cols-[minmax(0,1.18fr)_minmax(340px,0.82fr)] lg:gap-10 lg:py-10 xl:grid-cols-[minmax(0,1.36fr)_minmax(360px,0.64fr)] xl:gap-12">
        <div className="min-w-0">
          <Eyebrow className="hero-reveal max-w-full sm:max-w-2xl">
            Fractional Customer Success &amp; Operations
          </Eyebrow>
          <h1 className="hero-reveal type-hero mt-5 max-w-[12.5em] break-words pb-1 text-plum" style={delay(90)}>
            Turning customer signal into <span className="signal-underline text-coral-deep">systems that scale</span>.
          </h1>
          <p className="hero-reveal type-hero-copy mt-5 max-w-full break-words text-muted" style={delay(200)}>
            Fractional customer success &amp; operations for SaaS and Shopify teams: calmer onboarding, clearer ownership, and repeatable systems without hiring another full-time leader.
          </p>
          <div className="hero-reveal mt-7 flex flex-col gap-3 sm:flex-row sm:items-center" style={delay(300)}>
            <BookCall location="hero" />
            <Link href="/services" className="button button-secondary">
              Explore services
            </Link>
          </div>
          <p className="hero-reveal type-fine mt-4 max-w-[58ch] font-medium text-muted" style={delay(360)}>{bookingCta.note}</p>
          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {trustPoints.map((point, index) => (
              <li key={point} style={delay(440 + index * 70)} className="hero-reveal type-fine flex items-start gap-2.5 rounded-[12px] border border-[var(--border)] bg-lavender/50 px-3.5 py-2.5 font-medium text-plum">
                <Icon name="check" className="mt-px size-4 text-teal-deep" />
                {point}
              </li>
            ))}
          </ul>
        </div>
        <div style={delay(160)} className="hero-reveal relative mx-auto w-full max-w-[470px] lg:max-w-[430px] xl:max-w-[470px]">
          <div className="relative rounded-[26px] bg-plum p-3 shadow-[0_34px_100px_rgba(31,16,51,0.22)] sm:p-4">
            {/* Signal Ring accent echoing the JC monogram */}
            <SignalRing className="ring-draw absolute -right-5 -top-5 h-20 w-20" />
            <div className="hero-photo overflow-hidden rounded-[18px]">
              <Image
                src={brand.portraits.window.src}
                alt={brand.portraits.window.alt}
                width={brand.portraits.window.width}
                height={brand.portraits.window.height}
                priority
                quality={75}
                sizes="(min-width: 1024px) 38vw, 92vw"
                className="aspect-[4/5] w-full object-cover object-[50%_28%]"
              />
            </div>
            <div style={delay(900)} className="hero-reveal type-fine absolute bottom-6 left-6 max-w-[260px] rounded-[16px] bg-cloud p-4 font-semibold text-plum shadow-[0_18px_50px_rgba(31,16,51,0.28)] sm:bottom-7 sm:left-7">
              Practical customer success &amp; operations for lean SaaS and Shopify teams.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
