"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { brand, navLinks } from "@/content/site";
import { primaryServices } from "@/content/services";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-ivory/90 backdrop-blur-md">
      <div className="container-shell flex min-h-16 items-center justify-between gap-4 py-2">
        <Link href="/" aria-label="Jesel Cura home" className="flex min-h-12 shrink-0 items-center">
          <Image src={brand.wordmarkPlum} alt="Jesel Cura logo" width={640} height={200} priority unoptimized className="h-11 w-auto object-contain sm:h-12" />
        </Link>

        <nav className="site-nav hidden items-center gap-5 lg:flex" aria-label="Primary navigation">
          {navLinks.map((link) => (
            link.href === "/services" ? (
              <div key={link.href} className="group relative">
                <Link href={link.href} className="font-semibold text-charcoal/74 transition-colors hover:text-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
                  {link.label}
                </Link>
                <div className="invisible absolute left-1/2 top-full z-50 mt-4 w-[360px] -translate-x-1/2 rounded-[18px] border border-[var(--border)] bg-cream p-3 opacity-0 shadow-[0_28px_80px_rgba(46,49,51,0.16)] transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <div className="grid gap-1">
                    {primaryServices.map((service) => (
                      <Link key={service.slug} href={`/${service.slug}`} className="rounded-[12px] px-3 py-3 hover:bg-sage-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">
                        <span className="block text-[0.9rem] font-bold text-charcoal">{service.shortTitle}</span>
                        <span className="mt-1 block text-[0.78rem] font-semibold leading-5 text-charcoal/62">{service.eyebrow}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link key={link.href} href={link.href} className="font-semibold text-charcoal/74 transition-colors hover:text-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
                {link.label}
              </Link>
            )
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <Link href="/contact" className="button button-primary">
              Book a Call
            </Link>
          </div>
          <button
            type="button"
            className="inline-flex h-12 w-12 items-center justify-center rounded-[14px] border border-[var(--border)] bg-cream text-charcoal lg:hidden"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="block h-0.5 w-5 bg-current before:block before:h-0.5 before:w-5 before:-translate-y-1.5 before:bg-current before:content-[''] after:block after:h-0.5 after:w-5 after:translate-y-1 after:bg-current after:content-['']" />
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-[var(--border)] bg-cream lg:hidden">
          <nav className="site-nav-mobile container-shell grid gap-1 py-3" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <div key={link.href}>
                <Link href={link.href} onClick={() => setOpen(false)} className="block rounded-[12px] px-3 py-2.5 font-semibold text-charcoal/80 hover:bg-sage-soft">
                  {link.label}
                </Link>
                {link.href === "/services" && (
                  <div className="ml-3 grid gap-1 border-l border-[var(--border)] pl-3">
                    {primaryServices.map((service) => (
                      <Link key={service.slug} href={`/${service.slug}`} onClick={() => setOpen(false)} className="rounded-[10px] px-3 py-2 text-[0.95rem] font-semibold text-charcoal/68 hover:bg-sage-soft">
                        {service.shortTitle}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link href="/contact" onClick={() => setOpen(false)} className="button button-primary mt-2 w-full">
              Book a Call
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
