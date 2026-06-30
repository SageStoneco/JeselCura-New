import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { brand } from "../../data/assets";
import { Button } from "../ui/button";
import { Container } from "./container";

export function CtaBanner({
  title = "Let's build operations your business can grow on.",
  description = "Whether you need a focused project or an ongoing operations partner, the first step is a simple conversation.",
  buttonLabel = "Book a Call",
  buttonTo = "/contact",
}: {
  title?: string;
  description?: string;
  buttonLabel?: string;
  buttonTo?: string;
}) {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-[var(--primary)] px-8 py-16 text-center md:px-16 md:py-24">
          <img
            src={brand.monogramDark}
            alt=""
            aria-hidden="true"
            width={288}
            height={288}
            loading="lazy"
            decoding="async"
            className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 object-contain opacity-[0.06] md:h-72 md:w-72"
          />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-balance text-[var(--primary-foreground)]">{title}</h2>
            <p className="mt-5 text-pretty text-[1.0625rem] leading-relaxed text-[var(--primary-foreground)]/75">
              {description}
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="rounded-full bg-[var(--background)] px-7 text-foreground hover:bg-[var(--background)]/90"
              >
                <Link to={buttonTo}>{buttonLabel}</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-[var(--primary-foreground)]/30 bg-transparent px-7 text-[var(--primary-foreground)] hover:bg-[var(--primary-foreground)]/10 hover:text-[var(--primary-foreground)]"
              >
                <Link to="/contact">
                  Send an Inquiry
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
