import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Section kicker in the brand "data voice" (IBM Plex Mono via .eyebrow).
 * The Signal Ring glyph is rendered by the .eyebrow::before rule in globals.css,
 * so this is a thin semantic wrapper. Pass className (e.g. "text-gold") to
 * recolor the label on dark bands; the ring keeps its coral→gold→teal order.
 */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("eyebrow", className)}>{children}</p>;
}
