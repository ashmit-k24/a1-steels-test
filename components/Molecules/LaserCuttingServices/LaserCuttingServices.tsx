import React from "react";
import Image from "next/image";
import { SanitizeHtml } from "@/utils/sanitizeHtml";
import { IMAGE_URLS } from "@/constants/images.constants";

interface LaserCuttingServicesProps {
  data: {
    acf: {
      laser_cutting_services: {
        heading?: string;
        description?: string;
        big_image: {
          url?: string;
          title?: string;
          alt?: string;
        };
        small_image: {
          url?: string;
          title?: string;
          alt?: string;
        };
      };
    };
  };
}

const LaserCuttingServices: React.FC<LaserCuttingServicesProps> = ({
  data,
}) => {
  const section = data?.acf?.laser_cutting_services;
  if (!section) return null;

  const { heading = "", description = "", big_image, small_image } = section;

  return (
    <section className="LaserCuttingServices sec_padding">
      <div className="container">
        <div className="top_part flex flex-col md:flex-row justify-between mb-16">
          <div className="md:w-6/12">
            <h2
              className="section-title-h2 uppercase"
              dangerouslySetInnerHTML={{ __html: SanitizeHtml(heading) }}
            />
          </div>
          <div className="md:w-6/12">
            <p
              className="text-[16px] mt-4 md:mt-0 md:text-xl"
              dangerouslySetInnerHTML={{ __html: SanitizeHtml(description) }}
            />
          </div>
        </div>

        <div className="flex gap-6">
          <div className="w-8/12">
            <Image
              src={big_image?.url || IMAGE_URLS.PLACEHOLDER}
              width="873"
              height="434"
              title={big_image?.title || "Big Image"}
              alt={big_image?.alt || "Big Image"}
              className="mx-auto w-full h-full object-cover rounded-3xl"
            />
          </div>
          <div className="w-4/12">
            <Image
              src={small_image?.url || IMAGE_URLS.PLACEHOLDER}
              width="420"
              height="434"
              title={small_image?.title || "Small Image"}
              alt={small_image?.alt || "Small Image"}
              className="mx-auto w-full h-full object-cover rounded-3xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default LaserCuttingServices;
