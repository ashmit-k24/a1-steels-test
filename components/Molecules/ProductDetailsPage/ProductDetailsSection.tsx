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

const ProductDetailsSection = ({ data }: { data: ProductDetailsData }) => {
  const { groups, setGroups } = useProductConfigurator();

  useEffect(() => {
    if (groups.length) return;
    const incoming = data.acf?.specifications?.group_item ?? [];
    setGroups(incoming);
  }, [groups.length, data, setGroups]);

  return (
    <>
      <FeaturedImageSection data={data} />
      <ProductsMatrixSection />
      <SpecificationsSection />
      <StockSizeSection />
      <CalculationSection
        calculation_section={data?.acf?.calculation_section}
      />
      <ProfileCutSection data={data} />
    </>
  );
};

export default ProductDetailsSection;
