import { Link } from "react-router";
import { Mail, MapPin, ArrowUpRight } from "lucide-react";
import { brand, contactInfo } from "../../data/assets";
import { navLinks, services } from "../../data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-[#efeadf]">
      <div className="mx-auto w-full max-w-7xl px-6 py-16 md:px-10 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <img src={brand.wordmarkHorizontal} alt="Jesel Cura logo" className="h-11 w-auto object-contain" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Operations leadership, customer success strategy, and scalable
              systems for founders and growing businesses.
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
            <h4 className="mb-4 text-foreground">Expertise</h4>
            <ul className="space-y-2.5">
              {services.slice(0, 5).map((s) => (
                <li key={s.slug}>
                  <Link
                    to="/services"
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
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
