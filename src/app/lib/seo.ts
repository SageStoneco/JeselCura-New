import { useEffect } from "react";

export const SITE_NAME = "Jesel Cura";
export const SITE_URL = "https://www.jeselcura.me";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.svg`;

function absoluteUrl(pathOrUrl: string) {
  if (/^https?:\/\//.test(pathOrUrl)) return pathOrUrl;
  return `${SITE_URL}${pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`}`;
}

function currentCanonicalUrl(pathname = window.location.pathname) {
  const cleanPath = pathname === "/" ? "/" : pathname.replace(/\/$/, "");
  return `${SITE_URL}${cleanPath}`;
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

function setCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

/**
 * Sets document title + crawlable metadata for the current route. Canonical and
 * social URLs always resolve to the production domain so Vercel preview URLs do
 * not compete with the public site in search results.
 */
export function useSeo({
  title,
  description,
  image = DEFAULT_OG_IMAGE,
}: {
  title: string;
  description: string;
  image?: string;
}) {
  useEffect(() => {
    const canonical = currentCanonicalUrl();
    const socialImage = absoluteUrl(image);

    document.title = title;
    setCanonical(canonical);
    setMeta("name", "description", description);
    setMeta("name", "robots", "index, follow");
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", canonical);
    setMeta("property", "og:image", socialImage);
    setMeta("property", "og:type", "website");
    setMeta("property", "og:site_name", SITE_NAME);
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", socialImage);
  }, [title, description, image]);
}
