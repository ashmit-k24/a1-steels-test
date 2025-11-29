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
    <section className="WhyWorkWithUs sec_padding h-screen">
      <div className="container">
        <div className="flex gap-20">
          {/* LEFT IMAGE */}
          <div className="w-4/12">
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
          <div className="w-8/12 my-auto">
            <h2 className="section-title-h2 uppercase text-center">
              {heading}
            </h2>

            {/* GRID CARDS */}
            <div className="grid grid-cols-2 gap-8 mt-20">
              {cards.map((card, index) => (
                <div key={index} className="grid-item flex gap-8 items-center">
                  {card?.icon?.url && (
                    <Image
                      src={card.icon.url}
                      alt={card.icon.alt || card.icon.title || ""}
                      height={54}
                      width={54}
                      className="object-contain h-auto w-auto"
                    />
                  )}

                  <p className="text-[20px] leading-[120%]">{card.content}</p>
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
