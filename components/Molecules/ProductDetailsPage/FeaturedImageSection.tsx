"use client";

import { IMAGE_URLS } from "@/constants/images.constants";
import { ProductDetailsData } from "@/types/product";
import Image from "next/image";
import React from "react";

// Swiper imports
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

interface FeaturedImageSectionProps {
  data: ProductDetailsData;
}

const FeaturedImageSection: React.FC<FeaturedImageSectionProps> = ({
  data,
}) => {
  const sliderImages = data?.acf?.featured_image_slider_section;
  const hasSlider = sliderImages && sliderImages.length > 0;

  return (
    <div className="FeaturedImageSection mb-10 w-full overflow-hidden rounded-3xl relative group">
      {hasSlider ? (
        <>
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={0}
            slidesPerView={1}
            loop={sliderImages.length > 1}
            autoplay={{
              delay: 2000,
              disableOnInteraction: false,
              pauseOnMouseEnter: false,
            }}
            speed={1000}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            className="featured-image-slider h-[400px] w-full"
          >
            {sliderImages.map((item, index) => (
              <SwiperSlide key={index}>
                <div className="relative w-full h-full">
                  <Image
                    src={item.image.url || IMAGE_URLS.PLACEHOLDER}
                    alt={item.image.alt || item.image.title || "Product image"}
                    fill
                    className="bg-[#F5F5F5] object-cover"
                    priority={index === 0}
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <style jsx global>{`
            .featured-image-slider .swiper-pagination-bullet {
              background: #999;
              opacity: 0.5;
              transition: all 0.3s ease;
            }
            .featured-image-slider .swiper-pagination-bullet-active {
              background: #791416 !important; /* Theme color */
              opacity: 1;
              width: 24px !important;
              border-radius: 4px !important;
            }
          `}</style>
        </>
      ) : (
        <Image
          src={data?.featured_image?.url || IMAGE_URLS.PLACEHOLDER}
          width={630}
          height={440}
          alt={data?.title?.rendered || "Product image"}
          className="w-full h-[400px] bg-[#F5F5F5] object-cover rounded-3xl"
        />
      )}
    </div>
  );
};

export default FeaturedImageSection;
