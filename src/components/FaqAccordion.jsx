import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function FaqAccordion({ items = [] }) {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <div className="mx-auto max-w-4xl space-y-4">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const badgeNumber = item.number || String(idx + 1).padStart(2, "0");

        return (
          <div
            key={item.question}
            className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
              isOpen
                ? "border-amberBrand/60 bg-amberBrand-soft shadow-soft"
                : "border-slate-200/80 bg-white hover:border-royal/30 hover:shadow-soft"
            }`}
          >
            <button
              type="button"
              onClick={() => toggle(idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-7"
            >
              <div className="flex items-center gap-4">
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-heading text-sm font-bold transition-colors ${
                    isOpen
                      ? "bg-amberBrand text-navy-deep shadow-sm"
                      : "bg-royal-soft text-royal"
                  }`}
                >
                  {badgeNumber}
                </span>
                <span className="font-heading text-base font-semibold text-navy-deep sm:text-lg">
                  {item.question}
                </span>
              </div>

              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                  isOpen
                    ? "rotate-180 bg-amberBrand/20 text-navy-deep"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                <ChevronDown className="h-5 w-5" />
              </span>
            </button>

            <div
              className={`grid transition-all duration-300 ease-in-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-5 pb-6 pl-[4.75rem] pr-6 text-sm leading-relaxed text-slate-700 sm:px-7 sm:pl-[5.5rem] sm:text-base">
                  {item.answer}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}