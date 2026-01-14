"use client";

import React from "react";
import { useProductsSlug } from "@/providers/useProductsByCategorySlug";
import ProductDetailsSection from "@/components/Molecules/ProductDetailsPage/ProductDetailsSection";
import { ProductConfiguratorProvider } from "@/context/ProductConfiguratorContext";
import { ProductDetailsData } from "@/types/product";
import ProductInformationSection from "@/components/Molecules/ProductDetailsPage/ProductInformationSection";
import { useProductsByCategorySlugForNavbar } from "@/providers/useProductsByCategorySlugForNavbar";
import CategoriesSection from "@/components/Molecules/ProductDetailsPage/CategoriesSection";

type Product = ProductDetailsData;

const ProductListingOrg = ({ params }: { params: string }) => {
  const { data: productsData } = useProductsSlug(params);
  const { data: ProductsByCategorySlugData } =
    useProductsByCategorySlugForNavbar("structural-section");

  const ProductsDetailPageData = Array.isArray(productsData)
    ? (productsData[0] as Product)
    : undefined;

  console.log(params, "params");

  console.log(productsData, "productsData");

  console.log(ProductsDetailPageData, "ProductsDetailPageData");

  console.log(ProductsByCategorySlugData, "ProductsByCategorySlugData");

  if (!ProductsDetailPageData) return <div className="bg-white h-screen"></div>;

  return (
    <section className="ProductListingOrg min-h-screen sec_padding bg-white">
      <div className="container">
        <ProductConfiguratorProvider>
          <div className="flex flex-col lg:flex-row gap-8">
            {ProductsByCategorySlugData && (
              <CategoriesSection categoriesData={ProductsByCategorySlugData} />
            )}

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
