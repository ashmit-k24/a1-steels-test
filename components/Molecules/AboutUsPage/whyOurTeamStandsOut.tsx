import Image from "next/image";
import React from "react";

interface WhyOurTeamStandsOutProps {
  data: {
    acf: {
      why_our_team?: {
        heading?: string;
        card?: {
          image?: {
            url: string;
            title?: string;
            alt?: string;
          };
          content: string;
        }[];
      };
    };
  };
}

const WhyOurTeamStandsOut: React.FC<WhyOurTeamStandsOutProps> = ({ data }) => {
  const section = data?.acf?.why_our_team;
  const cards = section?.card ?? [];

  if (!section || cards.length === 0) return null;

  return (
    <section className="WhyOurTeamStandsOut bg-[#F0F0F0] sec_padding">
      <div className="container">
        <h2 className="uppercase section-title-h2 mb-14 text-center">
          {section.heading || "why our team stands out"}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 px-3 md:px-0">
          {cards.map((item, index) => {
            const img = item.image;
            const isLast = index === cards.length - 1;

            return (
              <div key={index} className="grid-item">
                {img?.url && (
                  <Image
                    src={img.url}
                    alt={img.alt || img.title || "Why our team image"}
                    width={300}
                    height={210}
                    className="h-[230px] w-full object-cover object-center"
                  />
                )}
                <div
                  className={`content bg-white py-3 px-7 min-h-[66px] text-center leading-[130%] ${
                    !isLast ? "md:border-r md:border-[#007956]" : ""
                  }`}
                >
                  {item.content}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyOurTeamStandsOut;
