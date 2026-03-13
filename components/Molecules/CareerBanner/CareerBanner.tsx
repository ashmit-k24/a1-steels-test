import { SanitizeHtml } from "@/utils/sanitizeHtml";
import React from "react";
import CareerForm from "./CareerForm";

interface CareerBannerFields {
  background_image?: {
    url?: string;
    title?: string;
    alt?: string;
  };
  heading?: string;
  description?: string; // HTML from ACF
}

interface CareerBannerData {
  acf: {
    career_banner?: CareerBannerFields;
    // ...other ACF fields if needed
  };
}

const CareerBanner: React.FC<{ data: CareerBannerData }> = ({ data }) => {
  const banner = data?.acf?.career_banner;

  const bgImageUrl = banner?.background_image?.url;

  const heading = banner?.heading ?? "build your future with us";

  return (
    <section
      className="CareerBanner sec_padding relative bg-cover bg-center"
      style={{
        backgroundImage: `url('${bgImageUrl}')`,
      }}
      aria-label={banner?.background_image?.alt || heading}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-theme/80" />

      {/* Content */}
      <div className="relative z-10">
        <div className="container">
          <div className="flex flex-col md:flex-row gap-6 xl:gap-14">
            <div className="w-full md:w-6/12 xl:w-7/12 my-auto">
              <h1 className="section-title-h2 text-white font-medium uppercase">
                {heading || ""}
              </h1>
              {banner?.description && (
                <div
                  className="mt-4 text-base lg:text-[18px] text-white max-w-[90%] space-y-6"
                  dangerouslySetInnerHTML={{
                    __html: SanitizeHtml(banner.description),
                  }}
                />
              )}
            </div>

            <div className="w-full md:w-6/12 xl:w-5/12">
              <CareerForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareerBanner;
