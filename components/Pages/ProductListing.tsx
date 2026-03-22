import React from "react";
import ProductListingOrg from "../Organisms/ProductListing/ProductListingOrg";
import Footer from "../Organisms/Footer/Footer";
import type { ProductDetailsData } from "@/types/product";
import type { ProductsByCategoryResponse } from "@/providers/useProductsByCategory";
import type { PageRecord } from "@/types/page";

interface ProductListingProps {
  slug: string[];
  initialProductData?: ProductDetailsData | null;
  initialProductsByCategory?: ProductsByCategoryResponse | null;
  hiddenCategorySlugs?: string[];
  initialFooterData?: PageRecord | null;
}

const ProductListing: React.FC<ProductListingProps> = ({
  slug,
  initialProductData = null,
  initialProductsByCategory = null,
  hiddenCategorySlugs = [],
  initialFooterData = null,
}) => {
  return (
    <>
      <ProductListingOrg
        params={slug}
        initialProductData={initialProductData}
        initialProductsByCategory={initialProductsByCategory}
        hiddenCategorySlugs={hiddenCategorySlugs}
      />
      <Footer initialFooterData={initialFooterData} />
    </>
  );
};

export default ProductListing;
