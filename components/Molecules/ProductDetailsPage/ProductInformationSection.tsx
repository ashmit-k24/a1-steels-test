"use client";

import React, { useMemo, useState } from "react";
import { ProductDetailsData } from "@/types/product";
import SelectedFiltersSummary from "./SelectedFiltersSummary";
import MaterialSection from "./MaterialSection";
import FloatingInput from "@/components/Atoms/InputFields/FloatingInput";
import ThemeButton from "@/components/Atoms/ThemeButton/ThemeButton";
import { SanitizeHtml } from "@/utils/sanitizeHtml";
import { useCalculationSection } from "@/hooks/useCalculationSection";

interface ProductInformationSectionProps {
  data: ProductDetailsData;
}

const ProductInformationSection: React.FC<ProductInformationSectionProps> = ({
  data,
}) => {
  const [quantity, setQuantity] = useState<number | "">("");

  /* ---------------- calculations ---------------- */
  const calculatedValues = useCalculationSection(
    data.acf?.calculation_section?.calculation ?? [],
  );

  const totalWeight = useMemo(() => {
    const item = calculatedValues.find(
      (v) =>
        v.acf_fc_layout === "output_field" &&
        v.name.toLowerCase().replace(/\s+/g, "") === "totalweight",
    );
    return typeof item?.value === "number" ? item.value : null;
  }, [calculatedValues]);

  const finalWeight = useMemo(() => {
    if (totalWeight == null || quantity === "" || quantity <= 0) return null;
    return totalWeight * quantity;
  }, [totalWeight, quantity]);

  if (!data) return null;

  return (
    <div className="ProductInformationSection h-full">
      <div className="wrapper lg:sticky top-5">
        {/* Title */}
        {data.title?.rendered && (
          <h2
            className="text-2xl font-semibold"
            dangerouslySetInnerHTML={{
              __html: SanitizeHtml(data.title.rendered),
            }}
          />
        )}

        <SelectedFiltersSummary />
        <MaterialSection />

        {/* Quantity + Total Weight */}
        <div className=" flex flex-col gap-2 md:flex-row  mt-4 space-y-3">
          {/* Quantity input */}
          <FloatingInput
            label="Quantity"
            value={quantity}
            max={1000}
            onChange={(v) => setQuantity(v === "" ? "" : v)}
          />

          {/* 🔒 Read-only Total Weight */}
          <div className="relative w-full">
            <label className="absolute -top-2 left-2 bg-white px-1 text-xs text-gray-500">
              Total weight
            </label>

            <input
              type="text"
              value={finalWeight != null ? `${finalWeight.toFixed(2)} kg` : ""}
              disabled
              className="
                w-full
                rounded-md
                border
                border-gray-300
                bg-gray-100
                px-3
                py-3
          h-[42px]
                text-sm
                text-gray-700
                cursor-not-allowed
              "
            />
          </div>
        </div>
        <ThemeButton className="w-full mt-2">Add to List</ThemeButton>

        {/* Description */}
        {data.acf?.description && (
          <p
            className="prose text-[14px] mt-6"
            dangerouslySetInnerHTML={{
              __html: SanitizeHtml(data.acf.description),
            }}
          />
        )}
      </div>
    </div>
  );
};

export default ProductInformationSection;
