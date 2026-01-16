import { useMemo } from "react";

type CalculationValue = {
  acf_fc_layout: "filter_name" | "output_field";
  name: string;
  value?: number | null;
  [key: string]: unknown;
};

/**
 * Custom hook to calculate total weight with fallback priority:
 * 1. weightPerMeter * length (if weightPerMeter is provided)
 * 2. calculation section's "Total weight" output
 */
export function useTotalWeight(
  calculatedValues: CalculationValue[],
  length: number,
  weightPerMeter?: number | null,
): number | null {
  return useMemo(() => {
    // Priority 1: Use provided weightPerMeter * length if available
    if (
      weightPerMeter !== undefined &&
      typeof weightPerMeter === "number" &&
      weightPerMeter > 0 &&
      length
    ) {
      return weightPerMeter * length;
    }

    // Priority 2: Fallback to calculation section's "Total weight"
    const calculatedWeight = calculatedValues.find((v) => {
      if (v.acf_fc_layout !== "output_field") return false;
      const normalized = v.name.toLowerCase().replace(/\s+/g, "");
      return (
        normalized === "totalweight" ||
        normalized === "weight" ||
        normalized.includes("totalweight")
      );
    });

    return typeof calculatedWeight?.value === "number"
      ? calculatedWeight.value
      : null;
  }, [calculatedValues, length, weightPerMeter]);
}
