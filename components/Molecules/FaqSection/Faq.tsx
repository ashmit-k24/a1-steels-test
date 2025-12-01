import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SanitizeHtml } from "@/utils/sanitizeHtml";

type FaqItem = {
  question: string;
  answer: string; // may contain HTML
};

interface FaqProps {
  items?: FaqItem[];
}

const Faq: React.FC<FaqProps> = ({ items = [] }) => {
  if (!items.length) return null;

  return (
    <section className="Faq">
      <Accordion type="single" collapsible>
        {items.map((faq, i) => (
          <AccordionItem
            key={`faq-${i}`}
            value={`item-${i + 1}`}
            className="bg-[#F0F0F0] py-3 px-4 md:px-10 rounded-2xl border-0 mb-5"
          >
            <AccordionTrigger className="decoration-0 text-left">
              <h3 className="text-[18px] md:text-[20px]">{faq.question}</h3>
            </AccordionTrigger>
            <AccordionContent className="mt-5">
              <div
                className="text-black/80 text-[16px] space-y-3"
                dangerouslySetInnerHTML={{
                  __html: SanitizeHtml ? SanitizeHtml(faq.answer) : faq.answer,
                }}
              />
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
};

export default Faq;
