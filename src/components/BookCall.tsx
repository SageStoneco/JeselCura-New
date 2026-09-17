"use client";

import { track } from "@vercel/analytics";
import { cn } from "@/lib/utils";
import { bookingCta, contactInfo } from "@/content/site";

/**
 * The single conversion control. Every "book a call" on the site renders this,
 * so the label, the destination and the tracking stay identical everywhere.
 *
 * It links straight to Cal.com rather than to /contact: booking is the one goal,
 * and the interstitial page cost a click. /contact is still linked separately
 * for people who would rather write than book.
 */
export function BookCall({
  location,
  className,
  variant = "primary",
  label = bookingCta.label,
}: {
  /** Where on the site this instance sits - recorded with the conversion event. */
  location: string;
  className?: string;
  variant?: "primary" | "secondary" | "invert";
  label?: string;
}) {
  return (
    <a
      href={contactInfo.calendar}
      data-book-cta=""
      onClick={() => track("book_call_click", { location })}
      className={cn(
        "button",
        variant === "primary" && "button-primary",
        variant === "secondary" && "button-secondary",
        variant === "invert" && "bg-cloud text-plum shadow-[0_18px_48px_rgba(0,0,0,0.24)] hover:bg-gold",
        className,
      )}
    >
      {label}
    </a>
  );
}
