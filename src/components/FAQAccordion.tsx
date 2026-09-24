"use client";

import { useState } from "react";

/**
 * `headingLevel` keeps the document outline correct wherever the list is used:
 * h3 under a section h2 on the homepage, h2 directly under the h1 on /faq.
 */
export function FAQAccordion({
  items,
  headingLevel = 3,
}: {
  items: { q: string; a: string }[];
  headingLevel?: 2 | 3;
}) {
  const [openItems, setOpenItems] = useState<Record<number, boolean>>({ 0: true });
  const Heading = (headingLevel === 2 ? "h2" : "h3") as "h2" | "h3";

  return (
    <div className="grid gap-3">
      {items.map((item, index) => {
        const answerId = `faq-answer-${index}`;
        const buttonId = `faq-question-${index}`;
        const isOpen = openItems[index] ?? false;
        return (
          <article key={item.q} className="surface overflow-hidden">
            <Heading>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={answerId}
                className="type-card-body flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-plum transition hover:bg-lavender/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum"
                onClick={() => setOpenItems((current) => ({ ...current, [index]: !isOpen }))}
              >
                {item.q}
                <span aria-hidden className={`text-xl leading-none text-coral-deep transition-transform duration-300 ease-[var(--ease-out-quint)] ${isOpen ? "rotate-45" : ""}`}>+</span>
              </button>
            </Heading>
            <div id={answerId} role="region" aria-labelledby={buttonId} hidden={!isOpen} className="pop-in type-card-body px-5 pb-5 text-muted">
              <p>{item.a}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
