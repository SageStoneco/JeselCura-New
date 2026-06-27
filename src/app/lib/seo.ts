import { useEffect } from "react";

const SITE_NAME = "Jesel Cura";
const PRODUCTION_ORIGIN = "https://www.jeselcura.me";
const DEFAULT_SEO_IMAGE = `${PRODUCTION_ORIGIN}/og-image.jpg`;

type SeoInput = {
  title: string;
  description: string;
  canonicalPath?: string;
  image?: string;
};

function toAbsoluteUrl(value: string) {
  return new URL(value, PRODUCTION_ORIGIN).toString();
}

function setMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

/**
 * Sets document title + meta description (and basic Open Graph tags) for the
 * current route. SPA-friendly — runs on mount / when values change.
 */
export function useSeo({
  title,
  description,
  canonicalPath = "/",
  image = DEFAULT_SEO_IMAGE,
}: SeoInput) {
  useEffect(() => {
    const canonicalUrl = toAbsoluteUrl(canonicalPath);
    const imageUrl = toAbsoluteUrl(image);

    document.title = title;
    setMeta("name", "description", description);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:type", "website");
    setMeta("property", "og:url", canonicalUrl);
    setMeta("property", "og:image", imageUrl);
    setMeta("property", "og:site_name", SITE_NAME);
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", imageUrl);
  }, [canonicalPath, description, image, title]);
}
