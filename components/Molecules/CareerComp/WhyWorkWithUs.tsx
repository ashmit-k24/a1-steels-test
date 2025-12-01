import Image from "next/image";
import React from "react";

interface WhyWorkWithUsProps {
  data: {
    acf: {
      why_work_with_us?: {
        image?: {
          url?: string;
          title?: string;
          alt?: string;
        };
        heading?: string;
        card?: {
          icon?: {
            url?: string;
            title?: string;
            alt?: string;
          };
          content?: string;
        }[];
      };
    };
  };
}

const WhyWorkWithUs: React.FC<WhyWorkWithUsProps> = ({ data }) => {
  const section = data?.acf?.why_work_with_us;

  const bannerImage = section?.image?.url;
  const bannerAlt = section?.image?.alt ?? section?.image?.title ?? "image";
  const heading = section?.heading ?? "Why work with us";
  const cards = section?.card ?? [];

  return (
    <section className="WhyWorkWithUs sec_padding xl:h-screen">
      <div className="container">
        <div className="flex flex-col md:flex-row gap-10 lg:gap-20">
          {/* LEFT IMAGE */}
          <div className="w-full md:w-6/12 lg:w-4/12">
            {bannerImage && (
              <Image
                src={bannerImage}
                alt={bannerAlt}
                height={460}
                width={460}
                className="h-auto w-auto object-cover rounded-[24px]"
              />
            )}
          </div>

          {/* RIGHT CONTENT */}
          <div className="w-full md:w-6/12 lg:w-8/12 my-auto">
            <h2 className="section-title-h2 uppercase text-center">
              {heading || ""}
            </h2>

            {/* GRID CARDS */}
            <div className="grid grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-8 mt-10 xl:mt-20">
              {cards.map((card, index) => (
                <div
                  key={index}
                  className="grid-item flex flex-col md:flex-row gap-4 xl:gap-8 items-center"
                >
                  {card?.icon?.url && (
                    <Image
                      src={card.icon.url}
                      alt={card.icon.alt || card.icon.title || ""}
                      height={54}
                      width={54}
                      className="object-contain h-auto w-auto md:w-[40px] lg:w-auto"
                    />
                  )}

                  <p className="text-base xl:text-[20px] text-center md:text-left leading-[120%]">
                    {card.content}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyWorkWithUs;
