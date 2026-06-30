import { Link } from "react-router";
import { Mail, MapPin, ArrowUpRight } from "lucide-react";
import { brand, contactInfo } from "../../data/assets";
import { navLinks } from "../../data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-[#efeadf]">
      <div className="mx-auto w-full max-w-7xl px-6 py-16 md:px-10 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <img src={brand.wordmarkHorizontal} alt="Jesel Cura logo" width={220} height={44} loading="lazy" decoding="async" className="h-11 w-auto object-contain" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Fractional customer success and operations consulting for SaaS,
              Shopify, and e-commerce teams that need clearer onboarding,
              support workflows, SOPs, and handoffs.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-foreground">Explore</h4>
            <ul className="space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-foreground">Priority services</h4>
            <ul className="space-y-2.5">
              <li>
                <Link to="/fractional-customer-success-consultant" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  fractional customer success consulting
                </Link>
              </li>
              <li>
                <Link to="/customer-success-operations-consultant" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  customer success operations consulting
                </Link>
              </li>
              <li>
                <Link to="/shopify-ecommerce-operations-support" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  Shopify ecommerce operations support
                </Link>
              </li>
              <li>
                <Link to="/operations-audit" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  Operations audit
                </Link>
              </li>
              <li>
                <Link to="/case-studies" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  Customer success case studies
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  Book a discovery call
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-foreground">Get in touch</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="flex items-center gap-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Mail className="size-4 text-[var(--gold)]" />
                  {contactInfo.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-muted-foreground">
                <MapPin className="size-4 text-[var(--gold)]" />
                {contactInfo.location}
              </li>
              <li>
                <Link
                  to="/contact"
                  className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-foreground transition-colors hover:text-[var(--accent)]"
                >
                  Start a conversation
                  <ArrowUpRight className="size-4" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-sm text-muted-foreground md:flex-row">
          <p>© {year} Jesel Cura. All rights reserved.</p>
          <p className="tracking-wide">Customer Success &amp; Operations</p>
        </div>
      </div>
    </footer>
  );
}
