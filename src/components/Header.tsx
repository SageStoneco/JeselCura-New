"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { BookCall } from "@/components/BookCall";
import { Icon } from "@/components/Icon";
import { SignalRing } from "@/components/SignalRing";
import { brand, contactInfo, navLinks } from "@/content/site";
import { primaryServices, services } from "@/content/services";

/** Services shown as small text links under the four primary ones. */
const moreServices = services.filter((service) => !service.priority && service.slug !== "operations-audit");
const serviceHrefs = new Set(["/services", ...services.map((service) => `/${service.slug}`)]);

function isActive(pathname: string, href: string) {
  if (href === "/services") return serviceHrefs.has(pathname) && pathname !== "/operations-audit";
  // Experience is the detail page behind About.
  if (href === "/about") return pathname === "/about" || pathname === "/experience";
  return pathname === href || pathname.startsWith(`${href}/`);
}

const stagger = (index: number) => ({ "--i": index }) as CSSProperties;

export function Header() {
  const pathname = usePathname() ?? "/";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);
  const servicesButtonRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Any navigation closes whatever menu is open.
  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  // Escape closes whichever menu is open, and returns focus to its trigger.
  useEffect(() => {
    if (!mobileOpen && !servicesOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (servicesOpen) {
        setServicesOpen(false);
        servicesButtonRef.current?.focus();
      }
      if (mobileOpen) {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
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

  const linkClass = "nav-link font-semibold text-muted transition-colors hover:text-plum aria-[current=page]:text-plum";

  return (
    <header className="site-header sticky top-0 z-50 border-b border-[var(--border)] bg-cloud">
      <div className="container-shell flex min-h-16 items-center justify-between gap-4 py-2">
        <Link href="/" aria-label="Jesel Cura home" className="flex min-h-12 shrink-0 items-center">
          <Image src={brand.wordmarkPlumCompact} alt="Jesel Cura logo" width={507} height={98} priority unoptimized className="h-10 w-auto object-contain sm:h-11" />
        </Link>

        <nav className="site-nav hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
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
                  aria-current={isActive(pathname, link.href) ? "page" : undefined}
                  onClick={() => setServicesOpen((open) => !open)}
                  className={`${linkClass} inline-flex items-center gap-1.5`}
                >
                  {link.label}
                  <svg aria-hidden viewBox="0 0 24 24" className={`size-3.5 transition-transform duration-300 ${servicesOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>

                <div
                  id="services-menu"
                  role="group"
                  aria-labelledby="services-menu-button"
                  hidden={!servicesOpen}
                  className="pop-in absolute left-1/2 top-full z-50 mt-5 w-[min(780px,calc(100vw-48px))] -translate-x-1/2 rounded-[22px] border border-[var(--border)] bg-white p-3 shadow-[0_32px_90px_rgba(31,16,51,0.18)]"
                >
                  <div className="grid gap-3 lg:grid-cols-[1.45fr_1fr]">
                    <div className="p-2">
                      <p className="px-3 pt-1 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted">Core services</p>
                      <ul className="menu-stagger mt-2 grid gap-1">
                        {primaryServices.map((service, index) => (
                          <li key={service.slug} style={stagger(index)}>
                            <Link
                              href={`/${service.slug}`}
                              aria-current={pathname === `/${service.slug}` ? "page" : undefined}
                              className="group flex items-start gap-3 rounded-[14px] px-3 py-3 transition-colors hover:bg-lavender/70 aria-[current=page]:bg-lavender/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum"
                            >
                              <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-[10px] bg-teal/10 text-teal-deep transition-colors group-hover:bg-teal/20">
                                {service.icon ? <Icon name={service.icon} /> : null}
                              </span>
                              <span>
                                <span className="block text-[0.95rem] font-bold text-plum">{service.shortTitle}</span>
                                <span className="mt-0.5 block text-[var(--text-fine)] leading-5 text-muted">{service.navBlurb}</span>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-2 border-t border-[var(--border)] px-3 pt-3">
                        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted">Also</p>
                        <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5">
                          {moreServices.map((service) => (
                            <li key={service.slug}>
                              <Link href={`/${service.slug}`} className="text-[var(--text-fine)] font-semibold text-plum underline decoration-coral/40 decoration-2 underline-offset-4 hover:text-coral-deep">
                                {service.shortTitle}
                              </Link>
                            </li>
                          ))}
                          <li>
                            <Link href="/services" className="arrow-link text-[var(--text-fine)] font-bold text-plum hover:text-coral-deep">
                              All services
                            </Link>
                          </li>
                        </ul>
                      </div>
                    </div>

                    <Link
                      href="/operations-audit"
                      className="group on-plum relative flex flex-col overflow-hidden rounded-[18px] bg-plum p-6 text-cloud focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                    >
                      <SignalRing className="ring-draw pointer-events-none absolute bottom-5 right-5 size-16 rotate-[-20deg] [--ring-delay:120]" />
                      <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-gold">Not sure where to start?</span>
                      <span className="relative mt-4 block pr-6">
                        <span className="block font-heading text-2xl font-bold leading-tight">Start with a Customer Operations Audit</span>
                        <span className="mt-3 block text-[var(--text-fine)] leading-6 text-lavender">
                          I map onboarding, support, CRM, and handoffs, then hand you a prioritized 30/60/90-day plan.
                        </span>
                        <span className="arrow-link mt-5 inline-flex text-[var(--text-fine)] font-bold text-cloud underline decoration-coral decoration-2 underline-offset-4">
                          Explore the audit
                        </span>
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            ) : (
              <Link key={link.href} href={link.href} aria-current={isActive(pathname, link.href) ? "page" : undefined} className={linkClass}>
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
            ref={menuButtonRef}
            type="button"
            className="menu-toggle inline-flex h-12 w-12 items-center justify-center rounded-[14px] border border-[var(--border)] bg-white text-plum lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((value) => !value)}
          >
            <span aria-hidden className="menu-toggle-lines" data-open={mobileOpen ? "" : undefined}>
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div id="mobile-menu" className="mobile-sheet fixed inset-x-0 bottom-0 top-[65px] overflow-y-auto border-t border-[var(--border)] bg-cloud lg:hidden">
          <nav className="container-shell flex min-h-full flex-col gap-8 py-8" aria-label="Mobile navigation">
            <ul className="menu-stagger grid gap-1">
              {navLinks.map((link, index) => (
                <li key={link.href} style={stagger(index)}>
                  <Link
                    href={link.href}
                    aria-current={isActive(pathname, link.href) ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className="group flex items-center justify-between rounded-[14px] px-2 py-2.5 font-heading text-[1.9rem] font-bold leading-tight tracking-[-0.03em] text-plum aria-[current=page]:text-coral-deep"
                  >
                    {link.label}
                    <span aria-hidden className="font-sans text-lg text-muted transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted">Core services</p>
              <ul className="menu-stagger mt-3 grid grid-cols-2 gap-2">
                {primaryServices.map((service, index) => (
                  <li key={service.slug} style={stagger(index + 3)}>
                    <Link
                      href={`/${service.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="flex h-full flex-col gap-2 rounded-[14px] border border-[var(--border)] bg-white p-3.5 text-[0.9rem] font-semibold leading-snug text-plum"
                    >
                      {service.icon ? <Icon name={service.icon} className="text-teal-deep" /> : null}
                      {service.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-auto grid gap-3 border-t border-[var(--border)] pt-6">
              <BookCall location="mobile-menu" className="w-full" />
              <a href={`mailto:${contactInfo.email}`} className="inline-flex items-center justify-center gap-2 py-2 text-[0.95rem] font-semibold text-muted">
                <Icon name="mail" className="size-4 text-teal-deep" />
                {contactInfo.email}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
