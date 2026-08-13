"use client";

import { useState } from "react";
import { faqs } from "@/lib/content";
import { ChevronDownIcon } from "@/components/common/Icons";

/** AGC: Acordeon de preguntas frecuentes. Solo un panel abierto a la vez. */
export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-white/10 border-y border-white/10">
      {faqs.map((faq, index) => {
        const open = openIndex === index;
        return (
          <div key={faq.question}>
            <h3>
              <button
                type="button"
                onClick={() => setOpenIndex(open ? null : index)}
                aria-expanded={open}
                className="flex w-full items-center justify-between gap-6 py-5 text-left transition hover:text-ember"
              >
                <span className="font-display text-lg uppercase tracking-[0.03em] text-white">
                  {faq.question}
                </span>
                <ChevronDownIcon
                  className={`h-4 w-4 shrink-0 text-ember transition-transform duration-300 ${
                    open ? "rotate-180" : ""
                  }`}
                />
              </button>
            </h3>
            <div
              className={`grid transition-all duration-300 ease-out ${
                open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="pb-5 pr-10 text-sm leading-relaxed text-steel-200">{faq.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
