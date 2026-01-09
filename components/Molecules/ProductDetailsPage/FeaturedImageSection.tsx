import { IMAGE_URLS } from "@/constants/images.constants";
import { ProductDetailsData } from "@/types/product";
import Image from "next/image";
import React from "react";

interface FeaturedImageSectionProps {
  data: ProductDetailsData;
}

const FeaturedImageSection: React.FC<FeaturedImageSectionProps> = ({
  data,
}) => {
  return (
    <div className="FeaturedImageSection mb-10">
      <Image
        src={data?.featured_image?.url || IMAGE_URLS.PLACEHOLDER}
        width={630}
        height={440}
        alt={data?.title?.rendered || "Product image"}
        className="w-full h-[400px] bg-[#F5F5F5] object-cover rounded-3xl"
      />
    </div>
  );
};

export default FeaturedImageSection;
