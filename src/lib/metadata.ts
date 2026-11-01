import type { Metadata } from "next";
import { contactInfo, site } from "@/content/site";
import { absoluteUrl } from "@/lib/utils";

type MetadataInput = {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: "website" | "article";
  noindex?: boolean;
};

export function createMetadata({
  title,
  description,
  path = "/",
  image,
  type = "website",
  noindex = false,
}: MetadataInput): Metadata {
  const url = absoluteUrl(path);
  /* The homepage keeps the designed og-image.png; every other page gets its own
     title card from /og so shares are distinguishable in a feed. */
  const imageUrl = absoluteUrl(
    image ?? (path === "/" ? site.defaultImage : `/og?title=${encodeURIComponent(title)}`),
  );

  return {
    title,
    description,
    alternates: { canonical: url, types: { "application/rss+xml": absoluteUrl("/rss.xml") } },
    robots: noindex ? { index: false, follow: false } : { index: true, follow: true },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/favicon.svg", type: "image/svg+xml" },
      ],
      shortcut: ["/favicon.ico"],
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    },
    manifest: "/site.webmanifest",
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      images: [{ url: imageUrl, width: 1200, height: 630, alt: `${site.name}: ${contactInfo.role}` }],
      locale: "en_US",
      type,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}
