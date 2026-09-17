/**
 * Lets every BookCall on the page drive one shared booking dialog.
 *
 * The alternative was a dialog per button, and BookCall renders on every page
 * in the header, the footer and usually the body too. One listener keeps a
 * single Cal.com embed in the tree, mounted only once someone asks to book.
 *
 * requestBooking reports whether anything is listening. When nothing is (the
 * provider has not hydrated yet, or JavaScript failed), BookCall leaves the
 * click alone and the anchor navigates to Cal.com as it always did.
 *
 * The trigger travels with the request so the dialog can hand focus back to
 * the exact control that opened it. Radix returns focus to its own Trigger,
 * and these buttons are not one: without this a keyboard user lands back at
 * the top of the document.
 */
export type BookingRequest = { location: string; trigger: HTMLElement | null };

type Listener = (request: BookingRequest) => void;

const listeners = new Set<Listener>();

export function onBookingRequested(listener: Listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function requestBooking(location: string, trigger?: HTMLElement | null) {
  if (listeners.size === 0) return false;
  const request: BookingRequest = { location, trigger: trigger ?? null };
  for (const listener of listeners) listener(request);
  return true;
}
