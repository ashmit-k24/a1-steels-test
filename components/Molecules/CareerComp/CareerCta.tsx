import { IMAGE_URLS } from "@/constants/images.constants";
import Image from "next/image";
import React from "react";

interface CareerCtaProps {
  data: {
    acf: {
      career_cta?: {
        heading?: string;
        image?: {
          url?: string;
          title?: string;
          alt?: string;
        };
      };
    };
  };
}

const CareerCta: React.FC<CareerCtaProps> = ({ data }) => {
  const cta = data?.acf?.career_cta;

  const heading = cta?.heading;

  const imageUrl = cta?.image?.url;
  const imageAlt = cta?.image?.alt || cta?.image?.title || "cta-image";

  return (
    <section className="CareerCta relative bg-theme py-14 md:py-30 mt-14 xl:mt-10">
      {/* Background Image */}
      {imageUrl && (
        <Image
          src={imageUrl || IMAGE_URLS.PLACEHOLDER}
          height={554}
          width={452}
          className="h-auto md:w-[40%] lg:w-auto md:absolute bottom-0 right-0 object-cover hidden md:block"
          alt={imageAlt}
        />
      )}

      {/* Content */}
      <div className="container">
        <div className="w-full md:w-7/12">
          <h2 className="section-title-h2 text-white">
            {heading ||
              "At A1 Steels, you're not just building a career, you're building the future of construction."}
          </h2>
        </div>
      </div>
    </section>
  );
};

export default CareerCta;
