import { cn } from "@/lib/utils";

/**
 * The Signal Ring - the brand's load-bearing motif.
 *
 * One open ring, never three separate accents: the arcs run coral -> gold -> teal
 * in that order with a single ~60deg opening, because the work of customer success
 * is never "100% done". Geometry matches the official monogram artwork exactly
 * (mid-radius 0.304 and stroke 0.089 of the square; coral 200deg to 330deg,
 * gold 330deg to 20deg, teal 20deg to 140.3deg), so this accent and the logo are the same mark.
 *
 * Do not reorder or recolor the arcs - see the Continuous Signal Rule in DESIGN.md.
 */
export function SignalRing({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 200 200" className={cn("block", className)}>
      <path
        d="M42.867 79.205A60.8 60.8 0 0 1 152.654 69.6"
        pathLength={1}
        fill="none"
        stroke="#FF5D73"
        strokeWidth="17.8"
      />
      <path
        d="M152.654 69.6A60.8 60.8 0 0 1 157.133 120.795"
        pathLength={1}
        fill="none"
        stroke="#FFB627"
        strokeWidth="17.8"
      />
      <path
        d="M157.133 120.795A60.8 60.8 0 0 1 53.221 138.837"
        pathLength={1}
        fill="none"
        stroke="#00B8A9"
        strokeWidth="17.8"
      />
    </svg>
  );
}
