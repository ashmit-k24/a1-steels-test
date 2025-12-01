"use client";

import React, { useMemo } from "react";
import ProductListingCard from "@/components/Atoms/ProductListingCard/ProductListingCard";
import ProductListingCardSkeleton from "./ProductListingCardSkeleton";
import Image from "next/image";
import { IMAGE_URLS } from "@/constants/images.constants";

interface ProductImage {
  url: string;
  title?: string;
  alt?: string;
}

interface ProductDimensions {
  size?: string;
  length?: string;
  thickness?: string;
}

interface ProductCardRow {
  acf_fc_layout?: "add_product" | string;
  product_image?: ProductImage;
  product_title?: string;
  dimensions?: ProductDimensions;
  brand?: string;
  grade?: string;
}

interface ProductACF {
  product_cards?: ProductCardRow[];
}

interface ProductTitle {
  rendered: string;
}

export interface ProductItem {
  id: number;
  title?: ProductTitle;
  acf?: ProductACF;
}

interface ProductListingCardsSectionProps {
  data: ProductItem[] | unknown;
  isLoading: boolean;
}

const ProductListingCardsSection: React.FC<ProductListingCardsSectionProps> = ({
  data,
  isLoading,
}) => {
  const products = useMemo(
    () => (Array.isArray(data) ? (data as ProductItem[]) : []),
    [data],
  );

  // Flatten all product_cards into a simple list for rendering
  const flatCards = useMemo(
    () =>
      products.flatMap((item) =>
        (item.acf?.product_cards ?? []).map((card, idx) => ({
          key: `${item.id}-${idx}`, // unique identifier
          card,
          fallbackTitle: item.title?.rendered || "Untitled Product",
        })),
      ),
    [products],
  );

  if (isLoading) {
    return <ProductListingCardSkeleton />;
  }

  // No products found message
  if (!flatCards.length) {
    return (
      <div className="py-30 text-center text-neutral-600">
        <h2 className="section-title-h4 opacity-60 font-medium">
          <Image
            src={IMAGE_URLS.NO_IMAGE_FOUND}
            className="mx-auto"
            alt="No products found"
            height={300}
            width={300}
          />
        </h2>
      </div>
    );
  }

  // Render product cards
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {flatCards.map(({ key, card, fallbackTitle }) => (
        <ProductListingCard
          key={key}
          id={key} // ✅ used by ProductContext + localStorage
          title={card.product_title || fallbackTitle}
          image={
            card.product_image?.url
              ? {
                  url: card.product_image.url,
                  title: card.product_image.title,
                  alt: card.product_image.alt,
                }
              : undefined
          }
          dimensions={card.dimensions}
        />
      ))}
    </div>
  );
};

export default ProductListingCardsSection;
