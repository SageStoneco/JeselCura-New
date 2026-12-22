import Link from "next/link";
import { BookCall } from "@/components/BookCall";
import { Icon } from "@/components/Icon";
import Image from "next/image";
import { brand, contactInfo, navLinks, podcast, ventures } from "@/content/site";
import { primaryServices } from "@/content/services";

export function Footer() {
  return (
    <footer className="on-plum bg-plum text-cloud">
      <div className="container-shell grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-[1.25fr_0.9fr_1fr_1fr]">
        <div>
          <Image src={brand.wordmarkCloudCompact} alt="Jesel Cura logo" width={507} height={98} unoptimized className="h-10 w-auto object-contain" />
          <p className="footer-text mt-5 max-w-sm text-lavender">
            Fractional customer success and operations consulting for SaaS, Shopify, and ecommerce teams that need clearer onboarding, support workflows, SOPs, and handoffs.
          </p>
          <div className="pt-6">
            <p className="footer-text font-bold text-cloud">Also founder of</p>
            <ul className="footer-text mt-2 grid gap-1.5 font-medium text-lavender">
              {[ventures.sagestone, ventures.kuha].map((venture) => (
                <li key={venture.url}>
                  <a href={venture.url} target="_blank" rel="noopener" className="underline decoration-coral/60 decoration-2 underline-offset-4 transition-colors hover:text-coral">
                    {venture.anchor}
                  </a>
                </li>
              ))}
            </ul>
            <p className="footer-text mt-5 font-bold text-cloud">Host of</p>
            <Link href="/podcast" className="footer-text mt-2 inline-flex items-center gap-2 font-medium text-lavender underline decoration-coral/60 decoration-2 underline-offset-4 transition-colors hover:text-coral">
              <Icon name="mic" className="size-4 text-gold" />
              {podcast.name}
            </Link>
            <nav aria-label="Listen to the podcast" className="footer-text mt-3 flex flex-wrap gap-x-4 gap-y-2 font-medium text-lavender">
              <a href="/spotify" target="_blank" rel="noopener" className="underline decoration-coral/60 decoration-2 underline-offset-4 transition-colors hover:text-coral">Spotify</a>
              <a href="/youtube" target="_blank" rel="noopener" className="underline decoration-coral/60 decoration-2 underline-offset-4 transition-colors hover:text-coral">YouTube</a>
              <a href="/apple" target="_blank" rel="noopener" className="underline decoration-coral/60 decoration-2 underline-offset-4 transition-colors hover:text-coral">Apple Podcasts</a>
            </nav>
          </div>
        </div>
        <div>
          <h2 className="footer-text font-bold tracking-normal text-cloud">Explore</h2>
          <ul className="footer-text mt-4 grid gap-2.5 font-medium text-lavender">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-coral">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/experience" className="transition-colors hover:text-coral">
                Experience
              </Link>
            </li>
            <li>
              <Link href="/faq" className="transition-colors hover:text-coral">
                FAQ
              </Link>
            </li>
            <li>
              <Link href="/health-check" className="transition-colors hover:text-coral">
                Ops Health Check
              </Link>
            </li>
            <li>
              <Link href="/podcast" className="transition-colors hover:text-coral">
                Podcast
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="footer-text font-bold tracking-normal text-cloud">Priority services</h2>
          <ul className="footer-text mt-4 grid gap-2.5 font-medium text-lavender">
            {primaryServices.map((service) => (
              <li key={service.slug}>
                <Link href={`/${service.slug}`} className="transition-colors hover:text-coral">
                  {service.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="footer-text font-bold tracking-normal text-cloud">Get in touch</h2>
          <ul className="footer-text mt-4 grid gap-2.5 font-medium text-lavender">
            <li>
              <a href={`mailto:${contactInfo.email}`} className="gap-2 transition-colors hover:text-coral">
                <Icon name="mail" className="size-4 text-gold" />
                {contactInfo.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Icon name="pin" className="mt-0.5 size-4 text-gold" />
              {contactInfo.location}
            </li>
            <li>
              <Link href="/contact" className="font-semibold text-coral hover:text-gold">
                Send a message
              </Link>
            </li>
          </ul>
          <BookCall location="footer" className="mt-5 w-full sm:w-auto" />
        </div>
      </div>
      <div className="container-shell footer-fine flex flex-col gap-2 border-t border-white/12 py-6 font-medium text-lavender sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Jesel Cura. All rights reserved.</p>
        <p>Customer Success &amp; Operations</p>
      </div>
    </footer>
  );
}
