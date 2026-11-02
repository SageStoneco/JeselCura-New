"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Cal, { getCalApi } from "@calcom/embed-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { onBookingRequested } from "@/lib/booking-dialog";
import { trackConversion, trackEvent } from "@/lib/analytics";
import { bookingCta, contactInfo } from "@/content/site";

const CAL_NAMESPACE = "discovery";

/** The Cal.com link without the host, which is what the embed expects. */
const CAL_LINK = contactInfo.calendar.replace(/^https?:\/\/cal\.com\//i, "");

/**
 * The booking calendar, in a dialog over the site instead of a trip to
 * cal.com. Mounted once from the layout and opened by any BookCall.
 *
 * Nothing Cal.com ships is loaded until someone opens it: the embed script
 * comes from app.cal.com, and pulling it on every page view would undo the
 * work that got these pages rendering without third-party requests.
 */
export function BookingDialog() {
  const [open, setOpen] = useState(false);
  // Kept mounted after the first open so reopening does not refetch the embed.
  const [hasOpened, setHasOpened] = useState(false);
  const triggerRef = useRef<HTMLElement | null>(null);
  const locationRef = useRef("unknown");

  useEffect(
    () =>
      onBookingRequested((request) => {
        triggerRef.current = request.trigger;
        locationRef.current = request.location;
        trackEvent("booking_dialog_open", { location: request.location });
        setHasOpened(true);
        setOpen(true);
      }),
    [],
  );

  /* Radix hands focus back to its own Trigger, and the booking buttons are not
     one, so closing would otherwise drop a keyboard user at the top of the
     document instead of the button they pressed. */
  const handleOpenChange = useCallback((next: boolean) => {
    setOpen(next);
    if (next) return;
    const trigger = triggerRef.current;
    if (!trigger?.isConnected) return;
    requestAnimationFrame(() => trigger.focus());
  }, []);

  useEffect(() => {
    if (!hasOpened) return;
    let cancelled = false;
    (async () => {
      const cal = await getCalApi({ namespace: CAL_NAMESPACE });
      if (cancelled) return;
      cal("ui", {
        // Signal Coral is the one action colour, so the embed uses it too.
        cssVarsPerTheme: { light: { "cal-brand": "#FF6B57" }, dark: { "cal-brand": "#FF6B57" } },
        hideEventTypeDetails: false,
        layout: "month_view",
      });
      /* A booked call happens inside the Cal.com frame, so this callback is the
         only first-party signal that it happened. It is the site's key event. */
      cal("on", {
        action: "bookingSuccessful",
        callback: () => trackConversion("book_call_complete", { location: locationRef.current }),
      });
    })();
    return () => {
      cancelled = true;
    };
  }, [hasOpened]);

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-plum/70" />
        <Dialog.Content
          aria-modal="true"
          aria-describedby={undefined}
          className="fixed left-1/2 top-1/2 z-[60] flex max-h-[92vh] w-[min(64rem,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-[20px] border border-[var(--border)] bg-cloud shadow-[0_40px_120px_rgba(15,44,76,0.45)]"
        >
          <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] px-5 py-4 sm:px-6">
            <div>
              <p className="eyebrow">30 to 45 minutes</p>
              <Dialog.Title className="type-subsection-title mt-2">{bookingCta.label}</Dialog.Title>
            </div>
            <Dialog.Close
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] border border-[var(--border)] bg-white text-xl leading-none text-plum transition hover:bg-lavender focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum"
              aria-label="Close booking calendar"
            >
              <span aria-hidden>&times;</span>
            </Dialog.Close>
          </div>

          <div className="relative min-h-0 flex-1 overflow-auto">
            <p
              role="status"
              className="type-card-body pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-semibold text-muted"
            >
              Loading the calendar...
            </p>
            {hasOpened ? (
              <Cal
                namespace={CAL_NAMESPACE}
                calLink={CAL_LINK}
                style={{ position: "relative", width: "100%", height: "100%", minHeight: "32rem" }}
                config={{ layout: "month_view" }}
              />
            ) : null}
          </div>

          <p className="type-fine border-t border-[var(--border)] px-5 py-3 text-center font-semibold text-muted sm:px-6">
            Calendar not loading?{" "}
            <a href={contactInfo.calendar} className="prose-link" target="_blank" rel="noreferrer">
              Open it on Cal.com
            </a>
          </p>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
