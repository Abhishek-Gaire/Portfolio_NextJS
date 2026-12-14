"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

import { Reveal } from "@/components/primitives/Reveal";
import { SectionHead } from "@/components/primitives/SectionHead";
import { HOME_FAQ } from "@/lib/faq";
import { cn } from "@/lib/utils";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-shell px-6">
        <Reveal>
          <SectionHead
            id="faq-heading"
            eyebrow="FAQ"
            title="Questions, answered"
            lede="The things people usually ask before we start. Anything missing, send it through the contact page."
          />
        </Reveal>

        <Reveal>
          <ul className="max-w-3xl border-t border-line">
            {HOME_FAQ.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `faq-panel-${index}`;
              const triggerId = `faq-trigger-${index}`;

              return (
                <li key={item.question} className="border-b border-line">
                  <button
                    type="button"
                    id={triggerId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left"
                  >
                    <span className="text-base font-medium text-hi">
                      {item.question}
                    </span>
                    <Plus
                      aria-hidden="true"
                      className={cn(
                        "size-4 shrink-0 text-mid transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                        isOpen && "rotate-45 text-accent",
                      )}
                    />
                  </button>
                  {isOpen ? (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className="fade-up pb-5 pr-8"
                    >
                      <p className="max-w-prose text-sm text-pretty text-mid">
                        {item.answer}
                      </p>
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
