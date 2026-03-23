"use client";

import React, { useMemo } from "react";
import { useProductsSlug } from "@/providers/useProductsByCategorySlug";
import {
  ProductsByCategoryResponse,
  useProductsByCategoryWithOptions,
} from "@/providers/useProductsByCategory";

import ProductDetailsSection from "@/components/Molecules/ProductDetailsPage/ProductDetailsSection";
import ProductInformationSection from "@/components/Molecules/ProductDetailsPage/ProductInformationSection";
import CategoriesSection from "@/components/Molecules/ProductDetailsPage/CategoriesSection";
import { ProductDetailsSkeleton } from "@/components/Molecules/ProductDetailsPage/SkeletonComponents/ProductDetailsSkeleton";

import { ProductConfiguratorProvider } from "@/context/ProductConfiguratorContext";
import { ProductDetailsData } from "@/types/product";
import { notFound } from "next/navigation";

type Product = ProductDetailsData;

interface ProductListingOrgProps {
  params: string[];
  hiddenCategorySlugs?: string[];
}

const ProductListingOrg = ({
  params,
  hiddenCategorySlugs = [],
}: ProductListingOrgProps) => {
  const productSlug = params.at(-1) || "";
  const categorySlug = params[0] || "";

  const { data: productsData, isLoading: isProductLoading } = useProductsSlug(
    productSlug,
    {},
  );

  const { data: productsByCategory, isLoading: isCategoryLoading } =
    useProductsByCategoryWithOptions({
      hiddenCategorySlugs,
    });

  const isLoading = isProductLoading || isCategoryLoading;

  const ProductsDetailPageData = Array.isArray(productsData)
    ? (productsData[0] as Product)
    : undefined;

  const catBlock = useMemo(() => {
    if (!productsByCategory || !categorySlug) return undefined;
    return Object.values(productsByCategory).find(
      (c) => c.slug === categorySlug,
    );
  }, [productsByCategory, categorySlug]);

  if (isLoading && !ProductsDetailPageData) {
    return (
      <section className="ProductListingOrg min-h-screen sec_padding bg-white">
        <div className="container">
          <ProductDetailsSkeleton />
        </div>
      </section>
    );
  }

  if (!ProductsDetailPageData) {
    return notFound();
  }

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
