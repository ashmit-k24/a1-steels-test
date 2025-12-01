import Image from "next/image";
import React from "react";
import Faq from "./Faq";
import { SanitizeHtml } from "@/utils/sanitizeHtml";
import { IMAGE_URLS } from "@/constants/images.constants";

type FaqImage = {
  url?: string;
  title?: string;
  alt?: string;
};

type FaqItem = {
  question: string;
  answer: string; // HTML
};

interface FaqSectionProps {
  data: {
    acf: {
      faq?: {
        heading?: string; // may include <br>
        image?: FaqImage;
        faq_section?: FaqItem[]; // the array you showed
      };
    };
  };
}

const FaqSection: React.FC<FaqSectionProps> = ({ data }) => {
  const section = data?.acf?.faq;
  if (!section) return null;

  const {
    heading = "Frequently Asked Questions",
    image,
    faq_section = [],
  } = section;

  return (
    <section className="FaqSection sec_padding">
      <div className="container">
        <div className="flex gap-6 flex-col md:flex-row">
          <div className="md:w-1/2 w-full">
            <h2
              className="section-title-h2 uppercase"
              dangerouslySetInnerHTML={{
                __html: SanitizeHtml ? SanitizeHtml(heading) : heading,
              }}
            />
            <Image
              src={image?.url || IMAGE_URLS.PLACEHOLDER}
              alt={image?.alt || image?.title || "FAQ Image"}
              title={image?.title || "FAQ Image"}
              width={1000}
              height={1000}
              className="mt-10 rounded-2xl h-[300px] md:h-[526px] w-full object-cover"
              priority
            />
          </div>

          <div className="md:w-1/2 w-full">
            <Faq items={faq_section} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
