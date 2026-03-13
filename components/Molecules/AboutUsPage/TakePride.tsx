import { SanitizeHtml } from "@/utils/sanitizeHtml";
import Image from "next/image";
import React from "react";

interface TakePrideProps {
  data: {
    acf: {
      take_pride?: {
        heading?: string;
        middle_image?: {
          url: string;
          title?: string;
          alt?: string;
        };
        card?: {
          icon?: {
            url: string;
            title?: string;
            alt?: string;
          };
          content: string; // HTML string
        }[];
      };
    };
  };
}

const TakePride: React.FC<TakePrideProps> = ({ data }) => {
  const takePride = data?.acf?.take_pride;
  if (!takePride) return null;

  const cards = takePride.card ?? [];
  const leftCards = cards.slice(0, 2);
  const rightCards = cards.slice(2, 4);
  const middleImage = takePride.middle_image;

  return (
    <section className="TakePride sec_padding">
      <div className="container">
        {/* Heading from ACF (supports <br> etc.) */}
        <h2
          className="section-title-h2 uppercase mb-14 text-center"
          dangerouslySetInnerHTML={{
            __html: SanitizeHtml(takePride.heading ?? ""),
          }}
        />

        {/* Responsive grid: 1 col on mobile, 3 cols on large screens */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          <div className="pride-card flex flex-col justify-between">
            {leftCards.map((card, index) => (
              <div
                key={`left-${index}`}
                className="inner_item rounded-[22px] p-6 flex flex-col shadow-[0px_4px_19.1px_0px_#0079561A]"
              >
                {card.icon?.url && (
                  <Image
                    src={card.icon.url}
                    alt={card.icon.alt || card.icon.title || "Pride icon"}
                    width={80}
                    height={80}
                    className="mb-2 h-[80px] w-[80px] object-contain"
                  />
                )}
                <div
                  className="text-base font-normal mt-[54px] text-[#000000] leading-[130%]"
                  dangerouslySetInnerHTML={{
                    __html: SanitizeHtml(card.content),
                  }}
                />
              </div>
            ))}
          </div>

          <div className="pride-card hidden lg:block">
            {middleImage?.url && (
              <Image
                src={middleImage.url}
                alt={middleImage.alt || middleImage.title || "Take pride image"}
                width={418}
                height={537}
                className="h-auto w-full object-cover rounded-[22px]"
              />
            )}
          </div>

          <div className="pride-card flex flex-col justify-between">
            {rightCards.map((card, index) => (
              <div
                key={`right-${index}`}
                className="inner_item rounded-[22px] p-6 flex flex-col shadow-[0px_4px_19.1px_0px_#0079561A]"
              >
                {card.icon?.url && (
                  <Image
                    src={card.icon.url}
                    alt={card.icon.alt || card.icon.title || "Pride icon"}
                    width={80}
                    height={80}
                    className="mb-2 h-[80px] w-[80px] object-contain"
                  />
                )}
                <div
                  className="text-base font-normal mt-[54px] text-[#000000] leading-[130%]"
                  dangerouslySetInnerHTML={{
                    __html: SanitizeHtml(card.content),
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TakePride;
