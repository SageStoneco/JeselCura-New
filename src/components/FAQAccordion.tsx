"use client";

import { useState } from "react";

export function FAQAccordion({ items }: { items: { q: string; a: string }[] }) {
  const [openItems, setOpenItems] = useState<Record<number, boolean>>({});

  return (
    <section aria-label="Frequently Asked Questions" className="grid gap-3">
      {items.map((item, index) => {
        const answerId = `faq-answer-${index}`;
        const isOpen = openItems[index] ?? true;
        return (
          <article key={item.q} className="surface overflow-hidden">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={answerId}
                className="type-card-body flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-charcoal transition hover:bg-sage-soft/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                onClick={() => setOpenItems((current) => ({ ...current, [index]: !isOpen }))}
              >
                {item.q}
                <span aria-hidden className="text-xl text-gold">{isOpen ? "−" : "+"}</span>
              </button>
            </h3>
            <div id={answerId} hidden={!isOpen} className="type-card-body px-5 pb-5 text-charcoal/70">
              <p>{item.a}</p>
            </div>
          </article>
        );
      })}
    </section>
  );
}
