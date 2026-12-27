"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqContent } from "@/types/content";

export function FAQAccordion({ items }: { items: FaqContent[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="faq-list">
      {items.map((item, index) => {
        const expanded = open === index;
        return (
          <div className={`faq-item ${expanded ? "is-open" : ""}`} key={item.question}>
            <h3>
              <button type="button" aria-expanded={expanded} onClick={() => setOpen(expanded ? null : index)}>
                <span>{item.question}</span><ChevronDown size={20} />
              </button>
            </h3>
            {expanded && <div className="faq-answer"><p>{item.answer}</p></div>}
          </div>
        );
      })}
    </div>
  );
}
