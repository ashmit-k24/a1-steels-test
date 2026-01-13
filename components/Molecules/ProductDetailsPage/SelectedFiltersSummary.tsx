"use client";

import { useMemo } from "react";
import { useProductConfigurator } from "@/context/ProductConfiguratorContext";
import { valueToKey } from "@/utils/variantEngine";

const SelectedFiltersSummary = () => {
  const { selected, groups } = useProductConfigurator();

  const entries = Object.entries(selected).filter(([_, value]) => value);

  /* -------------------------------------------------
     Resolve weight for current selection
  ------------------------------------------------- */
  const weight = useMemo(() => {
    if (!groups.length) return null;

    // find matching group for current selections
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

    return found?.thickness.weight || null;
  }, [groups, selected]);

  if (!entries.length) return null;

  return (
    <div className="flex gap-10 items-start mt-2 flex-wrap">
      {/* -------- Selected filters -------- */}
      {entries.map(([label, value]) => (
        <div key={label} className="flex flex-col gap-2">
          <span className="text-sm text-gray-400">{label}</span>

          <div className="px-2 py-1 rounded bg-theme/10 text-[14px] font-medium">
            {value?.replace("x", " × ")}
          </div>
        </div>
      ))}

      {/* -------- Weight (if available) -------- */}
      {weight && (
        <div className="flex flex-col gap-2">
          <span className="text-sm text-gray-400">Weight</span>

          <div className="px-2 py-1 rounded bg-theme/10 text-[14px] font-semibold">
            {weight} kg/m
          </div>
        </div>
      )}
    </div>
  );
};

export default SelectedFiltersSummary;
