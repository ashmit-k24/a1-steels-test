"use client";

import FilterSelect from "@/components/Atoms/Buttons/FilterSelect";
import FloatingInput from "@/components/Atoms/InputFields/FloatingInput";
import { Input } from "@/components/ui/input"; // shadcn input
import { useProductConfigurator } from "@/context/ProductConfiguratorContext";

const LENGTH_OPTIONS = ["6m", "12m"];

interface StockSizeSectionProps {
  data?: {
    settings?: {
      show_or_hide: string;
      preference?: string;
    };
  };
}

const StockSizeSection = ({ data }: StockSizeSectionProps) => {
  const { length, setLength } = useProductConfigurator();

  const isInputField = data?.settings?.preference === "Input Field";

  if (data?.settings?.show_or_hide === "Hide") return null;

  return (
    <div className="StockSizeSection space-y-4 mt-8">
      <h2 className="section-title-h4 font-medium uppercase mb-6">
        Stock size
      </h2>

      {isInputField ? (
        <div className="space-y-2">
          <FloatingInput
            label="Custom Preferred Length"
            value={length ?? ""}
            onChange={(v) => {
              const numeric = Number(v);
              setLength(isNaN(numeric) ? 0 : numeric);
            }}
          />
        </div>
      ) : (
        <FilterSelect
          label="Length"
          value={`${length}m`} // UI string
          options={LENGTH_OPTIONS}
          onChange={(v) => {
            const numeric = Number(v.replace("m", ""));
            setLength(numeric);
          }}
        />
      )}
    </div>
  );
};

export default StockSizeSection;
