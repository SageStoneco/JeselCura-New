"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Scroll reveals that work in every browser (the CSS scroll-timeline reveals
 * only run where `animation-timeline: view()` is supported).
 *
 * Visible-by-default: nothing is hidden in CSS on its own. On mount this tags
 * only elements that are still *below* the fold as `reveal-pending`, then swaps
 * that for `reveal-in` when they scroll into view. Anything already on screen
 * is left alone (no flash), and with JavaScript off, or reduced motion on,
 * every element simply stays where it is.
 *
 * Progress bars (`.pod-progress > span`) are the exception: they always play
 * their fill, including on load, because the fill is the point of the motif.
 */
const TEXT_TARGETS = [
  "main section h2",
  "main section .eyebrow",
  "main .type-section-title + p",
  "main .type-section-title ~ .type-body-lg",
].join(",");

const CARD_TARGETS = "main .surface, main .tide-card";

export function MotionObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const supportsTimeline = typeof CSS !== "undefined" && CSS.supports("animation-timeline: view()");
    const viewport = window.innerHeight;
    const targets = new Set<HTMLElement>();

    document.querySelectorAll<HTMLElement>(TEXT_TARGETS).forEach((el) => targets.add(el));
    document.querySelectorAll<HTMLElement>(CARD_TARGETS).forEach((el) => {
      // Cards inside .stagger already rise on the CSS scroll timeline where it exists.
      if (supportsTimeline && el.closest(".stagger")) return;
      targets.add(el);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.classList.remove("reveal-pending");
          el.classList.add("reveal-in");
          observer.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    targets.forEach((el) => {
      if (el.classList.contains("reveal-in")) return;
      if (el.getBoundingClientRect().top < viewport * 0.92) return; // already on screen
      // Stagger siblings in the same grid so a row of cards ripples in.
      const parent = el.parentElement;
      if (parent) {
        const index = Array.from(parent.children).indexOf(el);
        el.style.setProperty("--reveal-i", String(Math.min(Math.max(index, 0), 5)));
      }
      el.classList.add("reveal-pending");
      observer.observe(el);
    });

    // Progress bars always fill: on load if visible, on scroll if not.
    const bars = document.querySelectorAll<HTMLElement>(".pod-progress > span");
    bars.forEach((bar) => {
      if (bar.getBoundingClientRect().top < viewport) {
        bar.classList.add("bar-fill");
      } else {
        bar.classList.add("bar-pending");
        const barObserver = new IntersectionObserver((entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            bar.classList.remove("bar-pending");
            bar.classList.add("bar-fill");
            barObserver.disconnect();
          }
        }, { threshold: 0.6 });
        barObserver.observe(bar);
      }
    });

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
