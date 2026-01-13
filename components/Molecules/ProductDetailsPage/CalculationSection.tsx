"use client";

import Image from "next/image";
import { useCalculationSection } from "@/hooks/useCalculationSection";
import { CalculationSection as CalculationSectionType } from "@/types/product";

export const CalculationSection = ({
  calculation_section,
}: {
  calculation_section?: CalculationSectionType;
}) => {
  const values = useCalculationSection(calculation_section?.calculation ?? []);

  if (!calculation_section?.calculation?.length) return null;

  return (
    <div className="mt-12 rounded-2xl border border-gray-300 overflow-hidden">
      <div className="flex">
        {/* ---------------- LEFT : PREVIEW ---------------- */}
        <div className="w-6/12 flex items-center justify-center">
          {calculation_section.preview_image?.url && (
            <Image
              src={calculation_section.preview_image.url}
              alt={calculation_section.preview_image.alt || ""}
              width={420}
              height={320}
              className="object-contain"
            />
          )}
        </div>

        {/* ---------------- RIGHT : VALUES ---------------- */}
        <div className="w-6/12 p-8 space-y-4">
          {values.map((item) => {
            return (
              <div
                key={item.name}
                className="grid grid-cols-[30px_80px_1fr] items-center gap-4"
              >
                {/* Label */}
                <span className="font-semibold text-theme">{item.label}</span>

                <span className="text-base font-medium">
                  {item.value != null
                    ? item.acf_fc_layout === "output_field"
                      ? `${item.value.toFixed(2)}${item.name === "Total weight" ? " kg" : ""}`
                      : Math.round(item.value)
                    : "—"}
                </span>

                {/* Description */}
                <span className="text-gray-700">{item.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
