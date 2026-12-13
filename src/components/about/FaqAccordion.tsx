import { ChevronDown } from 'lucide-react';
import { useId, useState } from 'react';

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className="divide-y divide-[#E8DDD0] rounded-md border border-[#E8DDD0] bg-white shadow-[0_4px_24px_-6px_rgba(74,14,23,0.08)]">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const buttonId = `${baseId}-btn-${index}`;
        const panelId = `${baseId}-panel-${index}`;

        return (
          <div key={item.question}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-ivory/60 sm:px-7 sm:py-5"
              >
                <span className="font-serif text-xl font-semibold leading-snug text-ink">
                  {item.question}
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className={[
                    'h-5 w-5 shrink-0 text-gold transition-transform duration-200',
                    isOpen ? 'rotate-180 text-maroon' : '',
                  ].join(' ')}
                />
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="border-t border-gold-hairline/60 bg-ivory/40 px-5 py-4 text-sm leading-relaxed text-ink-muted sm:px-7 sm:py-5"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
