import { useProductConfigurator } from "@/context/ProductConfiguratorContext";
import { ProductDetailsData } from "@/types/product";
import React from "react";

const MaterialSection = ({ data }: { data: ProductDetailsData }) => {
  const { selected } = useProductConfigurator();

  const isMaterialHide = data?.acf?.material?.settings?.show_or_hide === "Hide";

  if (isMaterialHide) return null;

  const materialType =
    selected[data?.acf?.material?.settings?.dynamic_material_label || ""];
  const displayLabel =
    materialType || data?.acf?.material?.settings?.label || "";
  const firstLetter = displayLabel.charAt(0).toUpperCase() || "";

  return (
    <>
      <div className="MaterialSection w-fit my-6">
        {displayLabel && (
          <>
            <h3 className="section-title-h4 font-medium">Material</h3>
            <div className="border flex justify-center mt-2 flex-col items-center border-black/10 rounded-2xl w-[60px] h-[60px]">
              <span className="text-3xl text-theme">{firstLetter}</span>
            </div>
            <p className="text-s mt-2 text-gray-600">{displayLabel}</p>
          </>
        )}
      </div>
    </>
  );
};

export default MaterialSection;
