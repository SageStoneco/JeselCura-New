export const CANONICAL_HOST = "www.jeselcura.me";

/**
 * Hosts that must keep serving on their own domain instead of being
 * redirected to the canonical one.
 *
 * Vercel preview deployments (`*.vercel.app`) are the important case: sending
 * them to the canonical host made every pull request's Preview link land on
 * production, so a change could never be reviewed before it shipped, and a
 * reviewer saw the live site while believing they were looking at the branch.
 */
export function keepsOwnHost(hostname: string) {
  return (
    hostname === "127.0.0.1" ||
    hostname === "localhost" ||
    hostname.endsWith(".localhost") ||
    hostname.endsWith(".vercel.app")
  );
}

/** True when a request on this host/protocol should be sent to the canonical host. */
export function needsCanonicalHost(hostname: string, protocol: string) {
  if (keepsOwnHost(hostname)) return false;
  return hostname !== CANONICAL_HOST || !protocol.startsWith("https");
}
