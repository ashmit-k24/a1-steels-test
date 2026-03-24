"use client";

import React, { useMemo, useEffect, useState } from "react";
import { CalculationOutputItem, ProductDetailsData } from "@/types/product";
import SelectedFiltersSummary from "./SelectedFiltersSummary";
import MaterialSection from "./MaterialSection";
import FloatingInput from "@/components/Atoms/InputFields/FloatingInput";
import ThemeButton from "@/components/Atoms/ThemeButton/ThemeButton";
import { SanitizeHtml } from "@/utils/sanitizeHtml";
import { useProductContext } from "@/context/ProductContext";
import { useProductConfigurator } from "@/context/ProductConfiguratorContext";
import { toast } from "sonner";

interface ProductInformationSectionProps {
  data: ProductDetailsData;
}

const ProductInformationSection: React.FC<ProductInformationSectionProps> = ({
  data,
}) => {
  // Configurator data
  const {
    selected,
    length,
    brand,
    calculation: ctxCalculation,
    setCalculation,
    singlePieceWeight,
    labels,
    weightPerMeter,
  } = useProductConfigurator();

  // Cart/List Context
  const { addProduct } = useProductContext();

  const [quantity, setQuantity] = useState<number | "">(1);
  const [isAdded, setIsAdded] = useState(false);

  // Sync calculation data to context once
  useEffect(() => {
    const rawCalc = data.acf?.calculation_section?.calculation;
    const dataCalc = Array.isArray(rawCalc) ? rawCalc : [];
    if (JSON.stringify(dataCalc) !== JSON.stringify(ctxCalculation)) {
      setCalculation(dataCalc);
    }
  }, [
    data.acf?.calculation_section?.calculation,
    ctxCalculation,
    setCalculation,
  ]);

  // Reset "Added to List" state when ANY input changes
  useEffect(() => {
    setIsAdded(false);
  }, [selected, length, brand, quantity]);

  /* ---------------- calculations ---------------- */
  // Final weight = Single piece weight × Quantity
  const finalWeight = useMemo(() => {
    if (!quantity || quantity <= 0) return null;

    const rawCalc = data.acf?.calculation_section?.calculation;
    const calculations = Array.isArray(rawCalc) ? rawCalc : [];

    const totalWeightField = calculations.find(
      (item): item is CalculationOutputItem =>
        item.acf_fc_layout === "output_field" &&
        item.name.toLowerCase() === "total weight",
    );

    if (!totalWeightField) return null;

    const formula = totalWeightField.formula.replace(/\s+/g, "");

    // Case 1
    if (formula === "WeightPerMeter×Length") {
      if (singlePieceWeight == null) return null;
      return singlePieceWeight * quantity;
    }

    // Case 2
    if (formula === "Weight×Quantity") {
      if (weightPerMeter == null) return null;
      return weightPerMeter * quantity;
    }

    // Case 3
    if (formula === "WeightPerMeter×Quantity") {
      if (weightPerMeter == null) return null;
      return weightPerMeter * quantity;
    }

    return null;
  }, [data, singlePieceWeight, weightPerMeter, quantity]);

  const isTotalWeightSettingsHide =
    data?.acf?.total_weight_section?.settings?.show_or_hide !== "Hide";

  if (!data) return null;

  /* ---------------- Handlers ---------------- */
  const handleAddToList = () => {
    // 🔑 VALIDATION: Ensure all specifications are selected
    const missingFields = labels.filter((label) => !selected[label]);

    if (missingFields.length > 0) {
      toast.error(`Please select: ${missingFields.join(", ")}`);
      return;
    }

    const dimensions = {
      size: selected["Size"] || selected["size"] || undefined,
      thickness: selected["Thickness"] || selected["thickness"] || undefined,
      length: String(length),
    };

    // Use a unique ID based on product ID and timestamp to add a NEW item everytime
    const uniqueId = `${data.id}-${Date.now()}`;

    addProduct({
      id: uniqueId,
      title: data.title?.rendered || "Product",
      image: {
        url: data.featured_image?.url || "",
        alt: data.featured_image?.alt || "",
        title: data.featured_image?.title || "",
      },
      dimensions,
      quantity: quantity === "" || quantity < 1 ? 1 : quantity,
      brand: brand,
      singlePieceWeight: singlePieceWeight,
      totalWeight: finalWeight,
      specs: selected,
    });

    setIsAdded(true);
    toast.success("Added to list");
  };

  const handleChangeQty = (val: number | "") => {
    if (val !== "" && val < 1) {
      setQuantity(1);
    } else {
      setQuantity(val);
    }
  };

  return (
    <div className="ProductInformationSection h-full">
      <div className="wrapper lg:sticky top-5">
        {/* Title */}
        {data.title?.rendered && (
          <h2
            className="text-2xl font-semibold"
            dangerouslySetInnerHTML={{
              __html: SanitizeHtml(data.title?.rendered || ""),
            }}
          />
        )}

        <SelectedFiltersSummary
          showLength={
            data?.acf?.length_section?.settings?.show_or_hide !== "Hide"
          }
          showSinglePieceWeight={
            data?.acf?.single_piece_per_weight?.settings?.show_or_hide !==
            "Hide"
          }
          data={data}
        />
        <MaterialSection data={data} />

        <p
          dangerouslySetInnerHTML={{
            __html: SanitizeHtml(data.acf?.description || ""),
          }}
          className="text-[14px]"
        />

        {/* Quantity + Total Weight */}
        <div className=" flex flex-col gap-2 md:flex-row  mt-4 space-y-3">
          {/* Quantity input */}
          <FloatingInput
            label="Quantity"
            value={quantity}
            min={1}
            max={1000}
            onChange={(v) => handleChangeQty(v)} // Update local + context
          />

          {/* 🔒 Read-only Total Weight */}
          {isTotalWeightSettingsHide && (
            <div className="relative w-full">
              <label className="absolute -top-2 left-2 bg-white px-1 text-xs text-gray-500">
                Total weight
              </label>

              <input
                type="text"
                value={
                  finalWeight != null ? `${finalWeight.toFixed(2)} kg` : ""
                }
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
          )}
        </div>

        <ThemeButton
          className="w-full mt-2"
          onClick={handleAddToList}
          disabled={isAdded}
        >
          {isAdded ? "Added to List" : "Add to List"}
        </ThemeButton>
      </div>
    </div>
  );
};

export default ProductInformationSection;
