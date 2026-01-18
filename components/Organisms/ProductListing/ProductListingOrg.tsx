"use client";

import React, { useMemo } from "react";
import { useProductsSlug } from "@/providers/useProductsByCategorySlug";
import ProductDetailsSection from "@/components/Molecules/ProductDetailsPage/ProductDetailsSection";
import { ProductConfiguratorProvider } from "@/context/ProductConfiguratorContext";
import { ProductDetailsData } from "@/types/product";
import ProductInformationSection from "@/components/Molecules/ProductDetailsPage/ProductInformationSection";
import { useProductsByCategory } from "@/providers/useProductsByCategory";
import CategoriesSection from "@/components/Molecules/ProductDetailsPage/CategoriesSection";

type Product = ProductDetailsData;

const ProductListingOrg = ({ params }: { params: string[] }) => {
  const productSlug = params.at(-1) || "";
  const categorySlug = params[0] || "";

  const { data: productsData } = useProductsSlug(productSlug);
  const { data: productsByCategory } = useProductsByCategory();

  const ProductsDetailPageData = Array.isArray(productsData)
    ? (productsData[0] as Product)
    : undefined;

  // Find the category block matching the current categorySlug
  const catBlock = useMemo(() => {
    if (!productsByCategory || !categorySlug) return undefined;
    return Object.values(productsByCategory).find(
      (c) => c.slug === categorySlug,
    );
  }, [productsByCategory, categorySlug]);

  if (!ProductsDetailPageData) return <div className="bg-white h-screen"></div>;

  return (
    <section className="ProductListingOrg min-h-screen sec_padding bg-white">
      <div className="container">
        <ProductConfiguratorProvider>
          <div className="flex flex-col lg:flex-row gap-8">
            <CategoriesSection catBlock={catBlock} />

            <div className="lg:w-6/12 w-full">
              <ProductDetailsSection data={ProductsDetailPageData} />
            </div>

            <div className="lg:w-4/12 w-full">
              <ProductInformationSection data={ProductsDetailPageData} />
            </div>
          </div>
        </ProductConfiguratorProvider>
      </div>
    </section>
  );
};

export default ProductListingOrg;
