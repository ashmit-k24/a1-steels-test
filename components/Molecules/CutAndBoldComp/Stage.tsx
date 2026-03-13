import { SanitizeHtml } from "@/utils/sanitizeHtml";
import React from "react";

interface StageCard {
  heading: string;
  number?: string;
  content: string;
}

interface StagesData {
  heading?: string;
  description?: string;
  card?: StageCard[];
}

interface StageProps {
  data: {
    acf: {
      stages?: StagesData;
      [key: string]: unknown;
    };
  };
}

const Stage: React.FC<StageProps> = ({ data }) => {
  const stages = data?.acf?.stages;

  // If no stages data, don't render the section (or you can return a fallback)
  if (!stages || !stages.card || stages.card.length === 0) {
    return null;
  }

  const heading = stages.heading || "Stages";
  const description =
    stages.description ||
    "After BBS approval, A1 Steels handles the entire cut & bend process in-house, ensuring precision, speed, and top quality.";

  return (
    <section className="Stage sec_padding">
      <div className="container">
        {/* Heading */}
        <h2 className="uppercase section-title-h2">{heading}</h2>

        {/* Description (HTML-safe if needed) */}
        <p
          className="text-[20px] mt-4"
          dangerouslySetInnerHTML={{ __html: SanitizeHtml(description) }}
        />

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mt-10">
          {stages.card.map((card, index) => (
            <div
              key={index}
              className="grid-item relative bg-theme/10 rounded-[24px] px-[15px] pt-8 pb-5"
            >
              <h3 className="text-[20px] mb-7 text-theme uppercase font-medium">
                {card.heading}
              </h3>
              <p className="max-w-[230px]">{card.content}</p>
              <h4 className="absolute right-3 -top-4 text-[82px] text-theme">
                {card.number || index + 1}
              </h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stage;
