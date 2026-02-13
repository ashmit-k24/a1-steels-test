import ThemeButton from "@/components/Atoms/ThemeButton/ThemeButton";
import Image from "next/image";
import Link from "next/link";
import React from "react";

interface ServicesAndProductsProps {
  data: {
    acf: {
      services_and_products?: {
        heading?: string;
        description?: string;
        card?: {
          image?: {
            url?: string;
            title?: string;
            alt?: string;
          };
          heading?: string;
          content?: string;
          link?: {
            title?: string;
            url?: string;
            target?: string;
          };
        }[];
      };
    };
  };
}

const ServicesAndProducts: React.FC<ServicesAndProductsProps> = ({ data }) => {
  const section = data?.acf?.services_and_products;
  const cards = section?.card || [];

  if (!section) return null;

  return (
    <div className="ServicesAndProducts sec_padding">
      <div className="container">
        <div className="top-sec text-center">
          {section.heading && (
            <h2 className="section-title-h2 ">{section.heading}</h2>
          )}

          {section.description && (
            <p className="mt-3 lg:text-[20px]">{section.description}</p>
          )}
        </div>

        {cards.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 lg:gap-7 mt-10">
            {cards.map((item, index) => {
              const imageUrl = item.image?.url || "";
              const imageAlt =
                item.image?.alt ||
                item.image?.title ||
                item.heading ||
                "Services and Products";
              const cardHeading = item.heading || "";
              const content = item.content || "";
              const linkUrl = item.link?.url || "#";
              const linkTitle = item.link?.title || "Know more";

              return (
                <div className="grid-item" key={index}>
                  <div className="grid_image rounded-[10px] relative overflow-hidden group">
                    {imageUrl && (
                      <Link href={linkUrl}>
                        <Image
                          src={imageUrl}
                          height={500}
                          width={419}
                          alt={imageAlt}
                          className="h-[300px] md:h-[400px] xl:h-[500px] w-full object-cover rounded-[10px] group-hover:scale-110 transition-transform duration-500"
                        />
                      </Link>
                    )}

                    {/* Hover Content */}
                    <div
                      className="
                        content absolute bottom-0 left-0 h-full w-full 
                        bg-theme bg-opacity-50 text-white p-5
                        translate-x-full      
                        group-hover:translate-x-0
                        transition-transform 
                        duration-500 
                        ease-in-out
                      "
                    >
                      <div className="flex flex-col gap-3 xl:gap-14">
                        {cardHeading && (
                          <h3 className="text-[20px] xl:text-[24px] font-bold">
                            {cardHeading}
                          </h3>
                        )}

                        {content && (
                          <p className="md:text-sm lg:text-base">{content}</p>
                        )}

                        <ThemeButton
                          href={linkUrl}
                          variant="secondary"
                          size="lg"
                          className="w-max"
                        >
                          {linkTitle}
                        </ThemeButton>
                      </div>
                    </div>
                  </div>

                  {cardHeading && (
                    <h3 className="font-bold text-center text-[20px] mt-5">
                      {cardHeading}
                    </h3>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default ServicesAndProducts;
