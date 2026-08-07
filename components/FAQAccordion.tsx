"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  items: FAQItem[];
}

export default function FAQAccordion({ items }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-4 max-w-4xl mx-auto">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={item.question}
            className="border border-gray-150 bg-white transition-premium overflow-hidden"
          >
            <button
              onClick={() => toggleItem(index)}
              className="w-full flex items-center justify-between p-6 md:p-8 text-left focus:outline-none group"
              aria-expanded={isOpen}
            >
              <h3 className="text-base md:text-lg font-bold uppercase tracking-tight text-primary group-hover:text-accent transition-colors duration-250 pr-4">
                {item.question}
              </h3>
              <div className="shrink-0 p-1.5 border border-gray-100 rounded-none group-hover:border-accent/40 group-hover:text-accent transition-colors duration-250">
                {isOpen ? (
                  <Minus className="w-4 h-4" />
                ) : (
                  <Plus className="w-4 h-4" />
                )}
              </div>
            </button>

            <div
              className={`transition-all duration-350 ease-in-out ${
                isOpen ? "max-h-[300px] border-t border-gray-50" : "max-h-0"
              }`}
            >
              <div className="p-6 md:p-8 pt-0 md:pt-0 text-sm md:text-base leading-relaxed text-muted font-light">
                <p className="mt-4">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
