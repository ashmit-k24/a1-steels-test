import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SanitizeHtml } from "@/utils/sanitizeHtml";
import React from "react";

interface FAQItem {
  question: string;
  answer: string; // HTML string from ACF
}

interface FAQBlock {
  heading?: string;
  // NOTE: backend key is "accordian" (typo), so we follow that
  accordian?: FAQItem[];
}

interface ACFFields {
  faq?: FAQBlock;
  [key: string]: unknown;
}

interface FaqsProps {
  data: {
    acf?: ACFFields;
  };
}

const Faqs: React.FC<FaqsProps> = ({ data }) => {
  const acf = data?.acf;
  const faq = acf?.faq;

  if (!faq || !faq.accordian || faq.accordian.length === 0) {
    return null;
  }

  const heading = faq.heading || "Frequently Asked Questions";

  return (
    <section className="Faqs sec_padding">
      <div className="container">
        <h2 className="section-title-h2 text-center">{heading || ""}</h2>

        <Accordion
          type="single"
          defaultValue="item-1"
          collapsible
          className="lg:w-10/12 mx-auto mt-14"
        >
          {faq.accordian.map((item, index) => {
            const numberLabel = String(index + 1).padStart(2, "0");

            return (
              <AccordionItem
                key={`${item.question}-${index}`}
                value={`item-${index + 1}`}
              >
                <AccordionTrigger className="text-[18px] md:text-[24px] text-[#202020] py-6 px-4 flex justify-between text-left">
                  <span className="mr-1 font-medium">{numberLabel}</span>
                  <span className="flex-1 ">{item.question || ""}</span>
                </AccordionTrigger>

                <AccordionContent>
                  <div className="text-[16px] leading-relaxed faq-answer px-3 text-[#3C3C43D9] w-11/12 mx-auto">
                    <div
                      dangerouslySetInnerHTML={{
                        __html: SanitizeHtml(item.answer),
                      }}
                    />
                  </div>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </div>
    </section>
  );
};

export default Faqs;
