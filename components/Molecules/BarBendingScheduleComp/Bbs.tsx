"use client";

import { SanitizeHtml } from "@/utils/sanitizeHtml";
import React from "react";

// Card type
type BbsCardProps = {
  heading: string;
  content: string;
};

// Card Component
const BbsCard: React.FC<BbsCardProps> = ({ heading, content }) => (
  <div className="bg-[#D1E7E1] w-full py-12 rounded-xl flex flex-col items-center justify-center px-3 lg:px-6">
    <h3 className="font-semibold text-[24px]">{heading}</h3>
    <p className="text-base lg:text-[18px] text-center lg:text-left leading-[130%] mt-3">
      {content}
    </p>
  </div>
);

interface BbsSectionProps {
  data: {
    acf: {
      using_your_bbs?: {
        heading?: string;
        content?: string; // HTML
        card?: { heading: string; content: string }[];
      };
    };
  };
}

const BbsSection: React.FC<BbsSectionProps> = ({ data }) => {
  const section = data?.acf?.using_your_bbs;
  if (!section) return null;

  const { heading = "", content = "", card = [] } = section;

  const firstRow = card.slice(0, 3);
  const secondRow = card.slice(3);

  return (
    <section className="sec_padding">
      <div className="container">
        {/* Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-wide">
            {heading}
          </h2>

          {/* Dynamic HTML content */}
          {content && (
            <p
              className="text-black-600 max-w-xl mx-auto mt-3 leading-relaxed text-[18px]"
              dangerouslySetInnerHTML={{ __html: SanitizeHtml(content) }}
            />
          )}
        </div>

        {/* First row (3 cards) */}
        {firstRow.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mb-4 max-w-4xl mx-auto">
            {firstRow.map((item, index) => (
              <BbsCard
                key={index}
                heading={item.heading}
                content={item.content}
              />
            ))}
          </div>
        )}

        {/* Second row (remaining cards) */}
        {secondRow.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            {secondRow.map((item, index) => (
              <BbsCard
                key={index}
                heading={item.heading}
                content={item.content}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default BbsSection;
