"use client";

import { useEffect } from "react";
import { ProductDetailsData } from "@/types/product";
import { useProductConfigurator } from "@/context/ProductConfiguratorContext";
import SpecificationsSection from "./SpecificationsSection";
import ProductsMatrixSection from "./ProductsMatrixSection";
import FeaturedImageSection from "./FeaturedImageSection";
import { CalculationSection } from "./CalculationSection";
import ProfileCutSection from "./ProfileCutSection";
import StockSizeSection from "./StockSizeSection";
import BrandSection from "./BrandSection";

const ProductDetailsSection = ({ data }: { data: ProductDetailsData }) => {
  const { groups, setGroups } = useProductConfigurator();

  useEffect(() => {
    if (groups.length) return;

    // Treat as unknown first since API might return object instead of array
    const raw: unknown = data.acf?.specifications?.group_item;
    let incoming: import("@/types/product").SpecificationGroupItem[] = [];

    if (Array.isArray(raw)) {
      incoming = raw;
    } else if (raw && typeof raw === "object") {
      incoming = [raw as import("@/types/product").SpecificationGroupItem];
    }

    setGroups(incoming);
  }, [groups.length, data, setGroups]);

  return (
    <>
      <FeaturedImageSection data={data} />
      <BrandSection data={data} />
      <ProductsMatrixSection />
      <SpecificationsSection />
      <StockSizeSection data={data.acf?.length_section} />
      <CalculationSection
        calculation_section={data?.acf?.calculation_section}
      />
      <ProfileCutSection data={data} />
    </>
  );
};

export default ProductDetailsSection;
