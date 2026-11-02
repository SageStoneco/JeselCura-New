"use client";

import { useEffect, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { requestBooking } from "@/lib/booking-dialog";
import { contactInfo } from "@/content/site";

/**
 * Sticky booking bar for small screens. It stays hidden while any real booking
 * button is on screen, so it never duplicates the hero CTA in the same viewport
 * and only earns its space once the visitor has scrolled past one.
 */
export function MobileCTABar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll("[data-book-cta]"));
    if (targets.length === 0) {
      setVisible(true);
      return;
    }

    const onScreen = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) onScreen.add(entry.target);
          else onScreen.delete(entry.target);
        }
        setVisible(onScreen.size === 0);
      },
      { threshold: 0 },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border)] bg-cloud px-4 pt-3 transition-transform duration-300 lg:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
      aria-hidden={!visible}
    >
      <a
        href={contactInfo.calendar}
        tabIndex={visible ? undefined : -1}
        onClick={(event) => {
          trackEvent("book_call_click", { location: "mobile-sticky-bar" });
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
          if (requestBooking("mobile-sticky-bar", event.currentTarget)) event.preventDefault();
        }}
        className="button button-primary w-full"
      >
        Book a 30-min call
      </a>
    </div>
  );
}
