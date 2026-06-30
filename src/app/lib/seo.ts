import { useEffect } from "react";

export const SITE_NAME = "Jesel Cura";
export const SITE_URL = "https://www.jeselcura.me";
export const DEFAULT_IMAGE = `${SITE_URL}/assets/og-image.jpg`;

type SeoInput = {
  title: string;
  description: string;
  path?: string;
  ogTitle?: string;
  ogDescription?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  image?: string;
  type?: "website" | "article";
  noindex?: boolean;
};

function absoluteUrl(path = "/") {
  if (/^https?:\/\//i.test(path)) return path;
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const withoutTrailingSlash = normalizedPath !== "/" ? normalizedPath.replace(/\/+$/, "") : normalizedPath;
  return `${SITE_URL}${withoutTrailingSlash}`;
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

function setLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

/**
 * Sets document title, canonical URL, robots directives, Open Graph, and Twitter
 * card metadata for each React Router route in the Vite SPA.
 */
export function useSeo({
  title,
  description,
  path,
  ogTitle,
  ogDescription,
  twitterTitle,
  twitterDescription,
  image = DEFAULT_IMAGE,
  type = "website",
  noindex = false,
}: SeoInput) {
  useEffect(() => {
    const canonical = absoluteUrl(path ?? window.location.pathname);
    const imageUrl = absoluteUrl(image);

    const openGraphTitle = ogTitle ?? title;
    const openGraphDescription = ogDescription ?? description;
    const xTitle = twitterTitle ?? openGraphTitle;
    const xDescription = twitterDescription ?? openGraphDescription;

    document.title = title;
    setLink("canonical", canonical);

    setMeta("name", "description", description);
    setMeta("name", "robots", noindex ? "noindex, nofollow" : "index, follow");

    setMeta("property", "og:title", openGraphTitle);
    setMeta("property", "og:description", openGraphDescription);
    setMeta("property", "og:type", type);
    setMeta("property", "og:site_name", SITE_NAME);
    setMeta("property", "og:url", canonical);
    setMeta("property", "og:image", imageUrl);

    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", xTitle);
    setMeta("name", "twitter:description", xDescription);
    setMeta("name", "twitter:image", imageUrl);
  }, [description, image, noindex, ogDescription, ogTitle, path, title, twitterDescription, twitterTitle, type]);
}
