import type { ReactNode } from "react";
import { cn } from "../ui/utils";

type SectionHeaderProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "flex items-center gap-3 mb-4",
            align === "center" && "justify-center",
          )}
        >
          <span className="h-px w-8 bg-[var(--gold)]" />
          <span className="eyebrow text-[var(--gold)]">{eyebrow}</span>
        </div>
      )}
      <h2 className="text-balance">{title}</h2>
      {description && (
        <p className="mt-5 text-[1.0625rem] leading-relaxed text-muted-foreground text-pretty">
          {description}
        </p>
      )}
    </div>
  );
}
