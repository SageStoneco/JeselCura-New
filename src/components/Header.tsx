"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { brand, navLinks } from "@/content/site";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-ivory/90 backdrop-blur-md">
      <div className="container-shell flex min-h-16 items-center justify-between gap-4 py-2">
        <Link href="/" aria-label="Jesel Cura home" className="flex min-h-12 shrink-0 items-center">
          <Image src={brand.wordmark} alt="Jesel Cura logo" width={210} height={50} priority className="h-9 w-auto object-contain sm:h-10" />
        </Link>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-[var(--text-nav)] font-semibold text-charcoal/74 transition-colors hover:text-charcoal">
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
          <nav className="container-shell grid gap-1 py-3" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="rounded-[12px] px-3 py-2.5 text-[var(--text-body)] font-semibold text-charcoal/80 hover:bg-sage-soft">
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
