"use client";

import { useProductConfigurator } from "@/context/ProductConfiguratorContext";
import { ProductDetailsData } from "@/types/product";

const SelectedFiltersSummary = ({
  showLength = true,
  showSinglePieceWeight = true,
  data,
}: {
  showLength?: boolean;
  showSinglePieceWeight?: boolean;
  data: ProductDetailsData;
}) => {
  const { selected, length, weightPerMeter, singlePieceWeight } =
    useProductConfigurator();

  const entries = Object.entries(selected).filter(([, value]) => value);

  const unitOfMeasurement = data?.acf?.unit_of_measurement?.choose_option;
  const materialType =
    selected[data?.acf?.material?.settings?.dynamic_material_label || ""];

  if (!entries.length && !singlePieceWeight) return null;

  return (
    <div className="flex gap-x-10 gap-y-3 items-start mt-2 flex-wrap">
      {/* -------- Selected filters -------- */}
      {entries
        .filter(([, value]) => value !== materialType)
        .map(([label, value]) => (
          <div key={label} className="flex flex-col gap-2">
            <span className="text-sm text-gray-600">{label}</span>

            <div className="px-2 py-1 rounded bg-theme/10 text-[14px] font-medium">
              {value}
            </div>
          </div>
        ))}

      {/* -------- Length Display -------- */}
      {showLength && (
        <div className="flex flex-col gap-2">
          <span className="text-sm text-gray-600">Length</span>
          <div className="px-2 py-1 rounded bg-theme/10 text-[14px] font-medium">
            {length} m
          </div>
        </div>
      )}

      {/* -------- Weight per meter (kg/m) -------- */}
      {weightPerMeter != null && (
        <div className="flex flex-col gap-2">
          <span className="text-sm text-gray-600">Weight</span>
          <div className="px-2 py-1 rounded bg-theme/10 text-[14px] font-medium">
            {weightPerMeter.toFixed(2)} {unitOfMeasurement || "kg/m"}
          </div>
        </div>
      )}

      {/* -------- Single piece weight (kg) -------- */}
      {showSinglePieceWeight && singlePieceWeight != null && (
        <div className="flex flex-col gap-2">
          <span className="text-sm text-gray-600">Single piece per weight</span>
          <div className="px-2 py-1 rounded bg-theme/10 text-[14px] font-medium">
            {singlePieceWeight.toFixed(2)} kg
          </div>
        </div>
      )}
    </div>
  );
};

export default SelectedFiltersSummary;
