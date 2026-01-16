"use client";

import React, { useMemo, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ProductDetailsData } from "@/types/product";
import SelectedFiltersSummary from "./SelectedFiltersSummary";
import MaterialSection from "./MaterialSection";
import FloatingInput from "@/components/Atoms/InputFields/FloatingInput";
import ThemeButton from "@/components/Atoms/ThemeButton/ThemeButton";
import { SanitizeHtml } from "@/utils/sanitizeHtml";
import { useCalculationSection } from "@/hooks/useCalculationSection";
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
  const { selected, length } = useProductConfigurator();
  // Cart/List Context
  const { addProduct, removeProduct, updateProduct, products } =
    useProductContext();

  const router = useRouter();

  const [quantity, setQuantity] = useState<number | "">("");

  // Check if item is already in list
  const existingItem = products.find((p) => p.id === String(data.id));
  const isInList = !!existingItem;

  // Sync quantity from existing item if present
  useEffect(() => {
    if (existingItem) {
      setQuantity(existingItem.quantity);
    }
  }, [existingItem]);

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

  /* ---------------- Handlers ---------------- */
  const handleAddToList = () => {
    // Proceed to add (or update) even if in list

    const dimensions = {
      size: selected["Size"] || selected["size"] || undefined,
      thickness: selected["Thickness"] || selected["thickness"] || undefined,
      length: String(length), // derived from configurator or defaults
    };

    addProduct({
      id: String(data.id),
      title: data.title?.rendered || "Product",
      image: {
        url: data.featured_image?.url || "",
        alt: data.featured_image?.alt || "",
        title: data.featured_image?.title || "",
      },
      dimensions,
      quantity: quantity === "" || quantity < 1 ? 1 : quantity,

      specs: selected,
    });

    toast.success("Added to list");
    router.push("/add-to-cart");
  };

  const handleChangeQty = (val: number | "") => {
    setQuantity(val);

    // If already linked, update context in real-time (debouncing suggested for prod, but direct is fine for now)
    if (isInList && val !== "" && val > 0) {
      updateProduct(String(data.id), { quantity: val });
    } else if (isInList && (val === "" || val <= 0)) {
      // Optional: Decide behavior. Usually don't remove on typing 0, just wait.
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
              __html: SanitizeHtml(data.title.rendered),
            }}
          />
        )}

        <SelectedFiltersSummary
          calculation={data.acf?.calculation_section?.calculation}
        />
        <MaterialSection />

        {/* Quantity + Total Weight */}
        <div className=" flex flex-col gap-2 md:flex-row  mt-4 space-y-3">
          {/* Quantity input */}
          <FloatingInput
            label="Quantity"
            value={quantity}
            max={1000}
            onChange={(v) => handleChangeQty(v)} // Update local + context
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

        <ThemeButton className="w-full mt-2" onClick={handleAddToList}>
          Add to List
        </ThemeButton>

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
