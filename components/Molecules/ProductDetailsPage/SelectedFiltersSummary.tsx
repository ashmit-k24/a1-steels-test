"use client";

import { useMemo } from "react";
import { useProductConfigurator } from "@/context/ProductConfiguratorContext";
import { valueToKey } from "@/utils/variantEngine";
import { useCalculationSection } from "@/hooks/useCalculationSection";

type CalculationItem =
  | {
      acf_fc_layout: "filter_name";
      name: string;
      label: string;
      field_link: string;
    }
  | {
      acf_fc_layout: "output_field";
      name: string;
      label?: string;
      formula: string;
    };

interface SelectedFiltersSummaryProps {
  calculation?: CalculationItem[];
}

const SelectedFiltersSummary = ({
  calculation = [],
}: SelectedFiltersSummaryProps) => {
  const { selected, groups, length } = useProductConfigurator();

  const entries = Object.entries(selected).filter(([_, value]) => value);

  /* -------------------------------------------------
     Resolve weight per meter (kg/m)
  ------------------------------------------------- */
  const weightPerMeter = useMemo(() => {
    if (!groups.length) return null;

    const matchedGroup = groups.find((group) =>
      group.filter.every((f) => {
        const sel = selected[f.label];
        if (!sel) return true;
        return f.values.some((v) => valueToKey(v) === sel);
      }),
    );

    if (!matchedGroup?.weight || matchedGroup.weight.length === 0) return null;

    const thicknessValue = selected["Thickness"];

    // Try to find weight matching the selected thickness
    if (thicknessValue) {
      const found = matchedGroup.weight.find(
        (w) => w.thickness.thickness_value === thicknessValue,
      );

      if (found) {
        const parsed = Number(found.thickness.weight);
        if (Number.isFinite(parsed)) return parsed;
      }
    }

    // Fallback: Use the first weight entry if no thickness match found
    const firstWeight = matchedGroup.weight[0];
    if (firstWeight?.thickness?.weight) {
      const parsed = Number(firstWeight.thickness.weight);
      return Number.isFinite(parsed) ? parsed : null;
    }

    return null;
  }, [groups, selected]);

  console.log("weightPerMeter", weightPerMeter);
  /* -------------------------------------------------
     Calculate values from calculation section
  ------------------------------------------------- */
  const calculatedValues = useCalculationSection(calculation);

  /* -------------------------------------------------
     Total weight = kg/m × length (priority 1)
     OR from calculation section (priority 2)
  ------------------------------------------------- */

  const totalWeight = useMemo(() => {
    // Priority 1: Use weightPerMeter * length if available
    if (weightPerMeter != null && length) {
      return weightPerMeter * length;
    }

    // Priority 2: Fallback to calculation section's "Total weight"
    const calculatedWeight = calculatedValues.find(
      (v) =>
        v.acf_fc_layout === "output_field" &&
        v.name.toLowerCase().replace(/\s+/g, "") === "totalweight",
    );

    return calculatedWeight?.value ?? null;
  }, [weightPerMeter, length, calculatedValues]);

  if (!entries.length) return null;

  return (
    <div className="flex gap-x-10 gap-y-3 items-start mt-2 flex-wrap">
      {/* -------- Selected filters -------- */}
      {entries.map(([label, value]) => (
        <div key={label} className="flex flex-col gap-2">
          <span className="text-sm text-gray-600">{label}</span>

          <div className="px-2 py-1 rounded bg-theme/10 text-[14px] font-medium">
            {value?.replace("x", " × ")}
          </div>
        </div>
      ))}

      {/* -------- Weight per meter -------- */}
      {weightPerMeter != null && (
        <div className="flex flex-col gap-2">
          <span className="text-sm text-gray-600">Weight</span>
          <div className="px-2 py-1 rounded bg-theme/10 text-[14px] font-medium">
            {weightPerMeter.toFixed(2)} kg/m
          </div>
        </div>
      )}

      {/* -------- Total weight -------- */}
      {totalWeight != null && (
        <div className="flex flex-col gap-2">
          <span className="text-sm text-gray-600">Single piece per weight</span>
          <div className="px-2 py-1 rounded bg-theme/10 text-[14px] font-medium">
            {totalWeight.toFixed(2)} kg
          </div>
        </div>
      )}
    </div>
  );
};

export default SelectedFiltersSummary;
