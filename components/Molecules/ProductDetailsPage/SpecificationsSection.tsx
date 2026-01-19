"use client";

import FilterSelect from "@/components/Atoms/Buttons/FilterSelect";

import { useProductConfigurator } from "@/context/ProductConfiguratorContext";
import { getAllowedValues } from "@/utils/variantEngine";

const SpecificationsSection = () => {
  const { groups, selected, setValue, clearAll } = useProductConfigurator();

  if (!groups.length) return null;

  // Collect all filter labels dynamically (NO hard-coding)
  const labels = Array.from(
    new Set(groups.flatMap((g) => g.filter.map((f) => f.label))),
  );

  // Check if anything other than Grade is selected to show Reset button
  const hasSelections = Object.entries(selected).some(
    ([label, value]) => label.toLowerCase() !== "grade" && !!value,
  );

  return (
    <div className="space-y-6 mt-8">
      {labels.map((label) => {
        // 🔑 availability-driven options only
        const allowedValues = getAllowedValues(groups, selected, label);

        // ✅ NEW: hide dropdown if no values available
        if (!allowedValues.length) return null;

        return (
          <FilterSelect
            key={label}
            label={label}
            value={selected[label]}
            placeholder={`Select ${label}`}
            options={allowedValues}
            onChange={(v) => setValue(label, v)}
            formatOption={(v) => v.replace("x", " × ")}
          />
        );
      })}

      {hasSelections && (
        <button
          onClick={clearAll}
          className="text-theme cursor-pointer -mt-3 float-right font-medium text-sm hover:underline flex items-center gap-1"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
          </svg>
          Reset Filter
        </button>
      )}
    </div>
  );
};

export default SpecificationsSection;
