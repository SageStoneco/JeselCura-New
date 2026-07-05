"use client";

import * as Accordion from "@radix-ui/react-accordion";

export function FAQAccordion({ items }: { items: { q: string; a: string }[] }) {
  return (
    <Accordion.Root type="single" collapsible className="grid gap-3">
      {items.map((item, index) => (
        <Accordion.Item key={item.q} value={`item-${index}`} className="surface overflow-hidden">
          <Accordion.Header>
            <Accordion.Trigger className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-charcoal transition hover:bg-sage-soft/50">
              {item.q}
              <span aria-hidden className="text-xl text-gold">+</span>
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="px-5 pb-5 text-sm leading-7 text-charcoal/68">
            {item.a}
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
