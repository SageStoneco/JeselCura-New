"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const PIXEL_URL = "https://tracker.metricool.com/c3po.jpg?hash=af6c455a81b770eadf0033e203a51ca3";

/**
 * Metricool tracking pixel.
 *
 * The first page of a visit is counted by the <img> in the server-rendered HTML,
 * exactly as Metricool supplied it, so it fires even before JavaScript runs.
 *
 * Later pages arrive by client-side navigation, where the layout (and this img)
 * never reloads. Re-rendering the same URL does not help either: browsers reuse
 * an image already in the document's memory cache even when it is `no-store`.
 * So each navigation requests the pixel again with a throwaway `_` parameter,
 * which Metricool ignores (same 200 image response either way).
 *
 * A plain <img> on purpose: next/image would proxy it through /_next/image and
 * Metricool would never see the visitor. next.config.ts allows
 * tracker.metricool.com in img-src.
 */
export function MetricoolPixel() {
  const pathname = usePathname();
  const firstPath = useRef(pathname);

  useEffect(() => {
    if (pathname === firstPath.current) return; // already counted by the <img> below
    firstPath.current = "";
    const hit = new Image(1, 1);
    hit.src = `${PIXEL_URL}&_=${Date.now()}`;
  }, [pathname]);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={PIXEL_URL}
      alt=""
      aria-hidden="true"
      width={1}
      height={1}
      decoding="async"
      style={{ position: "absolute", width: 1, height: 1, opacity: 0, pointerEvents: "none" }}
    />
  );
}
