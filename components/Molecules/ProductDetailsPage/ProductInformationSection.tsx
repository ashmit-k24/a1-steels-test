"use client";

import React, { useState } from "react";
import { ProductDetailsData } from "@/types/product";
import SelectedFiltersSummary from "./SelectedFiltersSummary";
import MaterialSection from "./MaterialSection";
import FloatingInput from "@/components/Atoms/InputFields/FloatingInput";
import ThemeButton from "@/components/Atoms/ThemeButton/ThemeButton";

interface ProductInformationSectionProps {
  data: ProductDetailsData;
}

const ProductInformationSection: React.FC<ProductInformationSectionProps> = ({
  data,
}) => {
  const [quantity, setQuantity] = useState<number | "">("");

  if (!data) return null;

  return (
    <div className="ProductInformationSection h-full">
      {/* Title */}
      <div className="wrapper sticky top-10 ">
        {data.title?.rendered && (
          <h2
            className="text-2xl font-semibold"
            dangerouslySetInnerHTML={{ __html: data.title.rendered }}
          />
        )}

        <SelectedFiltersSummary />
        <MaterialSection />

        {/* Description */}
        {data.acf?.description && (
          <div
            className="prose max-w-none"
            dangerouslySetInnerHTML={{ __html: data.acf.description }}
          />
        )}

        {/* Quantity */}
        <div className="flex gap-5 max-w-xs mt-10">
          <div className="w-4/12">
            <FloatingInput
              label="Quantity"
              value={quantity}
              max={1000}
              onChange={(v) => {
                // v is number | ""
                setQuantity(v === "" ? "" : v);
              }}
            />
          </div>
          <div className="w-8/12">
            <ThemeButton className="w-full">Add to List</ThemeButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductInformationSection;
