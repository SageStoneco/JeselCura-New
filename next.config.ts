import type { NextConfig } from "next";
import { podcastDestinations } from "./src/content/podcast-links";

/* Fonts are self-hosted by next/font, so no fonts.googleapis.com /
   fonts.gstatic.com allowances are needed. The contact form now posts to a
   same-origin route handler, so form-action is 'self' only.

   The Cal.com allowances are what the booking dialog needs and no more: its
   embed script is served from app.cal.com, talks back to the same host, and
   frames the calendar from cal.com. Anything the calendar itself loads runs
   under Cal.com's own policy inside that frame, not this one. */
const CAL_EMBED_HOST = "https://app.cal.com";
const CAL_BOOKING_HOST = "https://cal.com";
/* The podcast section frames Spotify's show player. Its audio and artwork load
   inside that frame under Spotify's own policy. */
const SPOTIFY_EMBED_HOST = "https://open.spotify.com";
/* Podcast audio for the on-site player. Enclosure URLs point at anchor.fm, which
   302s to the host's CloudFront bucket; the bucket name is not part of the feed
   contract, so any CloudFront host is allowed for media only. */
const PODCAST_AUDIO_HOSTS = "https://anchor.fm https://*.cloudfront.net";
/* Metricool's tracking pixel (see app/layout.tsx) is a plain image request. */
const METRICOOL_HOST = "https://tracker.metricool.com";

/* Ad pixels are opt-in. The LinkedIn Insight Tag loads from snap.licdn.com and
   reports to px.ads.linkedin.com; both are allowed only when the partner ID is
   configured, so an unused ad platform never widens the policy. */
const LINKEDIN = process.env.NEXT_PUBLIC_LINKEDIN_PARTNER_ID
  ? { script: " https://snap.licdn.com", img: " https://px.ads.linkedin.com", connect: " https://px.ads.linkedin.com" }
  : { script: "", img: "", connect: "" };

const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' ${CAL_EMBED_HOST} https://www.googletagmanager.com${LINKEDIN.script}`,
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  `media-src 'self' ${PODCAST_AUDIO_HOSTS}`,
  `img-src 'self' data: blob: https://www.jeselcura.me https://*.google-analytics.com https://www.googletagmanager.com ${METRICOOL_HOST}${LINKEDIN.img}`,
  `connect-src 'self' ${CAL_EMBED_HOST} ${CAL_BOOKING_HOST} https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com${LINKEDIN.connect}`,
  `frame-src ${CAL_EMBED_HOST} ${CAL_BOOKING_HOST} ${SPOTIFY_EMBED_HOST}`,
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "d3t3ozftmdmh3i.cloudfront.net", pathname: "/staging/**" }],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: contentSecurityPolicy },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
        ],
      },
      {
        // Portraits are served straight from public/, so cache them hard.
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
  async redirects() {
    return [
      // Keep shared podcast shortcuts editable without permanent browser caches.
      { source: "/listen", destination: "/podcast", permanent: false },
      { source: "/spotify", destination: podcastDestinations.spotify, permanent: false },
      { source: "/apple", destination: podcastDestinations.apple, permanent: false },
      { source: "/youtube", destination: podcastDestinations.youtube, permanent: false },
      { source: "/services/:slug", destination: "/:slug", permanent: true },
      { source: "/expertise", destination: "/services", permanent: true },
      { source: "/work/ecommerce-back-office-operations", destination: "/case-studies/shopify-support-operations-case-study", permanent: true },
      { source: "/work/:slug", destination: "/case-studies/:slug", permanent: true },
      // Service slugs renamed before launch. These were still being advertised
      // in llms.txt, so they were live 404s for AI crawlers.
      { source: "/fractional-customer-success-consultant", destination: "/fractional-customer-success-manager", permanent: true },
      { source: "/shopify-ecommerce-operations-support", destination: "/shopify-operations-support", permanent: true },
      { source: "/customer-onboarding-workflow-cleanup", destination: "/customer-onboarding-workflows", permanent: true },
      { source: "/support-sops-crm-workflow-improvements", destination: "/support-operations-consulting", permanent: true },
      { source: "/customer-retention-consultant", destination: "/fractional-customer-success-manager", permanent: true },
    ];
  },
};

export default nextConfig;
