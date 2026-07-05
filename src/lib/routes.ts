import { canonicalRoutes, nestedServiceRedirects } from "@/content/routes";

export function isCanonicalRoute(path: string) {
  return (canonicalRoutes as readonly string[]).includes(path);
}

export function nestedServiceDestination(slug: string) {
  return nestedServiceRedirects[`/services/${slug}`] ?? `/${slug}`;
}
