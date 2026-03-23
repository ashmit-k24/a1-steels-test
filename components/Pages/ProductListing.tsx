import React from "react";
import ProductListingOrg from "../Organisms/ProductListing/ProductListingOrg";
import Footer from "../Organisms/Footer/Footer";
interface ProductListingProps {
  slug: string[];
  hiddenCategorySlugs?: string[];
}

const ProductListing: React.FC<ProductListingProps> = ({
  slug,
  hiddenCategorySlugs = [],
}) => {
  return (
    <>
      <ProductListingOrg
        params={slug}
        hiddenCategorySlugs={hiddenCategorySlugs}
      />
      <Footer />
    </>
  );
};

export default ProductListing;
