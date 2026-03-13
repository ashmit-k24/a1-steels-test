import { IMAGE_URLS } from "@/constants/images.constants";
import { SanitizeHtml } from "@/utils/sanitizeHtml";
import Image from "next/image";
import React from "react";

interface WhyChooseProps {
  data: {
    acf: {
      why_choose?: {
        heading?: string; // can contain <br> etc.
        card?: {
          image?: {
            url: string;
            title?: string;
            alt?: string;
          };
          content?: string;
        }[];
        image?:
          | {
              url: string;
              title?: string;
              alt?: string;
            }
          | false;
      };
    };
  };
}

const WhyChoose: React.FC<WhyChooseProps> = ({ data }) => {
  const section = data?.acf?.why_choose;
  if (!section) return null;

  const { heading = "", card = [], image } = section;

  const hasImage = image && typeof image === "object" && !!image.url;

  return (
    <section className="sec_padding bg-[#F7F7F7]">
      <div className="container">
        <div className="flex flex-col md:flex-row gap-10">
          <div className={hasImage ? "md:w-8/12 w-full" : "w-full"}>
            {heading && (
              <h2
                className="section-title-h2  mb-16"
                dangerouslySetInnerHTML={{ __html: SanitizeHtml(heading) }}
              />
            )}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-[30px] md:gap-5 lg:gap-[50px] mt-4">
              {card.map((item, index) => {
                const imgUrl = item.image?.url || IMAGE_URLS.PLACEHOLDER;
                const imgAlt =
                  item.image?.alt ||
                  item.image?.title ||
                  "Why choose A1 Steels";
                const content = item.content || "";

                return (
                  <div key={index} className="grid-item text-center">
                    {imgUrl && (
                      <Image
                        src={imgUrl}
                        alt={imgAlt}
                        height={60}
                        width={60}
                        className="mx-auto h-auto w-auto md:w-[40px] lg:w-auto object-contain"
                      />
                    )}
                    {content && (
                      <h6 className="text-[16px] md:text-[14px] lg:text-[20px] leading-[130%] mt-4">
                        {content}
                      </h6>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Optional image */}
          {hasImage && (
            <div className="md:w-4/12 w-full mt-auto">
              <Image
                src={image.url || IMAGE_URLS.PLACEHOLDER}
                height={500}
                width={500}
                alt={image.alt || image.title || "Why choose image"}
                className="h-auto w-full object-cover rounded-[16px]"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
