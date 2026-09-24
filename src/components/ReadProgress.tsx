/**
 * Reading progress for long-form pages: a hairline across the top of the
 * viewport that fills coral -> gold -> teal as the page scrolls. Pure CSS on a
 * scroll timeline (see .read-progress in globals.css); hidden where
 * unsupported.
 */
export function ReadProgress() {
  return <div aria-hidden className="read-progress" />;
}
