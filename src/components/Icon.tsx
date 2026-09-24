import { icons, starPath, type IconName } from "@/lib/icons";
import { cn } from "@/lib/utils";

/** Decorative line icon. Color comes from `currentColor`, so set it with a text-* class. */
export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("icon-draw size-5 shrink-0", className)}
    >
      {icons[name].map((shape, index) => {
        if ("d" in shape) return <path key={index} d={shape.d} pathLength={1} />;
        if ("circle" in shape) {
          const [cx, cy, r] = shape.circle;
          return <circle key={index} cx={cx} cy={cy} r={r} pathLength={1} />;
        }
        const [x, y, width, height, rx] = shape.rect;
        return <rect key={index} x={x} y={y} width={width} height={height} rx={rx} pathLength={1} />;
      })}
    </svg>
  );
}

/** A row of filled stars with the numeric rating read out for screen readers. */
export function Stars({ rating, className }: { rating: number; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5", className)}>
      <span className="inline-flex text-gold" aria-hidden>
        {Array.from({ length: 5 }, (_, index) => (
          <svg key={index} viewBox="0 0 24 24" className="size-4" fill="currentColor">
            <path d={starPath} />
          </svg>
        ))}
      </span>
      <span className="font-mono text-xs font-semibold tabular-nums">
        <span className="sr-only">Rated </span>
        {rating.toFixed(1)}
        <span className="sr-only"> out of 5</span>
      </span>
    </span>
  );
}
