import Image from "next/image";
import React from "react";

interface ConstructionMaterialsCard {
  image?: {
    url: string;
    title?: string;
    alt?: string;
  };
  content?: string;
}

interface ConstructionMaterialsProps {
  data: {
    acf: {
      construction_materials?: {
        heading?: string;
        card?: ConstructionMaterialsCard[];
      };
    };
  };
}

const ConstructionMaterials: React.FC<ConstructionMaterialsProps> = ({
  data,
}) => {
  const section = data?.acf?.construction_materials;
  if (!section) return null;

  const { heading = "", card = [] } = section;

  return (
    <section className="ConstructionMaterials sec_padding bg-[#F0F0F0]">
      <div className="container">
        <h2 className="section-title-h2 text-center">{heading}</h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 lg:gap-7 mt-10 md:mt-14">
          {card.map((item, index) => {
            const imgUrl = item.image?.url;
            const imgAlt =
              item.image?.alt || item.image?.title || "construction material";
            const text = item.content || "";

            return (
              <div
                key={index}
                className="grid-item bg-white rounded-[24px] px-[14px] lg:px-[30px] py-[50px] sm:py-[30px] xl:py-[60px] text-center"
              >
                {imgUrl && (
                  <Image
                    src={imgUrl}
                    alt={imgAlt}
                    height={54}
                    width={54}
                    className="h-auto w-auto object-contain mx-auto"
                  />
                )}
                {text && (
                  <p className="text-base lg:text-[20px] mt-4">{text}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ConstructionMaterials;
