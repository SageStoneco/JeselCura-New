"use client";

import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { requestBooking } from "@/lib/booking-dialog";
import { bookingCta, contactInfo } from "@/content/site";

/**
 * The single conversion control. Every "book a call" on the site renders this,
 * so the label, the destination and the tracking stay identical everywhere.
 *
 * It links straight to Cal.com rather than to /contact: booking is the one goal,
 * and the interstitial page cost a click. /contact is still linked separately
 * for people who would rather write than book.
 *
 * The href is the real Cal.com URL and stays that way: it is what a crawler
 * follows, what a middle click opens, and what happens if the dialog never
 * hydrates. When the dialog is listening, the click opens the calendar in place
 * instead, so booking never leaves the site.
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
      onClick={(event) => {
        trackEvent("book_call_click", { location });
        // Let modified clicks (new tab, new window, download) behave normally.
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        if (requestBooking(location, event.currentTarget)) event.preventDefault();
      }}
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
