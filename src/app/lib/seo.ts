import { useEffect } from "react";
import { useLocation } from "react-router";

const SITE_NAME = "Jesel Cura";
const PRODUCTION_ORIGIN = "https://www.jeselcura.me";
const PREVIEW_HOST_PATTERNS = [
  /\.vercel\.app$/,
  /\.netlify\.app$/,
  /\.pages\.dev$/,
  /\.web\.app$/,
  /\.firebaseapp\.com$/,
];

function setMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function getCanonicalUrl(pathname: string) {
  return new URL(pathname, PRODUCTION_ORIGIN).toString();
}

function isKnownPreviewHostname(hostname: string) {
  return PREVIEW_HOST_PATTERNS.some((pattern) => pattern.test(hostname));
}

function setPreviewNoindex() {
  const robotsContent = isKnownPreviewHostname(window.location.hostname)
    ? "noindex, nofollow"
    : "index, follow";

  setMeta("name", "robots", robotsContent);
}

/**
 * Sets document title + meta description (and basic Open Graph tags) for the
 * current route. SPA-friendly — runs on mount / when values change.
 */
export function useSeo({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const { pathname } = useLocation();

  useEffect(() => {
    const canonicalUrl = getCanonicalUrl(pathname);

    document.title = title;
    setLink("canonical", canonicalUrl);
    setMeta("name", "description", description);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:type", "website");
    setMeta("property", "og:site_name", SITE_NAME);
    setMeta("property", "og:url", canonicalUrl);
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    setPreviewNoindex();
  }, [title, description, pathname]);
}
