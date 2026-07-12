import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/services/:slug", destination: "/:slug", permanent: true },
      { source: "/expertise", destination: "/services", permanent: true },
      { source: "/work/ecommerce-back-office-operations", destination: "/case-studies/shopify-support-operations-case-study", permanent: true },
      { source: "/work/:slug", destination: "/case-studies/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
