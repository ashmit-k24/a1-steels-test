"use client";

import FilterSelect from "@/components/Atoms/Buttons/FilterSelect";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useProductConfigurator } from "@/context/ProductConfiguratorContext";
import { getAllowedValues } from "@/utils/variantEngine";

const SpecificationsSection = () => {
  const { groups, selected, setValue } = useProductConfigurator();

  if (!groups.length) return null;

  // Collect all filter labels dynamically (NO hard-coding)
  const labels = Array.from(
    new Set(groups.flatMap((g) => g.filter.map((f) => f.label))),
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
    </div>
  );
};

export default SpecificationsSection;
