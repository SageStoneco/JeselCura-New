import { useEffect } from "react";

const SITE_NAME = "Jesel Cura";
const SITE_URL = "https://www.jeselcura.me";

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

function getCanonicalUrl() {
  return new URL(window.location.pathname, SITE_URL).toString();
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
  useEffect(() => {
    const canonicalUrl = getCanonicalUrl();

    document.title = title;
    setCanonical(canonicalUrl);
    setMeta("name", "description", description);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:type", "website");
    setMeta("property", "og:url", canonicalUrl);
    setMeta("property", "og:site_name", SITE_NAME);
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
  }, [title, description]);
}
