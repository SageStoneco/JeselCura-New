import { cn } from "@/lib/utils";

type WordmarkProps = {
  tone?: "light" | "dark";
  className?: string;
};

/**
 * The Jesel Cura wordmark in the Moonlit Tide kit: a Mango disc with a Sunset
 * Coral "moon" over the JC monogram (Cancer, ruled by the moon), then the name
 * in Bricolage condensed caps. Built from markup rather than an image so it
 * stays crisp at any size and picks up the page font. `tone="dark"` is for
 * Moon Pearl grounds, `tone="light"` for Deep Sea ones.
 */
export function Wordmark({ tone = "dark", className }: WordmarkProps) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <span aria-hidden="true" className="relative flex size-10 shrink-0 items-center justify-center rounded-full bg-mango sm:size-11">
        <span className="absolute right-[5px] top-[5px] size-[45%] rounded-full bg-coral" />
        <span className="relative font-heading text-[1.05rem] font-extrabold uppercase tracking-tight text-sea [font-stretch:75%]">JC</span>
      </span>
      <span className={cn("font-heading text-[1.7rem] font-extrabold uppercase leading-none tracking-[-0.02em] [font-stretch:75%] sm:text-[1.85rem]", tone === "dark" ? "text-sea" : "text-pearl")}>
        Jesel <span className="text-coral">Cura</span>
      </span>
    </span>
  );
}
