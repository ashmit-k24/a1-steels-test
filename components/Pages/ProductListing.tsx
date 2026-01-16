import React from "react";
import ProductListingOrg from "../Organisms/ProductListing/ProductListingOrg";
import Footer from "../Organisms/Footer/Footer";

interface ProductListingProps {
  slug: string[];
}

const ProductListing: React.FC<ProductListingProps> = ({ slug }) => {
  return (
    <>
      <ProductListingOrg params={slug} />
      <Footer />
    </>
  );
};

export default ProductListing;
