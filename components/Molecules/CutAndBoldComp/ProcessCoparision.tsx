import { SanitizeHtml } from "@/utils/sanitizeHtml";
import { Check, X } from "lucide-react";
import React from "react";

interface TableHeadItem {
  heading: string;
}

interface TableBodyItem {
  data: string;
  row_item: boolean;
  row_item_2: boolean;
}

interface ProcessComparisonConfig {
  heading?: string;
  tabular_formate?: {
    table_head?: TableHeadItem[];
    table_body?: TableBodyItem[];
  };
}

interface ProcessCoparisionProps {
  data: {
    acf: {
      process_comparison?: ProcessComparisonConfig;
      // other ACF fields...
    };
  };
}

const ProcessCoparision: React.FC<ProcessCoparisionProps> = ({ data }) => {
  const processComparison = data?.acf?.process_comparison;

  const heading = processComparison?.heading?.trim() || "Process comparison";

  const tableHead = processComparison?.tabular_formate?.table_head || [];
  const tableBody = processComparison?.tabular_formate?.table_body || [];

  if (!processComparison || tableHead.length === 0 || tableBody.length === 0) {
    return null; // or a fallback UI if you prefer
  }

  return (
    <section className="ProcessCoparision sec_padding bg-[#F7F7F7]">
      <div className="container">
        <h2 className="section-title-h2 text-center">{heading || ""}</h2>

        {/* Table Head */}
        <div className="flex md:gap-2 mt-14">
          {tableHead.map((headItem, index) => {
            // First column: stages
            if (index === 0) {
              return (
                <div key={index} className="flex-item w-6/12">
                  <div className="table-header bg-[#E3E3E3] h-[60px] md:h-[120px] flex items-center justify-center text-center">
                    <h6
                      className="text-sm md:text-[28px] leading-[130%]"
                      dangerouslySetInnerHTML={{
                        __html: SanitizeHtml(headItem.heading || ""),
                      }}
                    />
                  </div>
                </div>
              );
            }

            // Second column: conventional
            if (index === 1) {
              return (
                <div key={index} className="flex-item w-3/12">
                  <div className="table-header bg-theme px-1 h-[60px] md:h-[120px] border-b border-[#C0C0C0] flex items-center justify-center text-center">
                    <h6
                      className="text-sm md:text-[18px] lg:text-[24px] leading-[130%] text-white"
                      dangerouslySetInnerHTML={{
                        __html: SanitizeHtml(headItem.heading || ""),
                      }}
                    />
                  </div>
                </div>
              );
            }

            // Third column: CA1 steel cut & bend
            if (index === 2) {
              return (
                <div key={index} className="flex-item w-3/12">
                  <div className="table-header bg-white h-[60px] px-1 md:h-[120px] border-b border-[#C0C0C0] flex items-center justify-center text-center">
                    <h6
                      className="text-xs md:text-[18px] lg:text-[24px] leading-[130%]"
                      dangerouslySetInnerHTML={{
                        __html: SanitizeHtml(headItem.heading || ""),
                      }}
                    />
                  </div>
                </div>
              );
            }

            // In case more columns are added later
            return (
              <div key={index} className="flex-item flex-1">
                <div className="table-header bg-white h-[60px] md:h-[143px] flex items-center justify-center text-center">
                  <h6 className="text-sm md:text-[24px] leading-[130%]">
                    {headItem.heading}
                  </h6>
                </div>
              </div>
            );
          })}
        </div>

        {/* Table Body */}
        <div className="table-body">
          {tableBody.map((row, index) => (
            <div
              key={index}
              className="flex md:gap-2 bg-white border-b border-[#C0C0C0]"
            >
              {/* Stage name */}
              <div className="flex-item py-2 md:py-4 px-2 md:px-4 lg:px-7 w-6/12 flex items-center">
                <p className="text-sm md:text-[18px]">{row.data}</p>
              </div>

              {/* Conventional column */}
              <div className="flex-item py-3 w-3/12 bg-theme flex items-center justify-center">
                {row.row_item ? (
                  <Check strokeWidth={1.5} className="text-white" />
                ) : (
                  <X strokeWidth={1.5} className="text-[#E5383B]" />
                )}
              </div>

              {/* CA1 Steel Cut & Bend column */}
              <div className="flex-item py-3 w-3/12 flex items-center justify-center">
                {row.row_item_2 ? (
                  <Check strokeWidth={1.5} className="text-theme" />
                ) : (
                  <X strokeWidth={1.5} className="text-[#E5383B]" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessCoparision;
