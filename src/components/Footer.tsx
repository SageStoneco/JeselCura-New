import Image from "next/image";
import Link from "next/link";
import { brand, contactInfo, navLinks } from "@/content/site";
import { services } from "@/content/services";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[#eee8dc]">
      <div className="container-shell grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-[1.25fr_0.9fr_1fr_1fr]">
        <div>
          <Image src={brand.wordmark} alt="Jesel Cura logo" width={220} height={52} className="h-10 w-auto object-contain" />
          <p className="mt-5 max-w-sm text-[var(--text-footer)] leading-7 text-charcoal/72">
            Fractional customer success and operations consulting for SaaS, Shopify, and ecommerce teams that need clearer onboarding, support workflows, SOPs, and handoffs.
          </p>
        </div>
        <div>
          <h2 className="text-[var(--text-footer)] font-bold tracking-normal">Explore</h2>
          <ul className="mt-4 grid gap-2.5 text-[var(--text-footer)] font-semibold text-charcoal/70">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-charcoal">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-[var(--text-footer)] font-bold tracking-normal">Priority services</h2>
          <ul className="mt-4 grid gap-2.5 text-[var(--text-footer)] font-semibold text-charcoal/70">
            {services.slice(0, 5).map((service) => (
              <li key={service.slug}>
                <Link href={`/${service.slug}`} className="hover:text-charcoal">
                  {service.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-[var(--text-footer)] font-bold tracking-normal">Get in touch</h2>
          <ul className="mt-4 grid gap-2.5 text-[var(--text-footer)] font-semibold text-charcoal/70">
            <li>
              <a href={`mailto:${contactInfo.email}`} className="hover:text-charcoal">
                {contactInfo.email}
              </a>
            </li>
            <li>{contactInfo.location}</li>
            <li>
              <Link href="/contact" className="font-semibold text-charcoal hover:text-sage">
                Book a discovery call
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="container-shell type-fine flex flex-col gap-2 border-t border-[var(--border)] py-6 font-semibold text-charcoal/64 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Jesel Cura. All rights reserved.</p>
        <p>Customer Success &amp; Operations</p>
      </div>
    </footer>
  );
}
