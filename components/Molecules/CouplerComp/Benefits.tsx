import { SanitizeHtml } from "@/utils/sanitizeHtml";
import Image from "next/image";
import React from "react";

interface BenefitsProps {
  data: {
    acf: {
      benefits_of_using_couplers?: {
        heading?: string;
        card?: {
          icon?: {
            url: string;
            title?: string;
            alt?: string;
          };
          content?: string;
        }[];
      };
    };
  };
}

const Benefits: React.FC<BenefitsProps> = ({ data }) => {
  const section = data?.acf?.benefits_of_using_couplers;
  if (!section) return null;

  const { heading = "", card = [] } = section;

  return (
    <section className="Benefits sec_padding bg-[#fdefef]">
      <div className="container">
        {heading && (
          <h2
            className="section-title-h2 uppercase"
            dangerouslySetInnerHTML={{ __html: SanitizeHtml(heading) }}
          />
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 lg:gap-7 mt-14">
          {card.map((item, index) => {
            const iconUrl = item.icon?.url;
            const iconAlt =
              item.icon?.alt || item.icon?.title || "Benefit icon";
            const content = item.content || "";

            return (
              <div
                key={index}
                className="item-grid bg-white text-center rounded-[24px] py-[30px] lg:py-[47px] px-3 lg:px-5"
              >
                {iconUrl && (
                  <Image
                    src={iconUrl}
                    height={40}
                    width={40}
                    alt={iconAlt}
                    className="h-auto w-auto object-contain mx-auto"
                  />
                )}
                {content && (
                  <div
                    className="text-base lg:text-[20px] mt-4 leading-[130%]"
                    dangerouslySetInnerHTML={{ __html: SanitizeHtml(content) }}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
