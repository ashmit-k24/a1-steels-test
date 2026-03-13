import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SanitizeHtml } from "@/utils/sanitizeHtml";
import Image from "next/image";
import React from "react";

interface BuildWithImage {
  url: string;
  title?: string;
  alt?: string;
}

interface BuildWithListItem {
  item: string;
}

interface BuildWithAccordionItem {
  heading: string;
  description: string;
  list: BuildWithListItem[];
  image: BuildWithImage;
}

interface BuildWithA1Steels {
  heading?: string; // will contain <br>
  accordion?: BuildWithAccordionItem[];
}

interface ACFFields {
  build_with_a1_steels?: BuildWithA1Steels;
  [key: string]: unknown;
}

interface EveryStructureProps {
  data: {
    acf: ACFFields;
  };
}

const EveryStructure: React.FC<EveryStructureProps> = ({ data }) => {
  const buildWith = data?.acf?.build_with_a1_steels;

  if (!buildWith || !buildWith.accordion || buildWith.accordion.length === 0) {
    return null;
  }

  const headingHtml =
    buildWith.heading ||
    "Build with A1 Steels <br> Engineered for Every Structure";

  return (
    <section className="sec_padding EveryStructure">
      <div className="container">
        {/* Heading with <br> coming from ACF */}
        <h2
          className="section-title-h2 mb-14 text-center"
          dangerouslySetInnerHTML={{ __html: SanitizeHtml(headingHtml) }}
        />

        <Accordion type="single" collapsible className="w-full">
          {buildWith.accordion.map((item, index) => {
            const numberLabel = String(index + 1).padStart(2, "0");

            return (
              <AccordionItem
                key={`${item.heading}-${index}`}
                value={`item-${index + 1}`}
              >
                <AccordionTrigger className="text-[20px] md:text-[24px] lg:text-[32px] flex justify-between">
                  {numberLabel} {item.heading}
                </AccordionTrigger>

                <AccordionContent>
                  <div className="flex flex-col md:flex-row gap-10">
                    {/* Text side */}
                    <div className="md:w-1/2">
                      <p className="text-[16px]">{item.description}</p>

                      {item.list && item.list.length > 0 && (
                        <ul className="grid grid-cols-2 gap-3 w-7/12 mt-10">
                          {item.list.map((li, liIndex) => (
                            <li key={`${li.item}-${liIndex}`}>{li.item}</li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {/* Image side */}
                    <div className="md:w-1/2">
                      <Image
                        src={item.image.url}
                        height={263}
                        width={675}
                        alt={item.image.alt || item.image.title || item.heading}
                        className="h-[300px] w-full object-cover rounded-lg"
                      />
                    </div>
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

export default EveryStructure;
