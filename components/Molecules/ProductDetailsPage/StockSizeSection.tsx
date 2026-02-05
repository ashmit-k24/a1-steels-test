"use client";

import FilterSelect from "@/components/Atoms/Buttons/FilterSelect";
import { useProductConfigurator } from "@/context/ProductConfiguratorContext";

const LENGTH_OPTIONS = ["6m", "12m"];

interface StockSizeSectionProps {
  data?: {
    settings?: {
      show_or_hide: string;
    };
  };
}

const StockSizeSection = ({ data }: StockSizeSectionProps) => {
  const { length, setLength } = useProductConfigurator();

  if (data?.settings?.show_or_hide === "Hide") return null;

  return (
    <div className="StockSizeSection space-y-4 mt-8">
      <h2 className="section-title-h4 font-medium uppercase mb-6">
        Stock size
      </h2>

      <FilterSelect
        label="Length"
        value={`${length}m`} // UI string
        options={LENGTH_OPTIONS}
        onChange={(v) => {
          const numeric = Number(v.replace("m", ""));
          setLength(numeric); // ✅ NUMBER ONLY
        }}
      />
    </div>
  );
};

export default StockSizeSection;
