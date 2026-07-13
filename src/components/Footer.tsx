import Image from "next/image";
import Link from "next/link";
import { brand, contactInfo, navLinks } from "@/content/site";
import { primaryServices } from "@/content/services";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[#eef1f0]">
      <div className="container-shell grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-[1.25fr_0.9fr_1fr_1fr]">
        <div>
          <Image src={brand.wordmark} alt="Jesel Cura logo" width={1800} height={480} className="h-11 w-auto object-contain" />
          <p className="footer-text mt-5 max-w-sm text-charcoal/72">
            Fractional customer success and operations consulting for SaaS, Shopify, and ecommerce teams that need clearer onboarding, support workflows, SOPs, and handoffs.
          </p>
        </div>
        <div>
          <h2 className="footer-text font-bold tracking-normal">Explore</h2>
          <ul className="footer-text mt-4 grid gap-2.5 font-semibold text-charcoal/70">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-charcoal">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/experience" className="hover:text-charcoal">
                Experience
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-charcoal">
                FAQ
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="footer-text font-bold tracking-normal">Priority services</h2>
          <ul className="footer-text mt-4 grid gap-2.5 font-semibold text-charcoal/70">
            {primaryServices.map((service) => (
              <li key={service.slug}>
                <Link href={`/${service.slug}`} className="hover:text-charcoal">
                  {service.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="footer-text font-bold tracking-normal">Get in touch</h2>
          <ul className="footer-text mt-4 grid gap-2.5 font-semibold text-charcoal/70">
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
      <div className="container-shell footer-fine flex flex-col gap-2 border-t border-[var(--border)] py-6 font-semibold text-charcoal/64 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Jesel Cura. All rights reserved.</p>
        <p>Customer Success &amp; Operations</p>
      </div>
    </footer>
  );
}
