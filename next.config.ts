import type { NextConfig } from "next";

/* Fonts are self-hosted by next/font, so no fonts.googleapis.com /
   fonts.gstatic.com allowances are needed. The contact form now posts to a
   same-origin route handler, so form-action is 'self' only. */
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  "img-src 'self' data: blob: https://www.jeselcura.me",
  "connect-src 'self'",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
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
