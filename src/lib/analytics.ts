import { track } from "@vercel/analytics";

type Params = Record<string, string | number | boolean | null>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    lintrk?: (action: "track", data: { conversion_id: number }) => void;
  }
}

/**
 * One call records an event in every analytics tool the page has loaded.
 *
 * Vercel Analytics is always present. GA4 (gtag) and the LinkedIn Insight Tag
 * load lazily, so each is called only if it has arrived; nothing is queued for
 * a tool that never loads. GA4 key events are marked in the GA admin, not here:
 * mark `book_call_complete` and `contact_form_submit` as key events there.
 */
export function trackEvent(name: string, params: Params = {}) {
  try {
    track(name, params);
  } catch {
    /* analytics must never break the page */
  }
  try {
    window.gtag?.("event", name, params);
  } catch {
    /* ignore */
  }
}

/** LinkedIn conversion IDs come from Campaign Manager, so they live in env vars. */
const LINKEDIN_CONVERSIONS: Record<string, string | undefined> = {
  book_call_complete: process.env.NEXT_PUBLIC_LINKEDIN_CONVERSION_BOOKING,
  contact_form_submit: process.env.NEXT_PUBLIC_LINKEDIN_CONVERSION_CONTACT,
};

/** A conversion: tracked like any event, plus the ad-platform conversion when configured. */
export function trackConversion(name: keyof typeof LINKEDIN_CONVERSIONS, params: Params = {}) {
  trackEvent(name, params);
  const id = Number(LINKEDIN_CONVERSIONS[name]);
  if (!id) return;
  try {
    window.lintrk?.("track", { conversion_id: id });
  } catch {
    /* ignore */
  }
}
