import { SanitizeHtml } from "@/utils/sanitizeHtml";
import Image from "next/image";
import React from "react";

interface ProductSpecificationsProps {
  data: {
    acf: {
      product_specifications?: {
        heading?: string;
        description?: string; // HTML
        specifications?: {
          image?: {
            url: string;
            title?: string;
            alt?: string;
          };
        }[];
      };
    };
  };
}

const ProductSpecifications: React.FC<ProductSpecificationsProps> = ({
  data,
}) => {
  const section = data?.acf?.product_specifications;
  if (!section) return null;

  const {
    heading = "Product specifications",
    description = "",
    specifications = [],
  } = section;

  return (
    <section className="ProductSpecifications sec_padding">
      <div className="container">
        {heading && (
          <h2
            className="section-title-h2 text-center"
            dangerouslySetInnerHTML={{ __html: SanitizeHtml(heading) }}
          />
        )}

        {specifications.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 mt-14 gap-6">
            {specifications.map((item, idx) => {
              const img = item.image;
              if (!img?.url) return null;

              const alt = img.alt || img.title || `spec-${idx + 1}`;

              return (
                <div className="grid-item" key={idx}>
                  <Image
                    src={img.url}
                    alt={alt}
                    width={155}
                    height={124}
                    className=" h-auto w-auto object-contain mx-auto"
                  />
                </div>
              );
            })}
          </div>
        )}

        {description && (
          <div
            className="text-[20px] text-center mt-16"
            dangerouslySetInnerHTML={{ __html: SanitizeHtml(description) }}
          />
        )}
      </div>
    </section>
  );
};

export default ProductSpecifications;
