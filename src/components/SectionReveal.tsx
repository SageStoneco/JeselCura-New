import type { ReactNode } from "react";

/**
 * Plain wrapper. Scroll motion now lives in CSS (.stagger, .rule-draw in
 * globals.css) and runs on scroll timelines, so nothing here hides content
 * while waiting for JavaScript. Kept so existing call sites stay valid.
 */
export function SectionReveal({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={className}>{children}</div>;
}
