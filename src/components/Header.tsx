"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { brand, navLinks } from "@/content/site";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors duration-300",
        scrolled ? "border-[var(--border)] bg-ivory/88 backdrop-blur-md" : "border-transparent bg-ivory/72",
      )}
    >
      <div className="container-shell flex h-20 items-center justify-between gap-5">
        <Link href="/" aria-label="Jesel Cura home" className="flex shrink-0 items-center">
          <Image src={brand.wordmark} alt="Jesel Cura logo" width={226} height={54} priority className="h-11 w-auto object-contain sm:h-12" />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-semibold text-charcoal/72 transition-colors hover:text-charcoal">
              {link.label}
            </Link>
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
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border)] bg-cream text-charcoal lg:hidden"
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
          <nav className="container-shell grid gap-1 py-4" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-base font-semibold text-charcoal/80 hover:bg-sage-soft">
                {link.label}
              </Link>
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
