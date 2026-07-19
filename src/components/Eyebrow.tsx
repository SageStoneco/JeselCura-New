import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Section kicker in the brand "data voice" (IBM Plex Mono via .eyebrow),
 * paired with the Signal Ring glyph. Pass className (e.g. "text-gold") to
 * recolor the label on dark bands; the ring keeps its coral→gold→teal order.
 */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("eyebrow inline-flex items-center gap-2", className)}>
      <svg aria-hidden viewBox="0 0 200 200" className="h-3.5 w-3.5 shrink-0 -rotate-[20deg]">
        <circle cx="100" cy="100" r="76" fill="none" stroke="#FF5D73" strokeWidth="26" strokeDasharray="120 1000" strokeDashoffset="0" />
        <circle cx="100" cy="100" r="76" fill="none" stroke="#FFB627" strokeWidth="26" strokeDasharray="120 1000" strokeDashoffset="-150" />
        <circle cx="100" cy="100" r="76" fill="none" stroke="#00B8A9" strokeWidth="26" strokeDasharray="120 1000" strokeDashoffset="-300" />
      </svg>
      <span>{children}</span>
    </p>
  );
}
