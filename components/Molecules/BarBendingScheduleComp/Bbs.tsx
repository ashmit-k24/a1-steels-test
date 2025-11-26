"use client";

import React from "react";

// Type for a single BBS item
type BbsItem = {
  title: string;
  text: string;
};

// Props for the BbsCard component
type BbsCardProps = BbsItem;

const BbsCard: React.FC<BbsCardProps> = ({ title, text }) => (
  <div className="bg-[#D1E7E1] w-full h-[110px] rounded-xl flex flex-col items-center justify-center shadow-sm px-6">
    <h3 className="font-semibold" style={{ fontSize: "24px" }}>
      {title}
    </h3>
    <p className="text-black-700" style={{ fontSize: "18px" }}>
      {text}
    </p>
  </div>
);

const BbsSection: React.FC = () => {
  const firstRow: BbsItem[] = [
    { title: "Bar Number", text: "ID for tracking" },
    { title: "Shape", text: "Geometry as per drawing" },
    { title: "Size", text: "Bar diameter in mm" },
  ];

  const secondRow: BbsItem[] = [
    { title: "Length", text: "Exact cutting size" },
    { title: "Quantity", text: "Number of pieces" },
    { title: "Type", text: "Main bar, stirrup, etc." },
    { title: "Code", text: "Shape references" },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        {/* Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-wide">
            BBS (BAR BENDING SCHEDULE)
          </h2>
          <p className="text-black-600 max-w-xl mx-auto mt-3 leading-relaxed text-[18px]">
            Using your BBS, we fabricate steel off-site and
            <br />
            deliver ready-to-place bars with precision.
          </p>
        </div>

        {/* First grid (3 items) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mb-4 max-w-4xl mx-auto">
          {firstRow.map((item, index) => (
            <BbsCard key={index} {...item} />
          ))}
        </div>

        {/* Second grid (4 items) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          {secondRow.map((item, index) => (
            <BbsCard key={index} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BbsSection;
