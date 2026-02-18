"use client";

import { useState } from "react";

type FAQItem = {
  question: string;
  answer: string;
};

type FAQAccordionProps = {
  items: FAQItem[];
};

export function FAQAccordion({ items }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const open = openIndex === index;
        return (
          <article key={item.question} className="rounded-2xl border border-slate-200 bg-white">
            <button
              type="button"
              onClick={() => setOpenIndex(open ? -1 : index)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              aria-expanded={open}
            >
              <span className="text-base font-semibold text-slate-900">{item.question}</span>
              <span className="text-lg font-semibold text-slate-500">{open ? "-" : "+"}</span>
            </button>
            {open ? <p className="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-slate-700">{item.answer}</p> : null}
          </article>
        );
      })}
    </div>
  );
}
