"use client";

import FilterSelect from "@/components/Atoms/Buttons/FilterSelect";
import { useProductConfigurator } from "@/context/ProductConfiguratorContext";

const BRAND_OPTIONS = ["Tata Steel", "JSW", "Vizag", "Sail"];

const BrandSection = () => {
  const { brand, setBrand } = useProductConfigurator();

  return (
    <div className="BrandSection space-y-4 mt-8">
      <h2 className="section-title-h4 font-medium uppercase mb-6">Brand</h2>

      <FilterSelect
        label="Select Brand"
        value={brand}
        options={BRAND_OPTIONS}
        onChange={setBrand}
        placeholder="Choose a brand"
      />
    </div>
  );
};

export default BrandSection;
