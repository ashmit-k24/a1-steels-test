"use client";

import { useMemo } from "react";
import { useProductConfigurator } from "@/context/ProductConfiguratorContext";
import { valueToKey } from "@/utils/variantEngine";

const SelectedFiltersSummary = () => {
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

    if (!matchedGroup?.weight) return null;

    const thicknessValue = selected["Thickness"];
    if (!thicknessValue) return null;

    const found = matchedGroup.weight.find(
      (w) => w.thickness.thickness_value === thicknessValue,
    );

    const parsed = Number(found?.thickness.weight);
    return Number.isFinite(parsed) ? parsed : null;
  }, [groups, selected]);

  /* -------------------------------------------------
     Total weight = kg/m × length
  ------------------------------------------------- */
  const totalWeight = useMemo(() => {
    if (weightPerMeter == null || !length) return null;
    return weightPerMeter * length;
  }, [weightPerMeter, length]);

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
