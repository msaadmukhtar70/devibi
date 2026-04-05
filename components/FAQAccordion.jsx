'use client';

import { useId, useState } from "react";

export default function FAQAccordion({
  items,
  defaultOpenIndex = null,
  containerClassName = "space-y-0 divide-y divide-colorCodGray/20",
  itemClassName = "py-2",
  buttonClassName = "w-full flex items-center justify-between gap-6 py-4 text-left font-raleway text-[18px] font-semibold text-black transition-colors hover:text-colorOrangyRed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-colorOrangyRed focus-visible:ring-offset-2 rounded",
  panelClassName = "",
  answerClassName = "pb-4 pr-8 font-dmSans text-[15px] text-colorCodGray",
  iconClassName = "text-colorOrangyRed text-[24px]",
}) {
  const [openIndex, setOpenIndex] = useState(defaultOpenIndex);
  const idBase = useId().replace(/:/g, "");

  return (
    <div className={containerClassName}>
      {items.map((item, index) => {
        const question = item.question ?? item.q;
        const answer = item.answer ?? item.a;
        const isOpen = openIndex === index;
        const answerId = `${idBase}-answer-${index}`;
        const buttonId = `${idBase}-button-${index}`;

        return (
          <div key={question ?? index} className={itemClassName}>
            <button
              type="button"
              id={buttonId}
              className={buttonClassName}
              aria-expanded={isOpen}
              aria-controls={answerId}
              onClick={() => setOpenIndex(isOpen ? null : index)}
            >
              <span>{question}</span>
              <span
                aria-hidden="true"
                className={`${iconClassName} transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}
              >
                +
              </span>
            </button>
            <div
              id={answerId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid overflow-hidden transition-all duration-300 ${isOpen ? "grid-rows-[1fr] pt-1" : "grid-rows-[0fr]"} ${panelClassName}`}
            >
              <div className="min-h-0">
                <p className={answerClassName}>{answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
