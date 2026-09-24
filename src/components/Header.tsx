"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BookCall } from "@/components/BookCall";
import { brand, navLinks } from "@/content/site";
import { primaryServices } from "@/content/services";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);
  const servicesButtonRef = useRef<HTMLButtonElement>(null);

  // Escape closes whichever menu is open, and returns focus to its trigger.
  useEffect(() => {
    if (!mobileOpen && !servicesOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (servicesOpen) {
        setServicesOpen(false);
        servicesButtonRef.current?.focus();
      }
      setMobileOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen, servicesOpen]);

  // Clicking or tabbing away from the Services menu closes it.
  useEffect(() => {
    if (!servicesOpen) return;
    function onFocusOrClick(event: Event) {
      if (!servicesRef.current?.contains(event.target as Node)) setServicesOpen(false);
    }
    document.addEventListener("pointerdown", onFocusOrClick);
    document.addEventListener("focusin", onFocusOrClick);
    return () => {
      document.removeEventListener("pointerdown", onFocusOrClick);
      document.removeEventListener("focusin", onFocusOrClick);
    };
  }, [servicesOpen]);

  // Lock background scroll while the mobile panel is open.
  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileOpen]);

  const navLinkClass =
    "font-semibold text-muted transition-colors hover:text-plum focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-plum";

  return (
    <header className="site-header sticky top-0 z-50 border-b border-[var(--border)] bg-cloud">
      <div className="container-shell flex min-h-16 items-center justify-between gap-4 py-2">
        <Link href="/" aria-label="Jesel Cura home" className="flex min-h-12 shrink-0 items-center">
          <Image src={brand.wordmarkPlumCompact} alt="Jesel Cura logo" width={507} height={98} priority unoptimized className="h-10 w-auto object-contain sm:h-11" />
        </Link>

        <nav className="site-nav hidden items-center gap-5 lg:flex" aria-label="Primary navigation">
          {navLinks.map((link) =>
            link.href === "/services" ? (
              <div key={link.href} ref={servicesRef} className="relative">
                <button
                  ref={servicesButtonRef}
                  type="button"
                  id="services-menu-button"
                  aria-expanded={servicesOpen}
                  aria-controls="services-menu"
                  aria-haspopup="true"
                  onClick={() => setServicesOpen((open) => !open)}
                  className={`${navLinkClass} inline-flex items-center gap-1.5`}
                >
                  {link.label}
                  <span aria-hidden className={`text-[0.7em] transition-transform ${servicesOpen ? "rotate-180" : ""}`}>
                    ▼
                  </span>
                </button>
                <div
                  id="services-menu"
                  role="group"
                  aria-labelledby="services-menu-button"
                  hidden={!servicesOpen}
                  className="pop-in absolute left-1/2 top-full z-50 mt-4 w-[360px] -translate-x-1/2 rounded-[18px] border border-[var(--border)] bg-white p-3 shadow-[0_28px_80px_rgba(31,16,51,0.16)]"
                >
                  <div className="grid gap-1">
                    <Link
                      href="/services"
                      onClick={() => setServicesOpen(false)}
                      className="rounded-[12px] px-3 py-3 hover:bg-lavender focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum"
                    >
                      <span className="block text-[0.9rem] font-bold text-plum">All services</span>
                      <span className="mt-1 block text-[var(--text-fine)] font-semibold leading-5 text-muted">Compare every support path</span>
                    </Link>
                    {primaryServices.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/${service.slug}`}
                        onClick={() => setServicesOpen(false)}
                        className="rounded-[12px] px-3 py-3 hover:bg-lavender focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum"
                      >
                        <span className="block text-[0.9rem] font-bold text-plum">{service.shortTitle}</span>
                        <span className="mt-1 block text-[var(--text-fine)] font-semibold leading-5 text-muted">{service.eyebrow}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link key={link.href} href={link.href} className={navLinkClass}>
                {link.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <BookCall location="header" />
          </div>
          <button
            type="button"
            className="inline-flex h-12 w-12 items-center justify-center rounded-[14px] border border-[var(--border)] bg-white text-plum lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((value) => !value)}
          >
            <span className="block h-0.5 w-5 bg-current before:block before:h-0.5 before:w-5 before:-translate-y-1.5 before:bg-current before:content-[''] after:block after:h-0.5 after:w-5 after:translate-y-1 after:bg-current after:content-['']" />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div id="mobile-menu" className="pop-in max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-[var(--border)] bg-white lg:hidden">
          <nav className="site-nav-mobile container-shell grid gap-1 py-3" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <div key={link.href}>
                <Link href={link.href} onClick={() => setMobileOpen(false)} className="block rounded-[12px] px-3 py-2.5 font-semibold text-muted hover:bg-lavender">
                  {link.label}
                </Link>
                {link.href === "/services" && (
                  <div className="ml-3 grid gap-1 border-l border-[var(--border)] pl-3">
                    {primaryServices.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/${service.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className="rounded-[10px] px-3 py-2 text-[0.95rem] font-semibold text-muted hover:bg-lavender"
                      >
                        {service.shortTitle}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <BookCall location="mobile-menu" className="mt-2 w-full" />
          </nav>
        </div>
      )}
    </header>
  );
}
