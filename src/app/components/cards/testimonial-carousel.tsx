import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import type { Testimonial } from "../../data/site";
import { cn } from "../ui/utils";

export function TestimonialCarousel({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();

  const go = useCallback(
    (dir: number) => setIndex((i) => (i + dir + items.length) % items.length),
    [items.length],
  );

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % items.length), 7000);
    return () => clearInterval(t);
  }, [items.length, reduce]);

  const active = items[index];

  return (
    <div className="relative mx-auto max-w-3xl text-center">
      <Quote className="mx-auto mb-8 size-10 text-[var(--accent)]/40" />
      <div className="min-h-[200px] md:min-h-[180px]">
        <AnimatePresence mode="wait">
          <motion.blockquote
            key={index}
            initial={{ opacity: 0, y: reduce ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : -16 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-serif text-2xl leading-snug text-foreground md:text-[1.75rem]">
              “{active.quote}”
            </p>
            <footer className="mt-7">
              <div className="font-medium text-foreground">{active.name}</div>
              <div className="text-sm text-muted-foreground">{active.title}</div>
            </footer>
          </motion.blockquote>
        </AnimatePresence>
      </div>

      <div className="mt-10 flex items-center justify-center gap-4">
        <button
          onClick={() => go(-1)}
          aria-label="Previous testimonial"
          className="flex size-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <ChevronLeft className="size-5" />
        </button>
        <div className="flex items-center gap-2">
          {items.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to testimonial ${i + 1}`}
              onClick={() => setIndex(i)}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                i === index ? "w-6 bg-[var(--accent)]" : "w-2 bg-[var(--stone)]",
              )}
            />
          ))}
        </div>
        <button
          onClick={() => go(1)}
          aria-label="Next testimonial"
          className="flex size-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>
    </div>
  );
}
