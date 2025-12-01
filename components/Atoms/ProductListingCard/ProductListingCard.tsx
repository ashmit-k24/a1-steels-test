"use client";

import React from "react";
import Image from "next/image";
import { IMAGE_URLS } from "@/constants/images.constants";
import ThemeButton from "../ThemeButton/ThemeButton";
import { useProductContext } from "@/context/ProductContext";
import { toast } from "sonner";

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

export interface ProductListingCardProps {
  id: string;
  image?: ProductImage;
  title: string;
  dimensions?: ProductDimensions;
}

const ProductListingCard: React.FC<ProductListingCardProps> = ({
  id,
  image,
  title,
  dimensions,
}) => {
  const { addProduct, products, updateProduct, removeProduct } =
    useProductContext();

  const existing = products.find((p) => p.id === id);
  const quantity = existing?.quantity ?? 0;
  const isInList = !!existing;

  const handleAddToList = () => {
    if (isInList) {
      toast.info("Already in your list");
      return;
    }

    addProduct({
      id,
      title,
      image,
      dimensions,
      quantity: 1, // start with 1
    });

    toast.success(`${title} added to your list`);
  };

  const handleIncrement = () => {
    if (!isInList) return;
    const nextQty = quantity + 1;
    updateProduct(id, { quantity: nextQty });
  };

  const handleDecrement = () => {
    if (!isInList) return;

    if (quantity <= 1) {
      removeProduct(id);
      toast.info(`${title} removed from your list`);
      return;
    }

    const nextQty = quantity - 1;
    updateProduct(id, { quantity: nextQty });
  };

  return (
    <div className="product-card bg-white hover:shadow-xl overflow-hidden rounded-[11.38px] transition-all duration-300">
      {/* Product Image */}
      {image?.url && (
        <div className="img-container relative">
          <Image
            src={image.url || IMAGE_URLS.PLACEHOLDER}
            alt={image.alt || image.title || title}
            width={600}
            height={238}
            className="w-full bg-[#F9FAFB] border-b border-gray-100 h-[238px] object-cover"
          />
        </div>
      )}

      {/* Product Info */}
      <div className="content-section p-5">
        <h3 className="section-title-h5 !leading-[120%] font-medium text-black mb-2">
          {title}
        </h3>

        <div className="dimensions flex justify-between gap-1 flex-wrap">
          {dimensions?.size && (
            <div>
              <span className="text-[13px] text-[#999999] mb-2 inline-block">
                Size
              </span>
              <p className="bg-[#0079560F] text-[13px] font-medium tracking-[-0.002em] text-black p-1">
                {dimensions.size}
              </p>
            </div>
          )}

          {dimensions?.length && (
            <div>
              <span className="text-[13px] text-[#999999] mb-2 inline-block">
                Length
              </span>
              <p className="bg-[#0079560F] text-[13px] font-medium tracking-[-0.002em] text-black p-1">
                {dimensions.length}
              </p>
            </div>
          )}

          {dimensions?.thickness && (
            <div>
              <span className="text-[13px] text-[#999999] mb-2 inline-block">
                Thickness
              </span>
              <p className="bg-[#0079560F] text-[13px] font-medium tracking-[-0.002em] text-black p-1">
                {dimensions.thickness}
              </p>
            </div>
          )}

          {/* 🔥 Add button + Quantity controls */}
          <div className="w-full mt-10 flex items-center justify-between gap-3 flex-wrap">
            {/* Keep old Add To List button */}
            <ThemeButton
              className="flex-1"
              onClick={handleAddToList}
              disabled={isInList}
            >
              {isInList ? "Added to List" : "Add To List"}
            </ThemeButton>

            {/* Qty controls only when in list */}
            {isInList && (
              <div className="flex items-center gap-2 mt-3 sm:mt-0">
                <button
                  type="button"
                  onClick={handleDecrement}
                  className="h-8 w-8 rounded-full border cursor-pointer border-gray-300 flex items-center justify-center text-lg leading-none"
                >
                  −
                </button>
                <span className="min-w-[24px] text-center text-sm font-medium">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={handleIncrement}
                  className="h-8 w-8 rounded-full  bg-[#006e4f] cursor-pointer border-gray-800 text-white flex items-center justify-center text-lg leading-none"
                >
                  +
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductListingCard;
