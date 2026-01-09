"use client";

import { useProductConfigurator } from "@/context/ProductConfiguratorContext";

const SelectedFiltersSummary = () => {
  const { selected } = useProductConfigurator();

  const entries = Object.entries(selected).filter(([_, value]) => value);

  if (!entries.length) return <h2>sdf</h2>;

  return (
    <div className="flex gap-10 items-start mt-2">
      {entries.map(([label, value]) => (
        <div key={label} className="flex flex-col gap-2">
          {/* Label */}
          <span className="text-sm text-gray-400">{label}</span>

          {/* Value pill */}
          <div className="px-2 py-1 bg-theme/10 text-[14px] font-medium">
            {value?.replace("x", " × ")}
          </div>
        </div>
      ))}
    </div>
  );
};

export default SelectedFiltersSummary;
