import Link from "next/link";
import { SignalRing } from "@/components/SignalRing";

const destinations = [
  { href: "/services", label: "Services", body: "Four focused ways to clean up customer operations." },
  { href: "/case-studies", label: "Case studies", body: "Onboarding, support, and the Kuha founder story." },
  { href: "/blog", label: "Resources", body: "Practical guides on SOPs, onboarding, and support." },
  { href: "/contact", label: "Contact", body: "Book a call or send a message." },
];

/**
 * The open Signal Ring is the brand's way of saying "not 100% done", which is
 * also an honest description of a missing page.
 */
export default function NotFound() {
  return (
    <section className="page-hero">
      <div className="container-shell relative grid min-h-[70vh] items-center gap-12 py-16 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="relative mx-auto flex size-56 items-center justify-center sm:size-72">
          <SignalRing className="ring-draw absolute inset-0 size-full rotate-[-20deg]" />
          <span className="font-mono text-4xl font-semibold tracking-[0.08em] text-plum tabular-nums sm:text-5xl">404</span>
        </div>
        <div>
          <p className="eyebrow">Page not found</p>
          <h1 className="type-page-title mt-4 text-plum">
            This page is <span className="signal-underline text-coral-deep">not available</span>
          </h1>
          <p className="type-body-lg mt-5 text-muted">
            The page may have moved, or the route may no longer be published. These are the places most people are looking for:
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {destinations.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="surface lift group block h-full p-5">
                  <span className="arrow-link type-card-title-sm inline-flex text-plum">{item.label}</span>
                  <span className="type-fine mt-1 block text-muted">{item.body}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/" className="button button-primary mt-8">Return home</Link>
        </div>
      </div>
    </section>
  );
}
